import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Both pages answer in HTML or Markdown, so caches must keep the two apart.
  headers: async () =>
    ["/", "/fa"].map((source) => ({ source, headers: [{ key: "Vary", value: "Accept" }] })),
};

export default nextConfig;
