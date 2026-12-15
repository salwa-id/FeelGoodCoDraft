/** Join class names, skipping falsy values. Small on purpose: no runtime merge library. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
