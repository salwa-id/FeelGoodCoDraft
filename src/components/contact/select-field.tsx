"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

type Option = { value: string; label: string };

/*
 * A dropdown styled like the rest of the site (Salwa, 14 Dec 2026).
 * The native <select> stays in the form as the single source of truth: it is what the form
 * posts, what link pre-selection sets and what the attachment rule in CSS reads. Without
 * JavaScript it is the control people use. Once JavaScript runs, a button and a listbox take
 * its place, and every choice is written back to the select with a change event.
 * Keyboard: Enter, Space or the arrow keys open the list; arrows, Home and End move; Enter or
 * Space chooses; Escape closes; typing a letter jumps to the next option that starts with it.
 */
export function SelectField({
  name,
  options,
  defaultValue,
  placeholder = "Choose one",
  invalid,
  describedBy,
  fieldClassName,
}: {
  name: string;
  options: ReadonlyArray<Option>;
  defaultValue?: string;
  placeholder?: string;
  invalid: boolean;
  describedBy?: string;
  fieldClassName: string;
}) {
  const enhanced = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const listId = useId();
  const selectRef = useRef<HTMLSelectElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [value, setValue] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);

  // Follow the select when something else changes it (link pre-selection, form reset)
  useEffect(() => {
    const select = selectRef.current;
    if (!select) return;
    const sync = () => setValue(select.value);
    select.addEventListener("change", sync);
    const form = select.form;
    const onReset = () => requestAnimationFrame(sync);
    form?.addEventListener("reset", onReset);
    sync();
    return () => {
      select.removeEventListener("change", sync);
      form?.removeEventListener("reset", onReset);
    };
  }, []);

  const choose = useCallback((next: string) => {
    const select = selectRef.current;
    if (select && select.value !== next) {
      select.value = next;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    setValue(next);
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  const openList = () => {
    const index = options.findIndex((o) => o.value === value);
    setHighlight(index < 0 ? 0 : index);
    setOpen(true);
  };

  // Close on a click outside, and keep the highlighted option in view
  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!listRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.children[highlight]?.scrollIntoView({ block: "nearest" });
  }, [open, highlight]);

  const typeAhead = (key: string) => {
    const k = key.toLowerCase();
    const n = options.length;
    for (let step = 1; step <= n; step++) {
      const i = (highlight + step) % n;
      if (options[i].label.toLowerCase().startsWith(k)) return i;
    }
    return -1;
  };

  const onListKey = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    if (e.key === "ArrowDown") setHighlight((h) => Math.min(h + 1, last));
    else if (e.key === "ArrowUp") setHighlight((h) => Math.max(h - 1, 0));
    else if (e.key === "Home") setHighlight(0);
    else if (e.key === "End") setHighlight(last);
    else if (e.key === "Enter" || e.key === " ") choose(options[highlight].value);
    else if (e.key === "Escape") {
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
      return;
    } else if (e.key.length === 1) {
      const i = typeAhead(e.key);
      if (i >= 0) setHighlight(i);
      return;
    } else return;
    e.preventDefault();
  };

  const current = options.find((o) => o.value === value);

  return (
    <div className="relative">
      <select
        ref={selectRef}
        id={enhanced ? `${name}-native` : name}
        name={name}
        required
        defaultValue={defaultValue ?? ""}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        aria-hidden={enhanced || undefined}
        tabIndex={enhanced ? -1 : undefined}
        className={cn(fieldClassName, "appearance-none pr-11", enhanced && "sr-only")}
      >
        {defaultValue === undefined ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {enhanced ? (
        <>
          <button
            ref={buttonRef}
            id={name}
            type="button"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            data-invalid={invalid || undefined}
            aria-describedby={describedBy}
            onClick={() => (open ? setOpen(false) : openList())}
            onKeyDown={(e) => {
              if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
                e.preventDefault();
                openList();
              }
            }}
            className={cn(
              fieldClassName,
              "flex cursor-pointer items-center justify-between gap-3 pr-4 text-left data-invalid:border-terracotta data-invalid:focus-visible:outline-terracotta",
            )}
          >
            <span className={cn("truncate", !current && "text-charcoal/85")}>
              {current?.label ?? placeholder}
            </span>
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className={cn(
                "flex-none text-charcoal transition-transform duration-200 ease-[var(--ease-out)]",
                open && "rotate-180",
              )}
            >
              <path d="M3 6l5 5 5-5" />
            </svg>
          </button>
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${name}-label`}
            aria-activedescendant={open ? `${listId}-${highlight}` : undefined}
            onKeyDown={onListKey}
            data-open={open ? "" : undefined}
            className="select-list absolute inset-x-0 top-[calc(100%+0.375rem)] z-30 max-h-64 overflow-y-auto rounded-md bg-cream p-1.5 ring-1 ring-charcoal/15 outline-none"
          >
            {options.map((option, i) => {
              const selected = option.value === value;
              return (
                <li
                  key={option.value}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={selected}
                  onPointerMove={() => setHighlight(i)}
                  onClick={() => choose(option.value)}
                  className={cn(
                    "flex max-w-none cursor-pointer items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors duration-150 ease-[var(--ease-out)]",
                    i === highlight && "bg-cream-deep",
                    selected ? "font-bold text-charcoal" : "text-charcoal",
                  )}
                >
                  {option.label}
                  {selected ? (
                    <svg
                      aria-hidden="true"
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="flex-none"
                    >
                      <path d="M3 8.5l3 3 7-7" />
                    </svg>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-charcoal"
        >
          <path d="M3 6l5 5 5-5" />
        </svg>
      )}
    </div>
  );
}
