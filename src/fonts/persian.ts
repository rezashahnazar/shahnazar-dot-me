import localFont from "next/font/local";

export const iranYekan = localFont({
  src: [
    { path: "./IranYekan/iranyekan_regular.woff2", weight: "400" },
    { path: "./IranYekan/iranyekan_medium.woff2", weight: "500" },
    { path: "./IranYekan/iranyekan_extrabold.woff2", weight: "800" },
  ],
  variable: "--font-persian",
  display: "swap",
  // Next.js would preload these on the English page too; the stylesheet asks for them on /fa.
  preload: false,
});
