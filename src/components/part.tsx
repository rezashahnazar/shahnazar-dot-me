import type { ReactNode } from "react";
import { Rich } from "./rich";

export type Ground = "paper" | "night";

interface PartProps {
  id: string;
  /** The name the navigation uses. The header shows it on phones while the part is read. */
  name: string;
  ground: Ground;
  heading: string;
  /** What stands across from the title: who he is, or an index of what follows. */
  beside: ReactNode;
  children: ReactNode;
}

/**
 * One of the page's four parts. Each has its own ground and answers one question. Its title is
 * the largest thing in it, so a visitor always knows where a part begins and which one it is.
 */
export function Part({ id, name, ground, heading, beside, children }: PartProps) {
  return (
    <section id={id} data-part={name} data-ground={ground} aria-labelledby={`${id}-title`} className="part">
      <div className="page">
        <div className={`gap-x-10 lg:grid lg:items-end ${ground === "paper" ? "lg:grid-cols-[auto_1fr]" : "lg:grid-cols-[7fr_5fr]"}`}>
          <h2 id={`${id}-title`} className="type-part">
            <Rich>{heading}</Rich>
          </h2>
          <div className="mt-6 lg:mb-2 lg:mt-0">{beside}</div>
        </div>
        {children}
      </div>
    </section>
  );
}

/** What a part holds, as links in the order they appear. */
export const Index = ({ items }: { items: { href: string; label: string; className?: string }[] }) => (
  <ul className="index">
    {items.map((item) => (
      <li key={item.href} className={item.className}>
        <a href={item.href}>{item.label}</a>
      </li>
    ))}
  </ul>
);

interface RoomProps {
  id: string;
  name: string;
  /** Said once beside the name: a language, or how he works. */
  note?: ReactNode;
  children: ReactNode;
}

/** One kind of work, always laid out the same way: its name at the side, the works beside it. */
export function Room({ id, name, note, children }: RoomProps) {
  return (
    <section id={id} aria-labelledby={`${id}-name`} className="room">
      <div className="room-name">
        <h3 id={`${id}-name`} className="type-heading">
          <b>{name}</b>
        </h3>
        {note && <div className="type-small mt-2 max-w-[34rem]">{note}</div>}
      </div>
      <div className="mt-7 min-w-0 lg:mt-1">{children}</div>
    </section>
  );
}
