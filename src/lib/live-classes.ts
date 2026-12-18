import { APIError, type Access, type CollectionConfig, type FieldAccess, type Where } from "payload";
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

/** A Google Meet address, with or without extras after the code. */
export const isMeetLink = (value: unknown) => /^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}(\?\S*)?$/.test(String(value ?? ""));

export const liveClasses: CollectionConfig = {
  slug: "live-classes",
  labels: { singular: "Live class", plural: "Live classes" },
  lockDocuments: false,
  access: { create: isAdmin, read: readClasses, update: isAdmin, delete: isAdmin },
  admin: { group, useAsTitle: "title", defaultColumns: ["title", "startsAt", "minutes", "batch", "teacher"] },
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
    { name: "minutes", label: "Length in minutes", type: "number", required: true, defaultValue: 45, min: 15, max: 180, admin: { description: "Meetings hosted from a free Google account end after 60 minutes." } },
    {
      name: "link",
      label: "Google Meet link",
      type: "text",
      required: true,
      validate: (value: unknown) => isMeetLink(value) || "Paste a Google Meet link, e.g. https://meet.google.com/abc-defg-hij",
      // Students get it only from /api/join-class, at class time and with their attendance saved.
      access: { read: (({ req }) => req.user?.collection === "users") as FieldAccess },
      admin: { description: "The teacher makes it at meet.google.com → New meeting → Create a meeting for later. Use a new link for each batch." },
    },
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
