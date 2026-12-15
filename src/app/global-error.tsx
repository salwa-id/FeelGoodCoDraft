"use client";

import { lato } from "./fonts";
import "./globals.css";

/*
 * Last-resort page when the root layout itself fails. It renders its own document,
 * so it repeats the font and styles and keeps to plain elements.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="flex min-h-svh flex-col items-center justify-center gap-8 py-16 page-x text-center">
        <title>Something went wrong | The Feelgood Co.</title>
        <h1 className="text-h1 font-black text-headline">Something went wrong</h1>
        <p>The site didn’t load properly. Please try again in a moment.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-12 items-center rounded-md bg-charcoal px-5 text-sm font-bold text-cream active:scale-[0.97]"
          >
            Try again
          </button>
          {/* Plain anchor on purpose: a full reload is the safest recovery when the root layout failed */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="inline-flex min-h-12 items-center rounded-md bg-cream-deep px-5 text-sm font-bold"
          >
            Go to the home page
          </a>
        </div>
      </body>
    </html>
  );
}
