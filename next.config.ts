import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { withPayload } from "@payloadcms/next/withPayload";

if (process.env.NODE_ENV === "development") {
  void initOpenNextCloudflareForDev({ remoteBindings: false });
}

const nextConfig: NextConfig = {
  // The site and the Payload admin have separate root layouts, so unmatched URLs need app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withPayload(nextConfig);
