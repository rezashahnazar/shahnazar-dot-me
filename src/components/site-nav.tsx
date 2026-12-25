"use client";

import { useEffect, useRef, useState } from "react";

export interface NavItem {
  href: string;
  label: string;
  className?: string;
}

/** Wide screens: the white dot sits under the part of the page being read and moves with it. */
export function SiteNav({ items }: { items: NavItem[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [here, setHere] = useState<string>();
  const [left, setLeft] = useState(0);

  useEffect(() => {
    const sections = items.flatMap(({ href }) => document.querySelector(href) ?? []);
    const seen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) seen.add(entry.target);
          else seen.delete(entry.target);
        }
        const current = sections.findLast((section) => seen.has(section));
        setHere(current ? `#${current.id}` : undefined);
      },
      // A thin band a third of the way down the window.
      { rootMargin: "-33% 0px -66% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>(`a[href="${here}"]`);
    if (link) setLeft(link.offsetLeft + link.offsetWidth / 2);
  }, [here]);

  return (
    <nav className="relative hidden lg:block">
      <ul ref={list} className="flex gap-7">
        {items.map((item) => (
          <li key={item.href} className={item.className}>
            <a
              href={item.href}
              aria-current={item.href === here ? "true" : undefined}
              className="inline-flex min-h-11 items-center transition-colors hover:text-ink aria-[current]:text-ink"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <span className="nav-dot" data-on={Boolean(here)} style={{ transform: `translateX(${left}px)` }} />
    </nav>
  );
}
