import { APIError, type Access, type CollectionConfig, type FieldAccess } from "payload";

export const roles = [
  { label: "Administrator", value: "administrator" },
  { label: "Counsellor", value: "counsellor" },
  { label: "Content Manager", value: "content-manager" },
] as const;
export type Role = (typeof roles)[number]["value"];

type WithRole = { user?: { role?: string | null } | null };
export const hasRole =
  (...allowed: Role[]) =>
  ({ req }: { req: WithRole }) =>
    allowed.includes(req.user?.role as Role);
const isAdmin = hasRole("administrator");

// Staff accounts for the admin panel. Students get their own collection in Phase B.
export const users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email", defaultColumns: ["email", "role"] },
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: (({ req }) => isAdmin({ req }) || (req.user ? { id: { equals: req.user.id } } : false)) as Access,
    update: (({ req }) => isAdmin({ req }) || (req.user ? { id: { equals: req.user.id } } : false)) as Access,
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
