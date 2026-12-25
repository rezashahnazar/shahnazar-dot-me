"use client";

import { farsiLabel } from "@/fonts/latin";
import type { Locale } from "@/content/types";

interface Props {
  href: string;
  locale: Locale;
  label: string;
}

/** Remembers the choice, so the redirect in proxy.ts never overrides it. */
export function LanguageLink({ href, locale, label }: Props) {
  return (
    // A full page load: each language has its own root layout.
    <a
      href={href}
      lang={locale}
      hrefLang={locale}
      onClick={() => {
        document.cookie = `lang=${locale}; path=/; max-age=31536000; samesite=lax`;
      }}
      className={`inline-flex min-h-11 items-center text-ink hover:text-gold ${
        locale === "fa" ? `${farsiLabel.className} text-[0.9375rem]` : "font-extrabold"
      }`}
    >
      {label}
    </a>
  );
}
