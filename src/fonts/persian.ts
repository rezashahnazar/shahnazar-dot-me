import localFont from "next/font/local";

export const iranYekan = localFont({
  src: [
    { path: "./IranYekan/iranyekan_regular.woff2", weight: "400" },
    { path: "./IranYekan/iranyekan_medium.woff", weight: "500" },
    { path: "./IranYekan/iranyekan_bold.woff2", weight: "700" },
    { path: "./IranYekan/iranyekan_extrabold.woff", weight: "800" },
  ],
  variable: "--font-persian",
  display: "swap",
  // Next.js would preload these on the English page too; the stylesheet asks for them on /fa.
  preload: false,
});
