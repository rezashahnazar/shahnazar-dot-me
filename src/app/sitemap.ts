import type { MetadataRoute } from "next";
import { consult } from "@/content/consult";
import { site } from "@/content/profile";

const languages = { en: `${site.url}/`, fa: `${site.url}/fa` };
const sessions = { en: `${site.url}${consult.en.path}`, fa: `${site.url}${consult.fa.path}` };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: languages.en, alternates: { languages } },
    { url: languages.fa, alternates: { languages } },
    { url: sessions.en, alternates: { languages: sessions } },
    { url: sessions.fa, alternates: { languages: sessions } },
  ];
}
