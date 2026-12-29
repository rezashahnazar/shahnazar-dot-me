import Image from "next/image";
import illustration from "@/assets/syncope/illustration.png";
import icon from "@/assets/syncope/icon.png";
import { syncopeAi } from "@/content/profile";
import { syncope } from "@/content/syncope";
import type { Locale } from "@/content/types";
import { Disclosure } from "./disclosure";
import { Room } from "./part";
import { Rich } from "./rich";

export function SyncopeProject({ locale }: { locale: Locale }) {
  const project = syncope[locale];
  return (
    <Room
      id="syncopeai"
      name={project.name}
      note={
        <>
          <p>{project.clinic}</p>
          <a className="link mt-2 inline-flex min-h-11 items-center" href={syncopeAi.href}>{project.signIn}</a>
          <p className="text-quiet">{project.access}</p>
        </>
      }
    >
      <article className="panel project" data-ground="night">
        <Image src={illustration} alt="" sizes="(min-width: 768px) 380px, 72vw" className="project-art" />
        <div className="project-copy">
          <p lang="en" dir="ltr" translate="no" className="flex w-fit items-center gap-2.5 font-extrabold text-ink">
            <Image src={icon} width={36} height={36} className="rounded-lg" alt="" />
            SyncopeAI
          </p>
          <h4 className="type-panel mt-6"><Rich>{project.heading}</Rich></h4>
          <p className="mt-4 max-w-[36rem]">{project.introduction}</p>
        </div>
      </article>
      <div className="mt-5">
        {project.features.map(({ title, flow, body }, index) => (
          <Disclosure key={title} label={title} open={index === 0}>
            <ol className="project-flow type-small">
              {flow.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <p className="max-w-[42rem] pb-7">{body}</p>
          </Disclosure>
        ))}
      </div>
      <p className="type-small mt-6 max-w-[44rem]">{project.engineering}</p>
    </Room>
  );
}
