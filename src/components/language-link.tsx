"use client";

import { useEffect } from "react";
import { farsiLabel } from "@/fonts/latin";
import type { Locale } from "@/content/types";

interface Props {
  href: string;
  locale: Locale;
  label: string;
}

/** Keep the explicit choice in the URL until the browser remembers it. */
export function LanguageLink({ href, locale, label }: Props) {
  useEffect(() => {
    const url = new URL(location.href);
    const current = document.documentElement.lang.split("-")[0];
    if (url.searchParams.get("lang") !== current) return;
    try {
      if (!document.cookie.split(/;\s*/).includes(`lang=${current}`)) return;
    } catch {
      return; // Some browsers deny access to cookies entirely.
    }
    url.searchParams.delete("lang");
    history.replaceState(history.state, "", url);
  }, []);

  return (
    // A full page load: each language has its own root layout.
    <a
      href={`${href}?lang=${locale}`}
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      hrefLang={locale}
      onClick={(event) => {
        event.currentTarget.hash = location.hash;
      }}
      className={`relative z-10 inline-flex min-h-11 min-w-11 justify-center items-center text-ink hover:text-gold ${
        locale === "fa" ? `${farsiLabel.className} text-[0.9375rem]` : "font-extrabold"
      }`}
    >
      {label}
    </a>
  );
}
