import type { PageContent } from "@/content/types";
import { Career } from "@/drawings/career";
import { Part } from "./part";
import { RecordColumn } from "./record";
import { Rich } from "./rich";

/** Part two. Who he is in a few sentences, his career at a glance, then the dated record. */
export function Background({ content }: { content: PageContent }) {
  const { background, life, locale, nav } = content;

  return (
    <Part
      id="background"
      name={nav.background}
      ground="night"
      heading={background.heading}
      beside={<p className="type-lead max-w-[38rem]">{background.about}</p>}
    >
      <div className="mt-14 lg:mt-24">
        <Career
          life={life}
          locale={locale}
          heading={
            <h3 className="type-panel">
              <Rich>{life.heading}</Rich>
            </h3>
          }
        />
      </div>
      <div className="mt-14 grid gap-x-12 lg:mt-20 lg:grid-cols-3">
        <RecordColumn id="medicine" subject="medicine" group={content.medicine} />
        <RecordColumn id="work" subject="software" group={content.work} />
        <RecordColumn id="teaching" subject="teaching" group={content.teaching} />
      </div>
    </Part>
  );
}
