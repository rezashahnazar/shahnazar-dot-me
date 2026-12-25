import type { ReactNode } from "react";
import type { Locale, PageContent } from "@/content/types";
import { CareerPhone } from "./career-phone";
import { CareerWide } from "./career-wide";

interface Props {
  life: PageContent["life"];
  locale: Locale;
  heading: ReactNode;
}

/** One recording, read with a mouse on wide screens and with a thumb on phones. */
export const Career = ({ life, locale, heading }: Props) => (
  <div className="relative">
    {heading}
    <p className="mt-3 text-quiet max-lg:hidden">{life.hint}</p>
    <div className="hidden lg:block">
      <CareerWide life={life} locale={locale} />
    </div>
    <div className="lg:hidden">
      <CareerPhone life={life} locale={locale} />
    </div>
  </div>
);
