"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/content/site";
import { cn } from "@/lib/cn";

/*
 * Navigation as in Salwa's header reference (13 Dec 2026): small, spaced capitals, black on Sunny,
 * the current page bold in cream. She accepted the low contrast of cream on Sunny for this.
 * The capitals come from CSS, so screen readers read the words normally.
 * An item with children (Brands) opens a small cream list: below the header, above the footer.
 */
export const navLinkClass =
  "inline-flex min-h-11 items-center text-[0.8125rem] font-medium tracking-[0.14em] uppercase transition-colors duration-150 ease-[ease] hover:text-cream aria-[current=page]:font-bold aria-[current=page]:text-cream data-current:font-bold data-current:text-cream";

const isCurrent = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

export function NavLinks({
  items,
  className,
  hideHomeOnPhones,
  menuPlacement = "below",
}: {
  items: NavItem[];
  className?: string;
  hideHomeOnPhones?: boolean;
  menuPlacement?: "below" | "above";
}) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {items.map((item) => {
        const current = isCurrent(pathname, item.href);
        if (item.children) {
          return <NavMenu key={item.href} item={item} current={current} placement={menuPlacement} />;
        }
        return (
          <li
            key={item.href}
            className={hideHomeOnPhones && item.href === "/" ? "hidden sm:list-item" : undefined}
          >
            <Link href={item.href} aria-current={current ? "page" : undefined} className={navLinkClass}>
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function NavMenu({
  item,
  current,
  placement,
}: {
  item: NavItem;
  current: boolean;
  placement: "below" | "above";
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number>(0);
  const hoverOpened = useRef(false); // a click right after a hover-open keeps it open
  const listId = useId();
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
    const onScroll = () => setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  // A mouse can open it by hovering; touch and keyboard use the button
  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (!open) hoverOpened.current = true;
    setOpen(true);
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hoverOpened.current = false;
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  return (
    <li
      ref={rootRef}
      className="relative"
      onPointerEnter={hoverOpen}
      onPointerLeave={hoverClose}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        data-current={current ? "" : undefined}
        onClick={() => {
          if (hoverOpened.current) hoverOpened.current = false;
          else setOpen((v) => !v);
        }}
        className={cn(navLinkClass, "gap-1.5")}
      >
        {item.label}
        <svg
          aria-hidden="true"
          width="10"
          height="10"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "transition-transform duration-200 ease-[var(--ease-out)]",
            (placement === "above") !== open && "rotate-180",
          )}
        >
          <path d="M3 6l5 5 5-5" />
        </svg>
      </button>
      <div
        id={listId}
        data-open={open ? "" : undefined}
        data-placement={placement}
        className="nav-menu absolute left-1/2 z-50 w-max min-w-[12rem] -translate-x-1/2"
      >
        {/* Brand names in Heritage Green, bold for the page you are on (Salwa, 20 Dec 2026) */}
        <ul className="flex flex-col rounded-md bg-cream p-1.5 text-green ring-1 ring-ink/10">
          {item.children!.map((child) => {
            const here = pathname === child.href;
            return (
              <li key={child.href} className="max-w-none">
                <Link
                  href={child.href}
                  aria-current={here ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-10 items-center rounded-sm px-3 text-sm font-medium transition-colors duration-150 ease-[ease] hover:bg-cream-deep aria-[current=page]:font-bold"
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}
