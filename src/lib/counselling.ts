import type { CollectionConfig, FieldAccess } from "payload";
import { hasRole } from "./users.ts";

const isStaff = hasRole("administrator", "counsellor");

/** A student with a request in one of these states can't send another. */
export const openStatuses = ["new", "scheduled"];

// 1-to-1 session requests from the student dashboard. Staff schedule them and keep remarks here.
export const counsellingRequests: CollectionConfig = {
  slug: "counselling-requests",
  lockDocuments: false,
  admin: { defaultColumns: ["student", "status", "scheduledAt", "createdAt"] },
  access: {
    create: () => false, // only /api/request-session creates, for the logged-in student
    read: (args) => isStaff(args) || (args.req.user?.collection === "students" ? { student: { equals: args.req.user.id } } : false),
    update: isStaff,
    delete: hasRole("administrator"),
  },
  fields: [
    { name: "student", type: "relationship", relationTo: "students", required: true, index: true, admin: { readOnly: true } },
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
      admin: { date: { pickerAppearance: "dayAndTime" }, description: "The student sees this on their dashboard once the status is Scheduled." },
      validate: (value: unknown, { siblingData }: { siblingData: { status?: string } }) =>
        siblingData.status !== "scheduled" || Boolean(value) || "Set a date and time for a scheduled session.",
    },
    {
      name: "remarks",
      type: "textarea",
      maxLength: 4000,
      access: { read: isStaff as FieldAccess },
      admin: { description: "Counsellor remarks. Never shown to the student." },
    },
  ],
};
