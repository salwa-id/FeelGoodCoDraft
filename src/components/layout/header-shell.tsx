"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/*
 * The floating header (client meeting, 22 Dec 2026).
 * - Tone: it has no background, so it looks at what lies under its middle and sets
 *   data-tone="dark" over photos and green (Warm Cream logo) or "light" over cream (black logo).
 * - Wide screens: always shown, in the side gutters (Salwa, 27 Dec 2026).
 * - Phones and tablets: it slides away as you scroll down and comes back as soon as you scroll
 *   up. It stays at the very top, while the home hero plays, and whenever something in it has
 *   focus. It stays away inside pinned scroll sections, so it never covers them.
 */
export function HeaderShell({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("light");
  const pathname = usePathname();

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const readTone = () => {
      const header = ref.current;
      if (!header) return;
      // Read under the logo: on wide screens the header sits in the side gutter
      const y = header.offsetHeight / 2;
      const under = document.elementsFromPoint(Math.min(48, window.innerWidth / 2), Math.max(y, 8));
      for (const el of under) {
        if (header.contains(el)) continue;
        // Sections over photos say so themselves (their backgrounds let clicks through)
        const marked = el.closest<HTMLElement>("[data-tone]");
        if (marked) {
          setTone(marked.dataset.tone === "dark" ? "dark" : "light");
          return;
        }
        // The first opaque background under the header decides
        for (let node: Element | null = el; node; node = node.parentElement) {
          const bg = getComputedStyle(node).backgroundColor;
          const m = bg.match(/[\d.]+/g);
          if (!m) continue;
          const [r, g, b, a = "1"] = m.map(Number) as unknown as [number, number, number, number?];
          if (Number(a) < 0.5) continue;
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          setTone(lum < 150 ? "dark" : "light");
          return;
        }
      }
      setTone("light");
    };

    const update = () => {
      frame = 0;
      const header = ref.current;
      if (!header) return;
      const y = Math.max(window.scrollY, 0);
      const dy = y - last;
      last = y;
      const hero = document.querySelector<HTMLElement>(".hero:not([data-stack])");
      const heroEnd = hero ? hero.offsetTop + hero.offsetHeight - window.innerHeight : 0;
      const inPinned = [...document.querySelectorAll<HTMLElement>('[data-mode="pin"]')].some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
      });
      const wide = window.matchMedia("(min-width: 64rem)").matches; // always shown in the gutters
      if (wide || y <= 8 || y < heroEnd || header.contains(document.activeElement)) setHidden(false);
      else if (inPinned || dy > 4) setHidden(true);
      else if (dy < -4) setHidden(false);
      readTone();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // The hero's colour changes after a transition, and pages change: read again shortly after
    const timer = window.setInterval(readTone, 700);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <header
      ref={ref}
      data-hidden={hidden ? "" : undefined}
      data-tone={tone}
      onFocus={() => setHidden(false)}
      className={className}
    >
      {children}
    </header>
  );
}
