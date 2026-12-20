import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { NavLinks } from "@/components/layout/nav-links";
import { CookieSettingsButton } from "@/components/system/consent";
import { legalNav, mainNav, site } from "@/content/site";

/*
 * Footer from the mockup (Salwa, 13 Dec 2026): logo left, navigation centred, Instagram right,
 * then the tagline and copyright line centred. Black text on Sunny (9.6:1).
 */
const small = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-sunny page-x pt-10 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] text-ink">
      <div className="page-width grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="The Feelgood Co., home" className="inline-flex w-fit rounded-sm">
          <Logo className="w-28 text-ink md:w-32" label="" />
        </Link>
        <nav aria-label="Footer" className="md:justify-self-center">
          <NavLinks
            items={mainNav}
            menuPlacement="above"
            className="flex flex-wrap gap-x-5 md:justify-center md:gap-x-8"
          />
        </nav>
        {/* TODO(client): Instagram handle. Placeholder link until it is confirmed. */}
        <a
          href={site.instagram ? `https://www.instagram.com/${site.instagram}` : "#"}
          rel="noopener noreferrer"
          target={site.instagram ? "_blank" : undefined}
          aria-label={site.instagram ? "Instagram (opens in a new tab)" : "Instagram"}
          className="inline-flex size-11 items-center justify-center rounded-sm md:justify-self-end"
        >
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
      </div>
      <div className="page-width mt-8 flex flex-col gap-3 text-sm md:items-center md:text-center">
        <p className="max-w-none tracking-[0.03em]">{site.tagline}</p>
        <p className="text-xs">
          © <CopyrightYear /> {site.shortName} All rights reserved.
        </p>
        {/* Legal links on their own quiet line, apart from the copyright */}
        <ul className="flex flex-wrap items-center gap-x-6 text-xs md:justify-center">
          {legalNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={small}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <CookieSettingsButton className={small} />
          </li>
        </ul>
      </div>
    </footer>
  );
}

/* Prerendered with the page and refreshed daily, so the year rolls over without a rebuild. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
