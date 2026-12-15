import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "text";

/*
 * Primary is Charcoal with Cream text (6.7:1). Sunny is not used behind small text
 * because Charcoal on Sunny is 3.75:1, below AA for body-size labels.
 * Press feedback on :active (instant on touch). Tailwind v4's hover: only applies
 * on devices that can hover, so taps never leave a stuck hover state.
 */
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 text-sm font-bold " +
  "transition-[transform,background-color,color,text-decoration-color] duration-150 ease-[var(--ease-out)] " +
  "active:scale-[0.97] aria-disabled:cursor-not-allowed aria-disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-charcoal text-cream hover:bg-charcoal/90",
  secondary: "bg-cream-deep text-charcoal hover:bg-butter",
  text: "min-h-11 px-0 text-charcoal underline decoration-sage decoration-2 underline-offset-4 hover:decoration-charcoal",
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}
