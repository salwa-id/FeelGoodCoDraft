"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/site";
import { cn } from "@/lib/cn";
import { navLinkClass } from "./nav-links";

/*
 * Phones: with Brands added, the links no longer fit on one row, so they move into a menu that
 * drops down under the header (a familiar pattern). Brand pages are listed under Brands.
 */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const link = (item: NavItem, sub = false) => {
    const here = item.href === "/" ? pathname === "/" : pathname === item.href;
    return (
      <Link
        href={item.href}
        aria-current={here ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={cn(
          "flex min-h-11 items-center rounded-sm px-3 transition-colors duration-150 ease-[ease] hover:bg-cream-deep aria-[current=page]:text-green",
          sub ? "text-sm font-medium text-green aria-[current=page]:font-bold" : "text-base font-bold",
        )}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <div ref={rootRef} className="sm:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(navLinkClass, "gap-2.5")}
      >
        Menu
        <span aria-hidden="true" className="relative block h-3 w-4">
          <span
            className={cn(
              "absolute inset-x-0 top-0.5 h-0.5 rounded-sm bg-current transition-transform duration-200 ease-[var(--ease-out)]",
              open && "translate-y-1 rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute inset-x-0 bottom-0.5 h-0.5 rounded-sm bg-current transition-transform duration-200 ease-[var(--ease-out)]",
              open && "-translate-y-1 -rotate-45",
            )}
          />
        </span>
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        data-open={open ? "" : undefined}
        data-placement="below"
        className="nav-menu absolute inset-x-0 top-full z-50 page-x pb-4"
      >
        <ul className="flex max-h-[calc(100svh-6rem)] flex-col overflow-y-auto rounded-md bg-cream p-2 text-charcoal ring-1 ring-ink/10">
          {items.map((item) => (
            <li key={item.href} className="max-w-none">
              {item.children ? (
                <>
                  <p className="flex min-h-11 items-center px-3 text-base font-bold">{item.label}</p>
                  <ul className="mb-1 flex flex-col pl-3">
                    {item.children.map((child) => (
                      <li key={child.href} className="max-w-none">
                        {link(child, true)}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                link(item)
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
