"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/content/site";

/*
 * Navigation as in Salwa's header reference (13 Dec 2026): small, spaced capitals, black on Sunny,
 * the current page bold in cream. She accepted the low contrast of cream on Sunny for this.
 * The capitals come from CSS, so screen readers read the words normally.
 */
export function NavLinks({
  items,
  className,
  hideHomeOnPhones,
}: {
  items: NavItem[];
  className?: string;
  hideHomeOnPhones?: boolean;
}) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {items.map((item) => {
        const current = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li
            key={item.href}
            className={hideHomeOnPhones && item.href === "/" ? "hidden sm:list-item" : undefined}
          >
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className="inline-flex min-h-11 items-center text-[0.8125rem] font-medium tracking-[0.14em] uppercase transition-colors duration-150 ease-[ease] hover:text-cream aria-[current=page]:font-bold aria-[current=page]:text-cream"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
