import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { preload } from "react-dom";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { SectionStack } from "@/components/motion/section-stack";
import { ContactNudge } from "@/components/system/contact-nudge";
import { AnalyticsConsent } from "@/components/system/consent";
import { OfflineBanner } from "@/components/system/offline-banner";
import { ServiceWorker } from "@/components/system/service-worker";
import { SiteLoader } from "@/components/system/site-loader";
import { Logo } from "@/components/brand/logo";
import { site } from "@/content/site";
import { organizationJsonLd } from "@/lib/seo";
import { lato } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} | Hospitality and management consulting in Bahrain`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.shortName,
  openGraph: { type: "website", siteName: site.shortName, locale: site.locale, url: "/" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets env(safe-area-inset-*) work around notches in landscape
  interactiveWidget: "resizes-content",
  themeColor: "#eee5d8", // the cream-deep page background under the status bar
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // The logo is drawn with a CSS mask, which browsers discover late. Fetch it with the HTML.
  preload("/brand/logo-mask.svg", {
    as: "image",
    type: "image/svg+xml",
    fetchPriority: "high",
    crossOrigin: "anonymous", // CSS masks fetch in CORS mode; the preload must match to be reused
  });
  return (
    <html
      lang="en"
      dir="ltr"
      className={lato.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Before first paint: mark JS as on, and skip the intro loader if this tab has seen it */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){d.classList.add('js');try{if(sessionStorage.getItem('fg-intro'))d.classList.add('no-loader')}catch(e){}})(document.documentElement)",
          }}
        />
      </head>
      <body className="flex min-h-svh flex-col">
        {/* Intro loader, once per visit (styles in globals.css, "Loader") */}
        <div id="loader" aria-hidden="true" className="site-loader">
          <Logo className="site-loader-logo text-ink" label="" />
          <div className="flex gap-2.5">
            {[0, 150, 300].map((delay) => (
              <span key={delay} className="site-loader-dot" style={{ animationDelay: `${delay}ms` }} />
            ))}
          </div>
        </div>
        <a
          href="#main"
          className="sr-only z-50 bg-charcoal py-3 page-x text-sm font-bold text-cream focus:not-sr-only focus:fixed focus:inset-x-0 focus:top-0"
        >
          Skip to content
        </a>
        <OfflineBanner />
        <SiteHeader />
        {/* Page changes crossfade with a small rise and blur (styles in globals.css, "page") */}
        <ViewTransition default="page">
          <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
            {children}
          </main>
        </ViewTransition>
        <SiteFooter />
        <AnalyticsConsent />
        <ServiceWorker />
        <SiteLoader />
        <RevealObserver />
        <SectionStack />
        <ContactNudge />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
