import type { Access, CollectionConfig, FieldAccess } from "payload";
import { hasRole } from "./users.ts";

const isStaff = hasRole("administrator", "counsellor");
/** Staff see every student; a student sees only their own record. */
export const staffOrSelf: Access = (args) =>
  isStaff(args) || (args.req.user?.collection === "students" ? { id: { equals: args.req.user.id } } : false);

export const studentClasses = [8, 9, 10, 11, 12];

// Student accounts for the career platform. They log in on the site with their mobile number; /admin stays staff-only.
export const students: CollectionConfig = {
  slug: "students",
  // shortcut: password login only; OTP needs an SMS provider (MSG91 + DLT registration), add it when one is chosen.
  auth: { loginWithUsername: { requireEmail: true } }, // username = mobile number
  admin: { useAsTitle: "name", defaultColumns: ["name", "username", "cls", "school", "premium", "createdAt"] },
  access: {
    create: () => false, // only /api/register creates, after the Turnstile check
    read: staffOrSelf,
    update: staffOrSelf,
    delete: hasRole("administrator"),
  },
  fields: [
    { name: "name", type: "text", required: true, maxLength: 120 },
    { name: "cls", label: "Class", type: "number", required: true, min: 8, max: 12 },
    { name: "school", type: "text", required: true, maxLength: 160 },
    {
      name: "premium",
      type: "checkbox",
      defaultValue: false,
      // Students can edit their own record, but not give themselves Premium.
      access: { update: hasRole("administrator") as FieldAccess },
      admin: { position: "sidebar", description: "Opens the full career report for this student." },
    },
    {
      name: "batch",
      type: "relationship",
      relationTo: "batches",
      index: true,
      // Students can edit their own record, but not let themselves into a class.
      access: { update: isStaff as FieldAccess },
      admin: { position: "sidebar", description: "Lets this student join the batch's live classes. Only add students of the school." },
    },
  ],
};
