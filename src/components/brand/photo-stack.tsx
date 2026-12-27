"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; alt: string };

/*
 * The brand's photographs fanned out like a hand of cards (Salwa, 27 Dec 2026): one in front,
 * the others peeking out behind it. Clicking one that peeks out brings it to the front, and the
 * rest settle back in order. Takes any number of photos; three to five look best.
 */
export function PhotoStack({ photos, name }: { photos: Photo[]; name: string }) {
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const toFront = (i: number) => setOrder((o) => [i, ...o.filter((x) => x !== i)]);

  return (
    <div
      role="group"
      aria-label={`${name} photographs`}
      className="photo-stack relative mr-[24%] ml-auto aspect-[4/5] w-[min(72%,24rem)] lg:max-h-[66svh] lg:justify-self-end"
      data-reveal="pop"
    >
      {photos.map((photo, i) => {
        const depth = order.indexOf(i);
        const front = depth === 0;
        return (
          <button
            key={photo.src}
            type="button"
            onClick={() => toFront(i)}
            aria-pressed={front}
            aria-label={front ? photo.alt : `Bring to the front: ${photo.alt}`}
            className="photo-card absolute inset-0 overflow-hidden rounded-lg bg-cream"
            style={
              { "--d": depth, "--n": photos.length, zIndex: photos.length - depth } as React.CSSProperties
            }
          >
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="(min-width: 64rem) 24rem, 78vw"
              className="object-cover"
              priority={i === 0}
            />
          </button>
        );
      })}
    </div>
  );
}
