"use client";

import { useEffect, useRef, useState } from "react";

export interface NavItem {
  href: string;
  label: string;
}

/** Wide screens: the pen's dot stands under the part being read and moves with it. */
export function SiteNav({ items, here }: { items: NavItem[]; here?: string }) {
  const list = useRef<HTMLUListElement>(null);
  const [left, setLeft] = useState(0);

  useEffect(() => {
    const menu = list.current;
    if (!menu || !here) return;
    const link = menu.querySelector<HTMLElement>(`a[href="${here}"]`);
    if (!link) return;
    const measure = () => setLeft(link.offsetLeft + link.offsetWidth / 2);
    const observer = new ResizeObserver(measure);
    observer.observe(menu);
    observer.observe(link);
    return () => observer.disconnect();
  }, [here]);

  return (
    <nav className="relative hidden lg:block">
      <ul ref={list} className="flex gap-8">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={item.href === here ? "true" : undefined}
              className="inline-flex min-h-11 min-w-6 items-center justify-center transition-colors hover:text-gold aria-[current]:text-gold"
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
