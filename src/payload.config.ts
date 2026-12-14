import { sqliteD1Adapter } from "@payloadcms/db-d1-sqlite";
import { buildConfig } from "payload";
import { enquiries } from "./lib/enquiries.ts";

export function createPayloadConfig(
  binding: Parameters<typeof sqliteD1Adapter>[0]["binding"],
  secret: string,
) {
  return buildConfig({
    secret,
    logger: "sync",
    admin: { disable: true },
    graphQL: { disable: true },
    collections: [enquiries],
    db: sqliteD1Adapter({ binding, push: false }),
  });
}
