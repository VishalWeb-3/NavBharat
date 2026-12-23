import type { CollectionConfig } from "payload";
import { hasRole } from "./users.ts";

export const currentClasses = ["Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];
export const interestedClasses = ["Class IX", "Class XI (Science)"];
export const programmes = ["CBSE Academics only", "JEE Foundation / Preparation", "NDA Foundation / Preparation", "Career Counselling"];
export const residentialOptions = ["Day scholar", "Hostel (residential)"];

export const statuses = [
  { label: "New enquiry", value: "new" },
  { label: "Contacted", value: "contacted" },
  { label: "Counselling completed", value: "counselled" },
  { label: "Application received", value: "applied" },
  { label: "Admission confirmed", value: "confirmed" },
];

export const enquiries: CollectionConfig = {
  slug: "enquiries",
  lockDocuments: false,
  admin: { useAsTitle: "student", defaultColumns: ["student", "mobile", "interested", "programme", "status", "createdAt"] },
  access: {
    create: () => false, // only the public /api/enquiries route creates, with overrideAccess
    read: hasRole("administrator", "counsellor"),
    update: hasRole("administrator", "counsellor"),
    delete: hasRole("administrator"),
  },
  fields: [
    { name: "status", type: "select", required: true, defaultValue: "new", options: statuses, admin: { position: "sidebar" } },
    { name: "notes", type: "textarea", maxLength: 4000, admin: { position: "sidebar", description: "Internal only — never shown to the family." } },
    { name: "student", type: "text", required: true, maxLength: 120 },
    { name: "parent", type: "text", required: true, maxLength: 120 },
    {
      name: "mobile",
      type: "text",
      required: true,
      validate: (value: unknown) => (typeof value === "string" && /^[6-9][0-9]{9}$/.test(value)) || "Enter a valid 10-digit mobile number.",
    },
    { name: "email", type: "email" },
    { name: "current", type: "select", required: true, options: currentClasses },
    { name: "interested", type: "select", required: true, options: interestedClasses },
    { name: "programme", type: "select", required: true, options: programmes },
    { name: "performance", type: "text", maxLength: 120 },
    { name: "residential", type: "select", options: residentialOptions },
    { name: "message", type: "textarea", maxLength: 2000 },
  ],
};

/** Why this enquiry can't be sent again, or undefined when it's new. `earlier` holds the enquiries from the same mobile number. */
export function repeatEnquiry(earlier: { student: string; createdAt: string }[], student: string, now = Date.now()) {
  const same = (name: string) => name.toLowerCase().replace(/\s+/g, " ").trim();
  const recent = earlier.filter((e) => now - Date.parse(e.createdAt) < 30 * 86_400_000);
  if (recent.some((e) => same(e.student) === same(student))) return "We already have your enquiry for this student. Our admissions team will contact you.";
  // Brothers and sisters share a parent's number, so a few different names are fine.
  if (recent.length >= 3) return "This mobile number has already sent 3 enquiries. Our admissions team will contact you.";
}
