import type { Access, CollectionConfig, FieldAccess, Where } from "payload";
import { hasRole } from "./users.ts";

const isStaff = hasRole("administrator", "counsellor");
const isMentor = hasRole("mentor");
const staffOrMentor = hasRole("administrator", "counsellor", "mentor") as FieldAccess;

/** A student with a request in one of these states can't send another. */
export const openStatuses = ["new", "scheduled"];

/** A Google Meet address, with or without extras after the code. */
export const isMeetLink = (value: unknown) => /^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}(\?\S*)?$/.test(String(value ?? ""));

const staffOrOwnMentor: Access = (args): boolean | Where => isStaff(args) || (isMentor(args) ? { mentor: { equals: args.req.user!.id } } : false);
// "Scheduled" promises the student a mentor, a time and a link, so all three must be there.
const whenScheduled = (message: string) => (value: unknown, { siblingData }: { siblingData: { status?: string } }) => siblingData.status !== "scheduled" || Boolean(value) || message;

// 1-to-1 mentor sessions. The student asks from the dashboard, staff choose a mentor, and the two meet on Google Meet.
export const counsellingRequests: CollectionConfig = {
  slug: "counselling-requests",
  labels: { singular: "Mentor session", plural: "Mentor sessions" },
  lockDocuments: false,
  defaultSort: "-createdAt",
  admin: {
    useAsTitle: "about",
    defaultColumns: ["about", "mentorName", "status", "scheduledAt", "createdAt"],
    description: "Choose a mentor, agree a time with the student, add the Google Meet link and set the status to Scheduled. Afterwards set it to Completed, so the student can ask for another.",
  },
  access: {
    create: () => false, // only /api/request-session creates, for the logged-in student
    read: (args) => staffOrOwnMentor(args) || (args.req.user?.collection === "students" ? { student: { equals: args.req.user.id } } : false),
    update: staffOrOwnMentor,
    delete: hasRole("administrator"),
  },
  hooks: {
    beforeChange: [
      // Students can't read staff accounts, so the mentor's name is kept here for them.
      async ({ data, req }) => {
        if (data.mentor === undefined) return data;
        const mentor = data.mentor && (await req.payload.findByID({ collection: "users", id: typeof data.mentor === "object" ? data.mentor.id : data.mentor, depth: 0, disableErrors: true, req }));
        return { ...data, mentorName: mentor ? mentor.name || "Your mentor" : null };
      },
    ],
  },
  fields: [
    { name: "openMeeting", type: "ui", admin: { components: { Field: "/components/OpenMeeting" } } },
    // Mentors can't open student records; `about` tells them who it is.
    { name: "student", type: "relationship", relationTo: "students", required: true, index: true, access: { update: () => false }, admin: { readOnly: true, condition: (_data, _sibling, { user }) => !isMentor({ req: { user } }) } },
    { name: "about", label: "Student details", type: "text", access: { update: () => false }, admin: { readOnly: true } },
    { name: "message", label: "What the student wants to discuss", type: "textarea", maxLength: 500, access: { update: () => false }, admin: { readOnly: true } },
    {
      name: "mentor",
      type: "relationship",
      relationTo: "users",
      index: true,
      access: { update: isStaff as FieldAccess },
      filterOptions: { role: { in: ["mentor", "counsellor", "administrator"] } },
      validate: whenScheduled("Choose a mentor for a scheduled session."),
      admin: { description: "Add mentors under Users, with the role Mentor. They see only their own sessions." },
    },
    { name: "mentorName", type: "text", access: { update: () => false }, admin: { hidden: true } },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "new",
      options: [
        { label: "New request", value: "new" },
        { label: "Scheduled", value: "scheduled" },
        { label: "Completed", value: "completed" },
        { label: "Cancelled", value: "cancelled" },
      ],
    },
    {
      name: "scheduledAt",
      label: "Session date and time",
      type: "date",
      admin: { date: { pickerAppearance: "dayAndTime" }, description: "The student sees the time, mentor and link on their dashboard once the status is Scheduled." },
      validate: whenScheduled("Set a date and time for a scheduled session."),
    },
    {
      name: "link",
      label: "Google Meet link",
      type: "text",
      validate: (value: unknown, { siblingData }: { siblingData: { status?: string } }) =>
        (!value && siblingData.status !== "scheduled") || isMeetLink(value) || "Paste a Google Meet link, e.g. https://meet.google.com/abc-defg-hij",
      admin: { description: "The mentor makes it at meet.google.com → New meeting → Create a meeting for later. Use a new link for every session." },
    },
    {
      name: "remarks",
      type: "textarea",
      maxLength: 4000,
      access: { read: staffOrMentor },
      admin: { description: "Private notes. Never shown to the student." },
    },
  ],
};
