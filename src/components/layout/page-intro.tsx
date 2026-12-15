import type { ReactNode } from "react";

/**
 * Big header, small text, for the short system pages (not found, error, offline).
 * Centred on the screen so nothing hangs on the left with empty space beside it (Salwa, 13 Dec 2026).
 */
export function PageIntro({
  as: Heading = "h1",
  title,
  children,
}: {
  as?: "h1" | "h2";
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <Heading
        className={Heading === "h1" ? "text-h1 font-black text-headline" : "text-h2 font-bold text-headline"}
      >
        {title}
      </Heading>
      <span aria-hidden="true" className="h-0.5 w-12 bg-sunny" />
      {children ? (
        <div className="flex max-w-[60ch] flex-col items-center gap-4 text-base">{children}</div>
      ) : null}
    </div>
  );
}
