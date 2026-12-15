import { cn } from "@/lib/cn";

/**
 * The Feelgood Co. wordmark, drawn as a CSS mask so it takes the colour of `currentColor`.
 * Approved pairings (Brand Guidelines §6): Sunny or Charcoal on Warm Cream,
 * Warm Cream on Charcoal, Warm Cream on Sage. Never add effects around it.
 *
 * /brand/logo-mask.svg is traced from the approved logo artwork (design/The-Feelgood-Co_Logo.png).
 * If the designer supplies a vector master (SVG, AI, PDF), swap it in with the same viewBox ratio.
 */
export function Logo({ className, label = "The Feelgood Co." }: { className?: string; label?: string }) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn("block aspect-[2274/1173] bg-current", className)}
      style={{
        maskImage: "url(/brand/logo-mask.svg)",
        WebkitMaskImage: "url(/brand/logo-mask.svg)",
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  );
}
