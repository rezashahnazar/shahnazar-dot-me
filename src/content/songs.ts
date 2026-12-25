import type { Locale } from "./types";

export interface Song {
  /** The songs are in Persian, so this is the title on every page. */
  title: string;
  latin: string;
  year?: Record<Locale, string>;
  /** The year for search engines. */
  created?: string;
  note: Record<Locale, string>;
  singer?: string;
  poet: string;
  /** Only pages that open. */
  href?: string;
}

/** He composed, arranged, mixed and mastered all of them. */
export const songs: Song[] = [
  {
    title: "خبرت هست؟",
    latin: "Khabaret Hast?",
    year: { en: "2016", fa: "۱۳۹۵" },
    created: "2016",
    note: { en: "My melody and voice on a poem by Saadi.", fa: "شعر سعدی، با صدای خودم" }, // new
    poet: "Saadi",
    href: "https://beeptunes.com/track/210208276/%D8%AE%D8%A8%D8%B1%D8%AA-%D9%87%D8%B3%D8%AA%D8%9F",
  },
  {
    title: "جان شیرین",
    latin: "Jane Shirin",
    year: { en: "2017", fa: "۱۳۹۵" },
    created: "2017",
    note: { en: "My melody and voice on a poem by Saadi.", fa: "شعر سعدی، با صدای خودم" }, // new
    poet: "Saadi",
  },
  {
    title: "شبگرد",
    latin: "Shabgard",
    note: {
      en: "Composed with Kousha Bagheri, who sings it. Lyrics by Alireza Berenji.",
      fa: "آهنگ مشترک با کوشا باقری و با صدای او، ترانه از علیرضا برنجی", // new
    },
    singer: "Kousha Bagheri",
    poet: "Alireza Berenji",
    href: "https://beeptunes.com/track/76426668/%D8%B4%D8%A8%DA%AF%D8%B1%D8%AF",
  },
];
