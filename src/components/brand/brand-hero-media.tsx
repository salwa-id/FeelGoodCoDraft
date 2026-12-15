"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { BrandPhoto } from "@/content/brands";

/*
 * Background of a brand page hero (Salwa's reference, 13 Dec 2026): a muted, looping video when
 * the brand has one, with its photo as the poster; otherwise the photo with a very slow zoom.
 * Reduced motion: the video stays on its first frame and the photo stays still.
 */
export function BrandHeroMedia({ photo, video }: { photo: BrandPhoto; video?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (reduce.matches) el.pause();
      else el.play().catch(() => {});
    };
    apply();
    reduce.addEventListener("change", apply);
    return () => reduce.removeEventListener("change", apply);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-ink">
      {video ? (
        <video
          ref={ref}
          className="size-full object-cover"
          src={video}
          poster={photo.src}
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <Image src={photo.src} alt="" fill priority sizes="100vw" className="brand-hero-photo object-cover" />
      )}
      {/* An even veil (no gradient) so cream text reads on any frame */}
      <span className="absolute inset-0 bg-ink/50" />
    </div>
  );
}
