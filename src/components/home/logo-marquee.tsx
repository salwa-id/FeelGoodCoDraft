import { whoWeAre } from "@/content/home";

/*
 * Publications that have recognised the brands, sliding slowly to the left in an endless loop.
 * Each row is at least a screen wide with the logos spread across it, so every logo shows once
 * per loop (Salwa, 13 Dec 2026). Two rows move by exactly one row's width, so there is no seam. The
 * copy is hidden from screen readers. Hover stops it (on devices with a mouse); reduced motion
 * shows a still row.
 */
export function LogoMarquee() {
  const { recognition } = whoWeAre;
  const row = (copy: number) => (
    <ul
      key={copy}
      className="marquee-row flex min-w-[100vw] flex-none items-center justify-around gap-20 px-10 md:gap-32 md:px-16"
      aria-hidden={copy > 0 ? true : undefined}
    >
      {recognition.logos.map((logo) => (
        <li key={logo.name} className="flex-none">
          <span
            role={copy > 0 ? undefined : "img"}
            aria-label={copy > 0 ? undefined : logo.name}
            className="block bg-cream"
            style={{
              width: `${(logo.width / logo.height) * 2.5}rem`,
              height: "2.5rem",
              maskImage: `url(${logo.src})`,
              WebkitMaskImage: `url(${logo.src})`,
              maskSize: "contain",
              WebkitMaskSize: "contain",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "center",
              WebkitMaskPosition: "center",
            }}
          />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label={recognition.title} className="marquee flex items-center overflow-hidden bg-green">
      <div className="marquee-track flex w-max">{[0, 1].map(row)}</div>
    </section>
  );
}
