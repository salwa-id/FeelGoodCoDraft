"use client";

import { useOffline } from "next/offline";

/** Polite notice while the connection is down. Next.js retries navigation on its own. */
export function OfflineBanner() {
  const offline = useOffline();
  return (
    <div role="status" aria-live="polite" className="contents">
      {offline ? (
        <p className="bg-butter py-3 page-x text-sm text-charcoal">
          You are offline. Pages you have visited still work, and the rest will load when the connection
          returns.
        </p>
      ) : null}
    </div>
  );
}
