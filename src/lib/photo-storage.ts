import type { Adapter } from "@payloadcms/plugin-cloud-storage/types";

/** Keeps photos in Workers KV, which is free without a card. shortcut: the free plan holds 1 GB (about 5,000+ photos), move to R2 beyond that. */
export const kvStorage = (kv: CloudflareEnv["PHOTOS"]): Adapter => () => ({
  name: "kv",
  handleUpload: ({ file, storageFilePath }) => kv.put(storageFilePath, new Uint8Array(file.buffer)),
  handleDelete: ({ storageFilePath }) => kv.delete(storageFilePath),
  staticHandler: async (_req, { params }) => {
    const photo = await kv.get(params.filename, "stream");
    if (!photo) return new Response(null, { status: 404 });
    // shrinkPhoto re-saves every upload as WebP. A replaced photo gets a new file name, so browsers may keep the old one.
    return new Response(photo, { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff" } });
  },
});
