"use client";

import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import {
  readConsent,
  requestConsentPanel,
  subscribeConsent,
  subscribeConsentPanel,
  writeConsent,
  type Consent,
} from "@/lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

function useConsent(): Consent | null {
  // null on the server and during hydration, so the banner never flashes for returning visitors
  return useSyncExternalStore(subscribeConsent, readConsent, () => null);
}

/**
 * Loads Google Analytics only after consent, and shows a small banner until the visitor chooses.
 * With no NEXT_PUBLIC_GA_ID set, nothing renders and no banner is shown.
 */
export function AnalyticsConsent() {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => subscribeConsentPanel(() => setReopened(true)), []);

  if (!GA_ID || consent === null) return null;

  const showBanner = consent === "unset" || reopened;

  return (
    <>
      {consent === "granted" ? <GoogleAnalytics gaId={GA_ID} /> : null}
      {showBanner ? (
        <section
          aria-label="Cookie choice"
          className="fixed inset-x-0 bottom-0 z-50 p-[max(0.75rem,env(safe-area-inset-bottom,0px))] sm:inset-x-auto sm:left-0 sm:max-w-md"
        >
          <div className="rounded-lg border border-charcoal/15 bg-cream-deep p-5 text-charcoal">
            <p className="text-sm">
              We use Google Analytics to understand how the site is used. It only runs if you allow it.{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                Privacy policy
              </Link>
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                onClick={() => {
                  writeConsent("granted");
                  setReopened(false);
                }}
              >
                Allow
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  const wasGranted = consent === "granted";
                  writeConsent("denied");
                  setReopened(false);
                  if (wasGranted) window.location.reload(); // unloads the GA script
                }}
              >
                Decline
              </Button>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button type="button" className={className} onClick={requestConsentPanel}>
      Cookie settings
    </button>
  );
}
