import type { CollectionConfig } from "payload";

export const currentClasses = ["Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];
export const interestedClasses = ["Class IX", "Class XI (Science)"];
export const programmes = ["CBSE Academics only", "JEE Foundation / Preparation", "NDA Foundation / Preparation", "Career Counselling"];
export const residentialOptions = ["Day scholar", "Hostel (residential)"];

export const enquiries: CollectionConfig = {
  slug: "enquiries",
  lockDocuments: false,
  access: {
    create: () => false,
    read: () => false,
    update: () => false,
    delete: () => false,
  },
  fields: [
    { name: "student", type: "text", required: true, maxLength: 120 },
    { name: "parent", type: "text", required: true, maxLength: 120 },
    {
      name: "mobile",
      type: "text",
      required: true,
      validate: (value: unknown) => (typeof value === "string" && /^[6-9][0-9]{9}$/.test(value)) || "Enter a valid 10-digit mobile number.",
    },
    { name: "current", type: "select", required: true, options: currentClasses },
    { name: "interested", type: "select", required: true, options: interestedClasses },
    { name: "programme", type: "select", required: true, options: programmes },
    { name: "performance", type: "text", maxLength: 120 },
    { name: "residential", type: "select", options: residentialOptions },
    { name: "message", type: "textarea", maxLength: 2000 },
  ],
};
