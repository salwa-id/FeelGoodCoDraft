import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { HeaderMeasure } from "@/components/layout/header-measure";
import { NavLinks } from "@/components/layout/nav-links";
import { mainNav } from "@/content/site";

/*
 * Header from the mockup (Salwa, 13 Dec 2026): Sunny, black logo on the left, navigation centred.
 * On phones the links sit on the right and Home is the logo. Sticky only on screens tall enough.
 */
export function SiteHeader() {
  return (
    <header className="z-40 bg-sunny page-x pt-[env(safe-area-inset-top,0px)] text-ink [@media(min-height:30rem)]:sticky [@media(min-height:30rem)]:top-0">
      <div className="page-width grid min-h-16 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 md:min-h-20 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label="The Feelgood Co., home"
          className="inline-flex min-h-11 w-fit items-center rounded-sm"
        >
          <Logo className="w-[4.5rem] text-ink md:w-[5.75rem]" label="" />
        </Link>
        <nav aria-label="Main" className="justify-self-end md:justify-self-center">
          <NavLinks
            items={mainNav}
            hideHomeOnPhones
            className="flex flex-wrap justify-end gap-x-5 md:justify-center md:gap-x-8"
          />
        </nav>
      </div>
      <HeaderMeasure />
    </header>
  );
}
