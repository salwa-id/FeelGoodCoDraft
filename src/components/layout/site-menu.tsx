"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { type NavItem, site } from "@/content/site";

/*
 * The menu behind the hamburger (client meeting, 22 Dec 2026): a full-screen Heritage Green
 * panel with the pages in big Warm Cream type and the brand pages under Brands. A native modal
 * dialog, so focus stays inside, Escape closes it and the page behind cannot be scrolled or read
 * out. It wipes in from the top and fades its links in one after another.
 */
export function SiteMenu({ items }: { items: NavItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const pathname = usePathname();

  const open = () => {
    setClosing(false);
    dialogRef.current?.showModal();
  };
  const close = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return dialog.close();
    setClosing(true);
    window.setTimeout(() => {
      dialog.close();
      setClosing(false);
    }, 420);
  };

  // A link to another page closes the menu once the page changes
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const here = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  let order = 0;

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-controls="site-menu"
        aria-label="Open menu"
        className="header-icon menu-icon group"
      >
        {/* Three lines of different lengths that even out on hover */}
        <span aria-hidden="true" className="flex w-7 flex-col items-end gap-[6px]">
          <span className="h-[1.5px] w-7 rounded-sm bg-current" />
          <span className="menu-line-2 h-[1.5px] w-4 rounded-sm bg-current" />
          <span className="menu-line-3 h-[1.5px] w-5.5 rounded-sm bg-current" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        id="site-menu"
        aria-label="Menu"
        data-closing={closing ? "" : undefined}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        className="site-menu bg-green text-cream"
      >
        <div className="flex h-full flex-col edge-x pt-[env(safe-area-inset-top,0px)] pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]">
          <div className="flex min-h-18 flex-none items-center justify-between gap-4 md:min-h-22">
            <Link
              href="/"
              aria-label="The Feelgood Co., home"
              onClick={close}
              className="inline-flex min-h-11 items-center rounded-sm"
            >
              <Logo className="w-[4.25rem] text-cream md:w-[5.5rem]" label="" />
            </Link>
            <button type="button" onClick={close} aria-label="Close menu" className="header-icon text-cream">
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              >
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          </div>

          <nav
            aria-label="Main"
            className="flex min-h-0 flex-1 flex-col justify-center lg:px-[calc(var(--gutter)-2rem)]"
          >
            <ul className="flex flex-col divide-y divide-cream/20">
              {items.map((item) => (
                <li key={item.href} className="max-w-none py-[min(1.2svh,0.75rem)]">
                  {item.children ? (
                    <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-10">
                      <p
                        className="menu-item text-[clamp(1.625rem,min(6.2svh,1.2rem+2.6vw),3.75rem)] leading-tight font-black"
                        style={{ "--i": order++ } as React.CSSProperties}
                      >
                        {item.label}
                      </p>
                      <ul className="flex flex-wrap gap-x-6 pb-2 md:pb-0">
                        {item.children.map((child) => (
                          <li
                            key={child.href}
                            className="menu-item"
                            style={{ "--i": order } as React.CSSProperties}
                          >
                            <Link
                              href={child.href}
                              onClick={close}
                              aria-current={here(child.href) ? "page" : undefined}
                              className="inline-flex min-h-11 items-center text-sm font-bold tracking-[0.12em] uppercase transition-colors duration-300 ease-[ease] hover:text-butter aria-[current=page]:text-sunny"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={here(item.href) ? "page" : undefined}
                      className="menu-item group flex items-baseline justify-between gap-4 text-[clamp(1.625rem,min(6.2svh,1.2rem+2.6vw),3.75rem)] leading-tight font-black"
                      style={{ "--i": order++ } as React.CSSProperties}
                    >
                      {/* Only the thin rules between links; the current page in Sunny, no underline (27 Dec 2026) */}
                      <span className="transition-colors duration-300 ease-[ease] group-hover:text-butter group-aria-[current=page]:text-sunny">
                        {item.label}
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {site.contactEmail ? (
            <p className="flex-none text-sm lg:px-[calc(var(--gutter)-2rem)]">
              <a
                href={`mailto:${site.contactEmail}`}
                className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"
              >
                {site.contactEmail}
              </a>
            </p>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
