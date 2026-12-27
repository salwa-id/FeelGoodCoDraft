import { cn } from "@/lib/cn";

/*
 * Section title since the client meeting of 22 Dec 2026: a small uppercase breadcrumb (the
 * business area, as in the brochure), then a very big, heavy title. Sunny on the cream-deep
 * sections, Warm Cream on green: never Sunny with green. No line between the title and the
 * content. In two-column sections it sits in the left column (see the `split` utility).
 */
export function SectionHeading({
  as: Heading = "h2",
  id,
  kicker,
  tone = "cream",
  align = "start",
  children,
  className,
  long = false,
}: {
  long?: boolean;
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
      className={cn("flex min-w-0 flex-col", align === "center" && "items-center text-center", className)}
      data-reveal="title"
    >
      {kicker ? <Breadcrumb tone={tone}>{kicker}</Breadcrumb> : null}
      <Heading
        id={id}
        className={cn(
          long ? "text-title-long" : "text-title",
          "font-black",
          tone === "green" ? "text-cream" : "text-headline",
        )}
      >
        {children}
      </Heading>
    </div>
  );
}

/* The brochure's uppercase section label, also used on its own above smaller headings */
export function Breadcrumb({
  tone = "cream",
  className,
  children,
}: {
  tone?: "cream" | "green";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p
      className={cn(
        "mb-4 max-w-none text-xs font-bold tracking-[0.12em] uppercase",
        tone === "green" ? "text-cream" : "text-charcoal",
        className,
      )}
    >
      {children}
    </p>
  );
}
