import type { Metadata, Viewport } from "next";
import { site } from "./profile";
import type { PageContent } from "./types";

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
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  };
}

export const viewport: Viewport = { themeColor: "#07080b" };
