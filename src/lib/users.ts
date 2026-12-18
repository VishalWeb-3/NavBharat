import { APIError, type Access, type CollectionConfig, type FieldAccess } from "payload";

export const roles = [
  { label: "Administrator", value: "administrator" },
  { label: "Counsellor", value: "counsellor" },
  { label: "Content Manager", value: "content-manager" },
  { label: "Mentor", value: "mentor" },
] as const;
export type Role = (typeof roles)[number]["value"];

// Students log in too, so every staff check confirms the account is from the staff collection first.
type WithRole = { user?: { collection?: string; role?: string | null } | null };
export const hasRole =
  (...allowed: Role[]) =>
  ({ req }: { req: WithRole }) =>
    req.user?.collection === "users" && allowed.includes(req.user.role as Role);
const isAdmin = hasRole("administrator");

// Staff accounts for the admin panel. Students live in their own collection (students.ts).
const isSelf: Access = ({ req }) => (req.user?.collection === "users" ? { id: { equals: req.user.id } } : false);
export const users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email", defaultColumns: ["email", "name", "role"] },
  access: {
    create: isAdmin,
    delete: isAdmin,
    // Counsellors need the list to choose a mentor.
    read: (args) => hasRole("administrator", "counsellor")(args) || isSelf(args),
    update: (args) => isAdmin(args) || isSelf(args),
  },
  hooks: {
    // Only the first-user signup can create without a logged-in admin, so that account always becomes the administrator.
    // ADMIN_EMAIL stops a stranger who opens /admin first on a fresh database from claiming it.
    beforeChange: [
      ({ data, req, operation }) => {
        if (operation !== "create" || req.user) return data;
        if (!process.env.ADMIN_EMAIL || data.email?.toLowerCase() !== process.env.ADMIN_EMAIL.toLowerCase())
          throw new APIError("The first account must use the configured ADMIN_EMAIL.", 403, null, true);
        return { ...data, role: "administrator" };
      },
    ],
  },
  fields: [
    { name: "name", type: "text", maxLength: 120, admin: { description: "Students see this name on their mentor session." } },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "counsellor",
      options: [...roles],
      access: { create: isAdmin as FieldAccess, update: isAdmin as FieldAccess },
      // Hidden on the first-user screen, where the hook makes the account an administrator anyway.
      admin: { condition: (_data, _sibling, { user }) => Boolean(user) },
    },
  ],
};
