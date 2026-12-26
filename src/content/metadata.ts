import type { Metadata, Viewport } from "next";
import { consult } from "./consult";
import { site } from "./profile";
import type { Locale, PageContent } from "./types";

export function pageMetadata(content: PageContent): Metadata {
  const { meta, path, locale } = content;

  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    authors: [{ name: site.name.en, url: site.url }],
    alternates: {
      canonical: path,
      languages: { en: "/", fa: "/fa", "x-default": "/" },
      types: { "text/markdown": path === "/" ? "/index.md" : "/fa.md" },
    },
    openGraph: {
      type: "profile",
      url: path,
      siteName: site.name.en,
      title: meta.title,
      description: meta.description,
      firstName: "Reza",
      lastName: "Shahnazar",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      alternateLocale: locale === "fa" ? "en_US" : "fa_IR",
    },
    twitter: { card: "summary_large_image", creator: "@rezashahnazar" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    // Proves to Bing Webmaster Tools that the site is his. Google checks the domain itself.
    verification: { other: { "msvalidate.01": "490A0580A866AD2C7FBDA153DE78E97E" } },
  };
}

export function consultMetadata(locale: Locale): Metadata {
  const { meta, path } = consult[locale];

  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    authors: [{ name: site.name.en, url: site.url }],
    alternates: {
      canonical: path,
      languages: { en: consult.en.path, fa: consult.fa.path, "x-default": consult.en.path },
      types: { "text/markdown": `${path}.md` },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name.en,
      title: meta.title,
      description: meta.description,
      locale: locale === "fa" ? "fa_IR" : "en_US",
      alternateLocale: locale === "fa" ? "en_US" : "fa_IR",
    },
    twitter: { card: "summary_large_image", creator: "@rezashahnazar" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  };
}

export const viewport: Viewport = { themeColor: "#07080b" };
