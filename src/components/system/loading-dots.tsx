"use client";

import { useOffline } from "next/offline";

/*
 * Three brand dots (the site's single motion idea). The whole indicator fades in after 400ms,
 * so fast loads never flash it. Reduced motion keeps the dots still.
 */
export function LoadingDots() {
  const offline = useOffline();
  return (
    <div
      role="status"
      className="flex flex-1 [animation:fgc-fade-in_200ms_var(--ease-out)_400ms_forwards] items-start section-y page-x opacity-0"
    >
      <div className="page-width flex flex-col gap-4">
        <div className="flex gap-2" aria-hidden="true">
          {["bg-sunny", "bg-sage", "bg-butter"].map((color, i) => (
            <span
              key={color}
              className={`size-3 rounded-full ${color} motion-safe:[animation:fgc-dot_900ms_var(--ease-in-out)_infinite]`}
              style={{ animationDelay: `${i * 120}ms` }}
            />
          ))}
        </div>
        <p className="text-sm">{offline ? "Waiting for a connection to load this page." : "Loading"}</p>
      </div>
    </div>
  );
}
