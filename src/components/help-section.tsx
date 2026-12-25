import { site } from "@/content/profile";
import type { PageContent } from "@/content/types";
import { Rich } from "./rich";

/** What people can come to him for. Every reason has its own address and opens its own email. */
export function HelpSection({ help }: { help: PageContent["help"] }) {
  return (
    <section id="help" className="page pt-24 lg:grid lg:grid-cols-[5fr_7fr] lg:gap-x-16 lg:pt-36">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="type-title">
          <Rich>{help.heading}</Rich>
        </h2>
        <p className="type-lead mt-5 max-w-[34rem]">{help.about}</p>
        <p className="mt-5 text-quiet">{help.boundary}</p>
      </div>
      <ul className="mt-12 border-t border-hair lg:mt-2">
        {help.items.map((item) => (
          <li key={item.id} id={item.id} className="border-b border-hair">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(item.subject)}`}
              className="group grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[1fr_auto] lg:py-8"
            >
              <h3 className="type-heading">
                <Rich>{item.title}</Rich>
              </h3>
              <span className="font-extrabold text-ink underline decoration-hair decoration-2 underline-offset-[0.35em] transition-colors group-hover:decoration-gold max-sm:order-last sm:self-center">
                {help.write}
              </span>
              <p className="max-w-[38rem] transition-colors group-hover:text-ink sm:col-span-2">{item.body}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
