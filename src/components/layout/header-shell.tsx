"use client";

import { useEffect, useRef, useState } from "react";

/*
 * The header fades away as you scroll down and comes back as soon as you scroll up, so each
 * section gets the whole screen (client team, 15 Dec 2026). It stays while the home hero is
 * still playing (its scenes sit under the header) and whenever something in it has focus, and it
 * stays hidden throughout pinned scroll sections.
 */
export function HeaderShell({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = ref.current;
      if (!header) return;
      const y = Math.max(window.scrollY, 0);
      const dy = y - last;
      last = y;
      const hero = document.querySelector<HTMLElement>(".hero:not([data-stack])");
      const heroEnd = hero ? hero.offsetTop + hero.offsetHeight - window.innerHeight : 0;
      // Inside a pinned scroll section (portfolio, areas of focus) it stays away even on the
      // way back up, so it never covers the section (Salwa, 20 Dec 2026)
      const inPinned = [...document.querySelectorAll<HTMLElement>('[data-mode="pin"]')].some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
      });
      if (y <= header.offsetHeight || y < heroEnd || header.contains(document.activeElement)) {
        setHidden(false);
      } else if (inPinned || dy > 4) {
        setHidden(true);
      } else if (dy < -4) {
        setHidden(false);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      ref={ref}
      data-hidden={hidden ? "" : undefined}
      onFocus={() => setHidden(false)}
      className={className}
    >
      {children}
    </header>
  );
}
