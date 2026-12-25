import localFont from "next/font/local";

export const bricolage = localFont({
  src: "./bricolage/bricolage-latin.woff2",
  weight: "400 800",
  declarations: [{ prop: "font-stretch", value: "85% 100%" }],
  variable: "--font-latin",
  // The generated fallback is Arial, which would claim Persian letters before IRANYekan.
  adjustFontFallback: false,
  display: "swap",
});
