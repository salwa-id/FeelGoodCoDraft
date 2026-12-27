import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { HeaderMeasure } from "@/components/layout/header-measure";
import { HeaderShell } from "@/components/layout/header-shell";
import { SiteMenu } from "@/components/layout/site-menu";
import { mainNav } from "@/content/site";

/*
 * See-through header (Salwa, 27 Dec 2026): the logo on the left, a contact icon and the menu
 * icon on the right, with no background behind any of them. On wide screens it stays in place
 * and sits in the page's side gutters, clear of the content (as on alghalia.com). On phones and
 * tablets, where there is no gutter, it slides away while scrolling down and returns on the way
 * up. The logo and icons turn Warm Cream over photos and green (HeaderShell).
 */
export function SiteHeader() {
  return (
    <HeaderShell className="site-header fixed inset-x-0 top-0 z-40 edge-x pt-[env(safe-area-inset-top,0px)]">
      <div className="flex min-h-18 items-center justify-between gap-4 md:min-h-22">
        <Link
          href="/"
          aria-label="The Feelgood Co., home"
          className="inline-flex min-h-11 w-fit items-center rounded-sm"
        >
          <Logo className="header-logo w-[4.25rem] md:w-[5.25rem]" label="" />
        </Link>
        <div className="flex items-center gap-1">
          <Link href="/contact" aria-label="Contact us" title="Contact us" className="header-icon group">
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2.75" y="5" width="18.5" height="14" rx="2.5" />
              <path
                d="M3.5 6.5l8.5 6.25 8.5-6.25"
                className="origin-center transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-y-[1px]"
              />
            </svg>
          </Link>
          <SiteMenu items={mainNav} />
        </div>
      </div>
      <HeaderMeasure />
    </HeaderShell>
  );
}
