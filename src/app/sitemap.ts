import type { MetadataRoute } from "next";
import { site } from "@/content/profile";

const languages = { en: `${site.url}/`, fa: `${site.url}/fa` };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: languages.en, alternates: { languages } },
    { url: languages.fa, alternates: { languages } },
  ];
}
