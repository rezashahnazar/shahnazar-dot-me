import localFont from "next/font/local";

/** The typeface on every film cover. */
export const bricolage = localFont({
  src: "./bricolage/bricolage-latin.woff2",
  weight: "400 800",
  declarations: [{ prop: "font-stretch", value: "85% 100%" }],
  variable: "--font-latin",
  display: "swap",
  // The generated fallback is Arial, which would claim Persian letters before IRANYekan.
  adjustFontFallback: false,
});

/** Only the letters of "فارسی", so the English page can set that one word in IRANYekan. */
export const farsiLabel = localFont({
  src: "./IranYekan/iranyekan-farsi-label.woff2",
  weight: "500",
  display: "swap",
  adjustFontFallback: false,
});
