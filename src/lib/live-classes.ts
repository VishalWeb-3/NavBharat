import { APIError, type Access, type CollectionBeforeChangeHook, type CollectionConfig, type Where } from "payload";
import { classCost, classWindow, FREE_MINUTES } from "./class-time.ts";
import { createRoom } from "./realtime.ts";
import { hasRole } from "./users.ts";

const isAdmin = hasRole("administrator");
const isStaff = hasRole("administrator", "counsellor");
const isTeacher = hasRole("teacher");
const group = "Live classes";

const idOf = (value: unknown) => (value && typeof value === "object" ? (value as { id: number }).id : (value as number | null | undefined));

/** Who this person is in this class: "teacher", "student", or null when they may not enter. */
export function classRole(user: { id: number | string; collection?: string; role?: string | null; batch?: unknown } | null, cls: { teacher: unknown; batch: unknown }) {
  if (user?.collection === "users") return user.role === "administrator" || (user.role === "teacher" && user.id === idOf(cls.teacher)) ? "teacher" : null;
  if (user?.collection === "students") return idOf(user.batch) && idOf(user.batch) === idOf(cls.batch) ? "student" : null;
  return null;
}

const readClasses: Access = (args): boolean | Where => {
  const { user } = args.req;
  if (isStaff(args)) return true;
  if (isTeacher(args)) return { teacher: { equals: user!.id } };
  const batch = user?.collection === "students" && idOf(user.batch);
  return batch ? { batch: { equals: batch } } : false;
};

// Only students staff put in a batch can join its classes: anyone can register on the site.
export const batches: CollectionConfig = {
  slug: "batches",
  access: { create: isAdmin, read: hasRole("administrator", "counsellor", "teacher"), update: isAdmin, delete: isAdmin },
  admin: { group, useAsTitle: "name", description: "A group of students who attend classes together. To add a student, open them under Students and choose their batch." },
  hooks: {
    beforeDelete: [
      async ({ id, req }) => {
        const { totalDocs } = await req.payload.count({ collection: "live-classes", where: { batch: { equals: id } }, req });
        if (totalDocs) throw new APIError("This batch has live classes, so deleting it would lose their attendance. Delete its classes first.", 400, null, true);
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true, unique: true, maxLength: 80, admin: { description: "e.g. JEE Class XI, 2026-27" } },
    { name: "students", type: "join", collection: "students", on: "batch", admin: { allowCreate: false, defaultColumns: ["name", "cls"] } },
  ],
};

/** Stops a class that could push the month past RealtimeKit's free minutes, so the school is never billed by surprise. */
const checkMonth: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  const cls = { ...originalDoc, ...data };
  const same = (key: string) => String(idOf(cls[key])) === String(idOf(originalDoc?.[key]));
  if (operation === "update" && same("batch") && same("minutes") && Date.parse(cls.startsAt) === Date.parse(originalDoc.startsAt)) return data;

  const day = new Date(cls.startsAt);
  const from = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), 1)).toISOString();
  const to = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth() + 1, 1)).toISOString();
  const inMonth = (key: string): Where => ({ and: [{ [key]: { greater_than_equal: from } }, { [key]: { less_than: to } }] });
  // shortcut: students added to a batch later, or two classes saved at the same instant, aren't re-checked; check Cloudflare's Realtime usage page monthly.
  const all = { pagination: false, depth: 0, req } as const;
  const classes = await req.payload.find({ ...all, collection: "live-classes", where: inMonth("startsAt") });
  const joined = await req.payload.find({ ...all, collection: "attendance", where: inMonth("liveClass.startsAt"), select: { liveClass: true } });
  const enrolled = await req.payload.find({ ...all, collection: "students", where: { batch: { exists: true } }, select: { batch: true } });
  const inBatch = (batch: unknown) => enrolled.docs.filter((s) => idOf(s.batch) === idOf(batch)).length;

  const used = classes.docs
    .filter((c) => c.id !== originalDoc?.id)
    .reduce((sum, c) => {
      // Finished classes count who really came; the rest assume everyone will.
      const over = classWindow(c.startsAt, c.minutes).closes < Date.now();
      return sum + classCost(c.minutes, over ? joined.docs.filter((a) => idOf(a.liveClass) === c.id).length : inBatch(c.batch));
    }, 0);
  const needs = classCost(cls.minutes, inBatch(cls.batch));
  if (used + needs > FREE_MINUTES)
    throw new APIError(
      `This class could go over the free video minutes for the month: it needs up to ${needs.toLocaleString("en-IN")}, and ${Math.max(0, FREE_MINUTES - used).toLocaleString("en-IN")} of ${FREE_MINUTES.toLocaleString("en-IN")} are left. Make it shorter, or move it to next month.`,
      400,
      null,
      true,
    );
  return data;
};

const addRoom: CollectionBeforeChangeHook = async ({ data, operation, req }) => {
  if (operation !== "create") return data;
  try {
    return { ...data, room: await createRoom() };
  } catch (error) {
    req.payload.logger.error({ err: error, msg: "Video room could not be created" });
    throw new APIError("The video room could not be created. Please try again in a minute.", 502, null, true);
  }
};

export const liveClasses: CollectionConfig = {
  slug: "live-classes",
  labels: { singular: "Live class", plural: "Live classes" },
  lockDocuments: false,
  access: { create: isAdmin, read: readClasses, update: isAdmin, delete: isAdmin },
  admin: { group, useAsTitle: "title", defaultColumns: ["title", "startsAt", "minutes", "batch", "teacher"] },
  hooks: { beforeChange: [checkMonth, addRoom] },
  fields: [
    { name: "openClassroom", type: "ui", admin: { components: { Field: "/components/OpenClassroom" } } },
    { name: "title", type: "text", required: true, maxLength: 120, admin: { description: "e.g. Physics: Laws of Motion" } },
    { name: "batch", type: "relationship", relationTo: "batches", required: true, index: true },
    {
      name: "teacher",
      type: "relationship",
      relationTo: "users",
      required: true,
      index: true,
      filterOptions: { role: { in: ["teacher", "administrator"] } },
      admin: { description: "Teachers get a login under Users, with the role Teacher." },
    },
    { name: "startsAt", label: "Starts at", type: "date", required: true, index: true, admin: { date: { pickerAppearance: "dayAndTime" }, description: "Students can join from 10 minutes before." } },
    { name: "minutes", label: "Length in minutes", type: "number", required: true, defaultValue: 45, min: 15, max: 180, admin: { description: "Everyone is disconnected 5 minutes after the end." } },
    { name: "room", type: "text", hidden: true, access: { create: () => false, read: () => false, update: () => false } },
    { name: "attendance", type: "join", collection: "attendance", on: "liveClass", admin: { allowCreate: false, defaultColumns: ["name", "createdAt"] } },
  ],
};

// One row per student per class, saved the first time they enter.
export const attendance: CollectionConfig = {
  slug: "attendance",
  labels: { singular: "Attendance", plural: "Attendance" },
  lockDocuments: false,
  access: {
    create: () => false, // only /api/join-class creates
    read: (args) => isStaff(args) || (isTeacher(args) ? { "liveClass.teacher": { equals: args.req.user!.id } } : false),
    update: () => false,
    delete: isAdmin,
  },
  admin: { group, useAsTitle: "name", defaultColumns: ["name", "liveClass", "createdAt"] },
  indexes: [{ fields: ["liveClass", "student"], unique: true }],
  fields: [
    { name: "name", type: "text", required: true }, // teachers can't open student records, so the name is kept here
    { name: "liveClass", label: "Class", type: "relationship", relationTo: "live-classes", required: true },
    { name: "student", type: "relationship", relationTo: "students", required: true, index: true, access: { read: isStaff } },
  ],
};
