import { cn } from "@/lib/cn";

/*
 * Section header from the mockup: an optional small kicker (the business area), the title in the
 * headline colour, and a short Sunny bar under it. No full-width rules (Salwa, 13 Dec 2026).
 */
export function SectionHeading({
  as: Heading = "h2",
  id,
  kicker,
  tone = "cream",
  align = "start",
  children,
  className,
}: {
  as?: "h1" | "h2";
  id?: string;
  kicker?: string;
  tone?: "cream" | "green";
  align?: "start" | "center";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("flex flex-col", align === "center" && "items-center text-center", className)}
      data-reveal
    >
      {kicker ? (
        <p
          className={cn(
            "mb-2 text-xs font-bold tracking-[0.06em]",
            tone === "green" ? "text-cream" : "text-charcoal",
          )}
        >
          {kicker}
        </p>
      ) : null}
      <Heading id={id} className="text-h2 font-bold text-headline">
        {children}
      </Heading>
      <span aria-hidden="true" className="mt-4 h-0.5 w-12 bg-sunny" />
    </div>
  );
}
