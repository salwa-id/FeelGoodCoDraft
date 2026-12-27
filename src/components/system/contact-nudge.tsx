"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ctaClasses } from "@/components/ui/button-styles";
import { contact } from "@/content/contact";
import { site } from "@/content/site";

/*
 * A reminder to get in touch when the visitor reaches the end of a page (client meeting,
 * 22 Dec 2026). Charcoal, so it stands out on green and Sunny alike, and it wipes in from the
 * right with its lines following one by one (Salwa, 27 Dec 2026). While the footer is in view, a small panel rises in the corner with the brochure's contact line, a Contact us
 * button and a close button. It never blocks the page and never moves focus; once closed it
 * stays away until the end of the next page. Not shown on the contact page itself.
 */
export function ContactNudge() {
  const pathname = usePathname();
  // The page the reminder was raised on; it goes away when the visitor moves to another page
  const [shownOn, setShownOn] = useState<string | null>(null);
  // Closing hides it for this page only; it comes back at the end of the next page
  // (Salwa, 27 Dec 2026: it had stayed away for the whole visit once closed)
  const [closedOn, setClosedOn] = useState<string | null>(null);
  const show = shownOn === pathname && closedOn !== pathname;

  useEffect(() => {
    if (pathname === "/contact") return;
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Shown while the end of the page is in view; it slips away again on the way back up
        setShownOn(entry.isIntersecting ? pathname : null);
      },
      { threshold: 0.1 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  const close = () => setClosedOn(pathname);

  return (
    <aside
      aria-label="Contact us"
      data-hidden={show ? undefined : ""}
      inert={!show}
      className="contact-nudge fixed right-[max(1rem,env(safe-area-inset-right,0px))] bottom-[max(1rem,env(safe-area-inset-bottom,0px))] left-[max(1rem,env(safe-area-inset-left,0px))] z-30 ml-auto max-w-[22rem] rounded-lg bg-charcoal p-5 text-cream ring-1 ring-cream/15 sm:p-6"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute top-2 right-2 flex size-11 items-center justify-center rounded-md transition-transform duration-200 ease-[var(--ease-out)] active:scale-[0.94]"
      >
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
        </svg>
      </button>
      <p
        className="nudge-part pr-8 text-xl leading-tight font-black"
        style={{ "--i": 0 } as React.CSSProperties}
      >
        {contact.title}
      </p>
      <p className="nudge-part mt-2 text-sm leading-relaxed" style={{ "--i": 1 } as React.CSSProperties}>
        {contact.lead}{" "}
        {site.contactEmail ? (
          <a
            href={`mailto:${site.contactEmail}`}
            className="font-bold [overflow-wrap:anywhere] underline underline-offset-4"
          >
            {site.contactEmail}
          </a>
        ) : null}
      </p>
      <Link
        href="/contact"
        onClick={close}
        className={`${ctaClasses.sunny} nudge-part mt-4`}
        style={{ "--i": 2 } as React.CSSProperties}
      >
        Contact us
      </Link>
    </aside>
  );
}
