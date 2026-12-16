import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { sqliteD1Adapter } from "@payloadcms/db-d1-sqlite";
import { getCloudflareContext, type CloudflareContext } from "@opennextjs/cloudflare";
import { buildConfig } from "payload";
import { enquiries } from "./lib/enquiries.ts";
import { users } from "./lib/users.ts";
import { students } from "./lib/students.ts";
import { results } from "./lib/results.ts";
import { counsellingRequests } from "./lib/counselling.ts";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const realpath = (value: string) => (fs.existsSync(value) ? fs.realpathSync(value) : "");
const isCLI = process.argv.some((value) => realpath(value).endsWith(path.join("payload", "bin.js")));
const isProduction = process.env.NODE_ENV === "production";

// The Payload CLI and `next dev` run outside the Worker, so they read the D1 binding through Wrangler.
const cloudflare = isCLI || !isProduction ? await getCloudflareContextFromWrangler() : await getCloudflareContext({ async: true });

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || "",
  admin: { user: users.slug, importMap: { baseDir: path.resolve(dirname) }, meta: { titleSuffix: " · Nav Bharat Gurukul" } },
  // Workers cap PBKDF2 at 100,000 iterations; Payload's 600,000 default fails there with a 500.
  auth: { passwordHashIterations: 100000 },
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  collections: [users, enquiries, students, results, counsellingRequests],
  // Schema changes ship as SQL files in /migrations, applied with `wrangler d1 migrations apply`.
  db: sqliteD1Adapter({ binding: cloudflare.env.D1!, push: false }),
});

function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  // Built from parts so the bundler never pulls Wrangler into the Worker.
  return import(/* webpackIgnore: true */ `${"__wrangler".replaceAll("_", "")}`).then(({ getPlatformProxy }) =>
    getPlatformProxy({ environment: process.env.CLOUDFLARE_ENV, remoteBindings: isProduction }),
  );
}
