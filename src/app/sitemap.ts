import type { MetadataRoute } from "next";
import { consult } from "@/content/consult";
import { site, updated } from "@/content/profile";

/** Both languages of a page, each naming the other. */
const pair = (en: string, fa: string, lastModified: string): MetadataRoute.Sitemap => {
  const languages = { en: `${site.url}${en}`, fa: `${site.url}${fa}`, "x-default": `${site.url}${en}` };
  return [languages.en, languages.fa].map((url) => ({ url, lastModified, alternates: { languages } }));
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pair("/", "/fa", updated.home), ...pair(consult.en.path, consult.fa.path, updated.consult)];
}
