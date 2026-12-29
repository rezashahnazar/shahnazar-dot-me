import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  // These pages answer in HTML or Markdown, so caches must keep the two apart.
  headers: async () => [
    ...["/", "/fa", "/consult", "/fa/consult"].map((source) => ({ source, headers: [{ key: "Vary", value: "Accept" }] })),
    // A clip never changes under its name: a new cut gets a new name.
    {
      source: "/:folder(clips|sound)/:file*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
  ],
};

export default nextConfig;
