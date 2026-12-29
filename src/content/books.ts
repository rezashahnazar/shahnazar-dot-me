import genetics from "@/assets/books/genetics.webp";
import biostatistics from "@/assets/books/biostatistics.webp";
import firstStage from "@/assets/books/first-stage.webp";
import secondStage from "@/assets/books/second-stage.webp";
import international from "@/assets/books/international.webp";
import type { Entry } from "./types";

// Front covers from the linked Digikala editions. The square scans have white margins.
// Height is the printed area in the original 800 px image, used to frame it with CSS.
function edition(product: number, image: typeof genetics, height = 800) {
  return {
    href: `https://www.digikala.com/product/dkp-${product}/`,
    cover: { image, height },
  };
}

export const editions = {
  genetics: edition(1902503, genetics, 750),
  biostatistics: edition(13792425, biostatistics, 760),
  firstStage: edition(10066431, firstStage),
  secondStage: edition(10066813, secondStage),
  international: edition(10106563, international),
};

export type Book = Entry & ReturnType<typeof edition>;
