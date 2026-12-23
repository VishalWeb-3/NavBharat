import { getCloudflareContext } from "@opennextjs/cloudflare";
import { APIError, type CollectionBeforeOperationHook, type CollectionConfig, type CollectionSlug, type Field, type FieldHook, type GlobalConfig, type PayloadRequest, type Where } from "payload";
import { hasRole } from "./users.ts";

// Everything staff can edit on the public website. Pages read it through site-data.ts.

const canEdit = hasRole("administrator", "content-manager");
const access = { read: () => true, create: canEdit, update: canEdit, delete: canEdit };
const admin = { group: "Website", hidden: ({ user }: { user: unknown }) => !canEdit({ req: { user: user as never } }) };

const photo: Field = { name: "photo", type: "upload", relationTo: "media" };
// Starting content came with stock photos; nobody can set this field, it only shows until a real photo is added.
const stockPhoto: Field = {
  name: "stockPhoto",
  type: "text",
  access: { create: () => false, update: () => false },
  admin: { readOnly: true, condition: (_data, sibling) => Boolean(sibling?.stockPhoto && !sibling?.photo), description: "Temporary stock photo. Add a real photo above to replace it." },
};

// Real routes win over a page with the same address, so such a page could never be opened.
const taken = ["about", "academics", "admin", "admissions", "api", "articles", "campus", "career", "contact", "exams", "forgot-password", "gallery", "login", "register", "reset-password"];
const slug = (reserved: string[] = []): Field => ({
  name: "slug",
  type: "text",
  label: "Web address",
  required: true,
  unique: true,
  index: true,
  hooks: { beforeValidate: [({ value }) => (typeof value === "string" ? toSlug(value) : value)] },
  validate: async (value: unknown, { req, id, collectionSlug }: { req: PayloadRequest; id?: string | number; collectionSlug?: string }) => {
    const s = toSlug(String(value ?? ""));
    if (!s) return "Use English letters or numbers.";
    const where: Where = { slug: { equals: s }, ...(id && { id: { not_equals: id } }) };
    const used = reserved.includes(s) || (await req.payload.count({ collection: collectionSlug as CollectionSlug, where })).totalDocs > 0;
    return used ? `“${s}” is already used. Pick another.` : true;
  },
  admin: { position: "sidebar", description: "The last part of the link, e.g. jee-daily-routine. Changing it breaks old links." },
});
const toSlug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const lines = (name: string, label: string): Field => ({ name, type: "textarea", label, required: true, admin: { description: "One per line." } });

// Phone photos are huge and carry the GPS location where they were taken. Re-encoding fixes both.
const shrinkPhoto: CollectionBeforeOperationHook = async ({ args, req }) => {
  // This hook runs before Payload checks access, so check it here too: each call costs an image transformation.
  if (!req.file || !canEdit({ req })) return args;
  const { env } = await getCloudflareContext({ async: true });
  let data: Buffer;
  try {
    const image = await env.IMAGES.input(new Blob([new Uint8Array(req.file.data)]).stream())
      .transform({ width: 1600, height: 1600, fit: "scale-down" })
      .output({ format: "image/webp", quality: 80 });
    data = Buffer.from(await image.response().arrayBuffer());
  } catch (error) {
    req.payload.logger.error({ err: error, msg: "Photo could not be processed" });
    throw new APIError("This photo could not be read. Please upload a JPG, PNG or WebP image.", 400, null, true);
  }
  req.file = { ...req.file, data, size: data.length, mimetype: "image/webp", name: req.file.name.replace(/(\.[^.]*)?$/, ".webp") };
  return args;
};

const media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Photo", plural: "Photos" },
  access,
  admin: { ...admin, useAsTitle: "alt" },
  hooks: { beforeOperation: [shrinkPhoto] },
  upload: { mimeTypes: ["image/*"], crop: false, focalPoint: false, pasteURL: false },
  fields: [{ name: "alt", type: "text", label: "What the photo shows", required: true, admin: { description: "Read aloud to blind visitors, and used by Google." } }],
};

const programmes: CollectionConfig = {
  slug: "programmes",
  access,
  orderable: true,
  admin: { ...admin, useAsTitle: "title", defaultColumns: ["title", "section", "audience"] },
  fields: [
    slug(),
    { name: "section", type: "select", label: "Menu", required: true, options: [{ label: "Academics", value: "academics" }, { label: "Exam Prep", value: "exams" }], admin: { position: "sidebar" } },
    { name: "title", type: "text", required: true },
    { name: "audience", type: "text", label: "Who it is for", required: true },
    { name: "short", type: "textarea", label: "Short description", required: true },
    { name: "intro", type: "textarea", label: "Introduction", required: true },
    photo,
    stockPhoto,
    lines("tags", "Tags"),
    lines("highlights", "Highlights"),
    { name: "structure", type: "array", label: "Course structure", labels: { singular: "Step", plural: "Steps" }, fields: [{ name: "title", type: "text", required: true }, { name: "text", type: "textarea", required: true }] },
    lines("subjects", "Subjects covered"),
    lines("method", "Teaching methodology"),
    lines("assessment", "Mock tests and assessments"),
    { name: "extraTitle", type: "text", label: "Extra section title (optional)" },
    { name: "extraPoints", type: "textarea", label: "Extra section points", admin: { description: "One per line.", condition: (data) => Boolean(data?.extraTitle) } },
  ],
};

const highlights: CollectionConfig = {
  slug: "highlights",
  labels: { singular: "Reason to choose us", plural: "Why choose us" },
  access,
  orderable: true,
  admin: { ...admin, useAsTitle: "title" },
  fields: [{ name: "title", type: "text", required: true }, { name: "text", type: "textarea", required: true }, lines("tags", "Tags"), photo, stockPhoto],
};

export const facilityIcons = ["School", "FlaskConical", "BedDouble", "UtensilsCrossed", "Trophy", "Library"] as const;
const facilities: CollectionConfig = {
  slug: "facilities",
  labels: { singular: "Facility", plural: "Facilities" },
  access,
  orderable: true,
  admin: { ...admin, useAsTitle: "title" },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "text", type: "textarea", required: true },
    {
      name: "icon",
      type: "select",
      required: true,
      defaultValue: "School",
      options: facilityIcons.map((value, i) => ({ value, label: ["Building", "Laboratory", "Hostel", "Dining", "Sports", "Library"][i] })),
    },
    photo,
    stockPhoto,
  ],
};

const testimonials: CollectionConfig = {
  slug: "testimonials",
  access,
  orderable: true,
  admin: { ...admin, useAsTitle: "name", defaultColumns: ["name", "role"], description: "Only publish real words, with the person's permission (a parent's, for students)." },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", label: "Who they are", required: true, admin: { description: "e.g. Parent, or Student, Class XI" } },
    { name: "quote", type: "textarea", required: true },
    photo,
    stockPhoto,
  ],
};

const faqs: CollectionConfig = {
  slug: "faqs",
  labels: { singular: "FAQ", plural: "FAQs" },
  access,
  orderable: true,
  admin: { ...admin, useAsTitle: "question" },
  fields: [{ name: "question", type: "text", required: true }, { name: "answer", type: "textarea", required: true }],
};

const gallery: CollectionConfig = {
  slug: "gallery",
  labels: { singular: "Gallery item", plural: "Gallery" },
  access,
  orderable: true,
  admin: { ...admin, useAsTitle: "category", defaultColumns: ["photo", "category", "video"] },
  fields: [
    { name: "category", type: "select", required: true, options: ["Academics", "Campus", "Hostel", "Sports", "Events"] },
    photo,
    stockPhoto,
    {
      name: "video",
      type: "text",
      label: "Or a YouTube video link",
      validate: (value: unknown) => !value || Boolean(youtubeId(String(value))) || "Paste a YouTube link, e.g. https://youtu.be/…",
    },
  ],
};
export const youtubeId = (url: string) => url.match(/^https:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})(?![\w-])/)?.[1];

const articles: CollectionConfig = {
  slug: "articles",
  labels: { singular: "Article or announcement", plural: "Articles & announcements" },
  access: { ...access, read: (args) => canEdit(args) || { publishedAt: { less_than_equal: new Date().toISOString() } } },
  defaultSort: "-publishedAt",
  admin: { ...admin, useAsTitle: "title", defaultColumns: ["title", "tag", "publishedAt"] },
  fields: [
    slug(),
    { name: "publishedAt", type: "date", label: "Publish date", index: true, admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime" }, description: "Empty keeps it as a draft. A future date publishes it within 6 hours of that time." } },
    { name: "title", type: "text", required: true },
    { name: "tag", type: "select", required: true, options: ["Announcement", "Academics", "Career", "JEE", "NDA", "Events"] },
    { name: "summary", type: "textarea", admin: { description: "One or two sentences, shown by Google." } },
    photo,
    stockPhoto,
    { name: "body", type: "richText", admin: { description: "Without any text here, the website shows the title but no page to open." } },
  ],
};

const pages: CollectionConfig = {
  slug: "pages",
  access,
  admin: { ...admin, useAsTitle: "title", defaultColumns: ["title", "slug", "inFooter"], description: "Extra pages, such as Privacy Policy, fees or scholarships." },
  fields: [
    slug(taken),
    { name: "inFooter", type: "checkbox", label: "Link to it at the bottom of every page", defaultValue: true, admin: { position: "sidebar" } },
    { name: "title", type: "text", required: true },
    { name: "note", type: "text", label: "Small line above the title" },
    { name: "description", type: "textarea", label: "Description for Google" },
    { name: "body", type: "richText", required: true },
  ],
};

const photoSetting = (name: string, label: string): Field => ({ name, label, type: "upload", relationTo: "media", admin: { description: "Empty shows a stock photo." } });

// The database columns don't allow null, which is what clearing a field can send.
const emptyText: FieldHook = ({ value }) => value ?? "";

export const siteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site details",
  access: { read: () => true, update: canEdit },
  admin,
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Contact",
          fields: [
            { name: "phone", type: "text", hooks: { beforeChange: [emptyText] }, admin: { description: "Leave empty to hide it on the website." } },
            {
              name: "whatsapp",
              type: "text",
              label: "WhatsApp number",
              hooks: { beforeChange: [emptyText] },
              admin: { description: "Leave empty to hide it on the website." },
              validate: (value: unknown) => !value || /^[1-9]\d{9,14}$/.test(String(value ?? "")) || "Digits only, with the country code, e.g. 919812345678.",
            },
            { name: "email", type: "email", required: true },
            { name: "address", type: "text", required: true, admin: { description: "Also used for the map on the Contact page." } },
          ],
        },
        {
          label: "Homepage",
          fields: [
            { name: "intro", type: "textarea", label: "Text under the headline", required: true },
            { name: "families", type: "text", label: "Number of families", admin: { description: "e.g. 1,000+. Use a true figure, or leave empty to hide it." } },
            { name: "faculty", type: "text", label: "Number of teachers", admin: { description: "e.g. 40+. Leave empty to hide it." } },
            { name: "admissionYear", type: "text", label: "Admissions open for", required: true },
            {
              name: "stats",
              type: "array",
              label: "Figures",
              admin: { description: "Use true figures only. Remove all of them to hide this part." },
              fields: [
                { name: "value", type: "number", required: true, min: 0, max: 100 },
                { name: "suffix", type: "text", admin: { description: "e.g. % or +" } },
                { name: "label", type: "text", required: true },
                photo,
                stockPhoto,
              ],
            },
            photoSetting("homePhoto", "Life at IITs photo"),
            photoSetting("studentPhoto", "Life after NDA photo"),
          ],
        },
        {
          label: "About & campus",
          fields: [
            { name: "about", type: "textarea", label: "About the school", required: true },
            { name: "vision", type: "textarea", required: true },
            { name: "mission", type: "textarea", required: true },
            { name: "philosophy", type: "textarea", required: true },
            { name: "values", type: "textarea", required: true },
            photoSetting("aboutPhoto1", "About photo 1"),
            photoSetting("aboutPhoto2", "About photo 2"),
            photoSetting("aboutPhoto3", "About photo 3"),
            photoSetting("campusPhoto", "Campus photo"),
          ],
        },
        {
          label: "Google",
          fields: [
            { name: "seoTitle", type: "text", label: "Homepage title on Google", required: true },
            { name: "seoDescription", type: "textarea", label: "Homepage description on Google", required: true },
          ],
        },
      ],
    },
  ],
};

export const websiteCollections = [pages, programmes, articles, testimonials, facilities, highlights, faqs, gallery, media];
