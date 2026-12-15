"use client";

import { useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import { buttonClasses, type ButtonVariant } from "./button-styles";

type ButtonProps = Omit<ComponentProps<"button">, "onClick"> & {
  variant?: ButtonVariant;
  /** Async handlers are guarded: further taps are ignored until the first one settles. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void | Promise<unknown>;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  className,
  onClick,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  const busy = useRef(false);
  const [pending, setPending] = useState(false);

  async function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (busy.current) return; // double-tap guard, set synchronously before React re-renders
    const result = onClick?.(event);
    if (!(result instanceof Promise)) return;
    busy.current = true;
    setPending(true);
    try {
      await result;
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return (
    <button
      type={type}
      className={buttonClasses(variant, className)}
      onClick={handleClick}
      aria-disabled={pending || undefined}
      aria-busy={pending || undefined}
      {...rest}
    >
      {children}
    </button>
  );
}
