import localFont from "next/font/local";

/*
 * Lato, self-hosted (no request to Google Fonts: faster on poor connections, no third-party
 * tracking before consent). Latin subset only. Weights follow Brand Guidelines §4:
 * Black for major headlines, Bold for headings, Regular for body, Light for oversized statements.
 * Black italic is for the one word "feel" in the hero's philosophy line (client design, 29 Dec
 * 2026). Regular italic (src/app/fonts/lato-latin-400-italic.woff2) is left out until used.
 */
export const lato = localFont({
  variable: "--font-lato",
  display: "swap",
  adjustFontFallback: "Arial",
  src: [
    { path: "./fonts/lato-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/lato-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/lato-latin-900-normal.woff2", weight: "900", style: "normal" },
    { path: "./fonts/lato-latin-900-italic.woff2", weight: "900", style: "italic" },
  ],
});
