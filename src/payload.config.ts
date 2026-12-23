import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sqliteD1Adapter } from "@payloadcms/db-d1-sqlite";
import { getCloudflareContext, type CloudflareContext } from "@opennextjs/cloudflare";
import { cloudStoragePlugin } from "@payloadcms/plugin-cloud-storage";
import { lexicalEditor, LinkFeature } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import { enquiries } from "./lib/enquiries.ts";
import { users } from "./lib/users.ts";
import { students } from "./lib/students.ts";
import { results } from "./lib/results.ts";
import { counsellingRequests } from "./lib/counselling.ts";
import { kvStorage } from "./lib/photo-storage.ts";
import { siteSettings, websiteCollections } from "./lib/website.ts";
import { CONTENT_VERSION } from "./lib/page-cache.ts";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const realpath = (value: string) => (fs.existsSync(value) ? fs.realpathSync(value) : "");
const isCLI = process.argv.some((value) => realpath(value).endsWith(path.join("payload", "bin.js")));
const isProduction = process.env.NODE_ENV === "production";

// The Payload CLI and `next dev` run outside the Worker, so they read the D1 binding through Wrangler.
const cloudflare = isCLI || !isProduction ? await getCloudflareContextFromWrangler() : await getCloudflareContext({ async: true });

// Saving website content retires the saved pages. A failure only delays the change on the site, so it never blocks the save.
const retirePages = async () => {
  await cloudflare.env.PHOTOS.put(CONTENT_VERSION, String(Date.now())).catch((error: unknown) => console.error("Saved pages not retired", error));
};

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || "",
  admin: { user: users.slug, importMap: { baseDir: path.resolve(dirname) }, meta: { titleSuffix: " · Nav Bharat Gurukul" } },
  // Workers cap PBKDF2 at 100,000 iterations; Payload's 600,000 default fails there with a 500.
  auth: { passwordHashIterations: 100000 },
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  collections: [enquiries, students, results, counsellingRequests, ...websiteCollections.map((c) => ({ ...c, hooks: { ...c.hooks, afterChange: [retirePages], afterDelete: [retirePages] } })), users],
  globals: [{ ...siteSettings, hooks: { afterChange: [retirePages] } }],
  // Links go to web addresses only: linking to a document or embedding one would need its own page-building code.
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [...defaultFeatures.filter((f) => !["relationship", "link"].includes(f.key)), LinkFeature({ enabledCollections: [] })],
  }),
  upload: { limits: { fileSize: 15_000_000 }, abortOnLimit: true },
  plugins: [cloudStoragePlugin({ collections: { media: { adapter: kvStorage(cloudflare.env.PHOTOS) } } })],
  // Schema changes ship as SQL files in /migrations, applied with `wrangler d1 migrations apply`.
  db: sqliteD1Adapter({ binding: cloudflare.env.D1!, push: false }),
});

function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  // Built from parts so the bundler never pulls Wrangler into the Worker.
  return import(/* webpackIgnore: true */ `${"__wrangler".replaceAll("_", "")}`).then(({ getPlatformProxy }) =>
    getPlatformProxy({ environment: process.env.CLOUDFLARE_ENV, remoteBindings: isProduction }),
  );
}
