"use client";

import Link from "next/link";
import Script from "next/script";
import { useActionState, useEffect, useRef } from "react";
import { submitEnquiry } from "@/app/contact/actions";
import { contact, enquiryTopics, enquiryTypes } from "@/content/contact";
import type { EnquiryField, EnquiryState } from "@/lib/enquiry";
import { cn } from "@/lib/cn";
import { SelectField } from "./select-field";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/* One ring on focus (Salwa, 14 Dec 2026): the border turns Sunny and a 1px outline sits flush on
   it, so it reads as a single 2px line rather than a border plus an offset outline. */
const field =
  "w-full rounded-md border border-charcoal/20 bg-cream px-4 py-2.5 text-charcoal transition-[border-color] duration-150 ease-[var(--ease-out)] " +
  "focus-visible:border-sunny focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-sunny " +
  "aria-invalid:border-terracotta aria-invalid:focus-visible:outline-terracotta";

/*
 * Enquiry form (partnerships, collaborations, careers, a location for a project).
 * - Works without JavaScript: the Server Action handles a normal form post.
 * - Links can pre-select the choices: /contact?enquiry=location&about=umbrella
 * - Errors are tied to their fields (aria-describedby) and the summary is announced.
 * - Spam protection is described in app/contact/actions.ts.
 */
export function EnquiryForm({ tone = "green" }: { tone?: "green" | "cream" }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Time the visit starts (bots submit at once), and pre-select choices passed in the link
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
    const form = formRef.current;
    if (!form || state.values) return;
    const params = new URLSearchParams(window.location.search);
    for (const key of ["enquiry", "about"] as const) {
      const value = params.get(key);
      const select = form.elements.namedItem(key) as HTMLSelectElement | null;
      if (value && select && [...select.options].some((o) => o.value === value)) {
        select.value = value;
        select.dispatchEvent(new Event("change", { bubbles: true })); // the styled dropdown follows
      }
    }
  }, [state.values]);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const error = (name: EnquiryField) => state.errors?.[name];
  const described = (name: EnquiryField) => (error(name) ? `${name}-error` : undefined);
  const v = state.status === "error" ? state.values : undefined;
  const onGreen = tone === "green";

  return (
    <form ref={formRef} action={action} className="enquiry-form flex flex-col gap-5">
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className={cn(
          "rounded-md text-sm font-bold outline-none",
          state.status === "idle" && "sr-only",
          state.status === "success" && "rounded-md bg-cream px-4 py-3 text-charcoal",
          state.status === "error" &&
            "rounded-md bg-cream px-4 py-3 text-charcoal ring-1 ring-terracotta ring-inset",
        )}
      >
        {state.message}
      </div>

      {/* Honeypot: hidden from people and assistive technology; bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={startedRef} type="hidden" name="started" defaultValue="" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" error={error("name")}>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            defaultValue={v?.name}
            aria-invalid={!!error("name")}
            aria-describedby={described("name")}
            className={field}
          />
        </Field>
        <Field label="Email" name="email" error={error("email")}>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={200}
            defaultValue={v?.email}
            aria-invalid={!!error("email")}
            aria-describedby={described("email")}
            className={field}
          />
        </Field>
        <Field label="Phone" optional name="phone" error={error("phone")}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={40}
            defaultValue={v?.phone}
            aria-invalid={!!error("phone")}
            aria-describedby={described("phone")}
            className={field}
          />
        </Field>
        <Field label="What is it about?" name="enquiry" error={error("enquiry")}>
          <SelectField
            name="enquiry"
            options={enquiryTypes}
            defaultValue={v?.enquiry}
            invalid={!!error("enquiry")}
            describedBy={described("enquiry")}
            fieldClassName={field}
          />
        </Field>
        <Field label="Which brand or project?" name="about" error={error("about")}>
          <SelectField
            name="about"
            options={enquiryTopics}
            defaultValue={v?.about ?? "group"}
            invalid={!!error("about")}
            describedBy={described("about")}
            fieldClassName={field}
          />
        </Field>
        <Field
          label="Attach your CV"
          optional
          name="file"
          hint={`PDF or Word, up to ${contact.maxFileMb} MB.`}
          error={error("file")}
          className="careers-only"
        >
          <input
            id="file"
            name="file"
            type="file"
            accept={contact.fileTypes}
            aria-invalid={!!error("file")}
            aria-describedby={cn("file-hint", described("file")) || undefined}
            className={cn(
              field,
              "cursor-pointer py-2.5 text-sm file:mr-4 file:min-h-9 file:cursor-pointer file:rounded-sm file:border-0 file:bg-butter file:px-3 file:text-sm file:font-bold file:text-charcoal",
            )}
          />
        </Field>
      </div>

      <Field label="Message" name="message" error={error("message")}>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          minLength={10}
          maxLength={4000}
          defaultValue={v?.message}
          aria-invalid={!!error("message")}
          aria-describedby={described("message")}
          className={cn(field, "resize-y")}
        />
      </Field>

      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            required
            aria-invalid={!!error("consent")}
            aria-describedby={described("consent")}
            className="mt-0.5 size-5 flex-none cursor-pointer accent-sunny"
          />
          <span>
            I agree that The Feelgood Company may use these details to reply to me, as described in the{" "}
            <Link
              href="/privacy"
              className={cn(
                "font-bold underline underline-offset-4",
                onGreen ? "decoration-sunny" : "decoration-sage",
              )}
            >
              privacy policy
            </Link>
            .
          </span>
        </label>
        <FieldError name="consent" error={error("consent")} />
      </div>

      {TURNSTILE_SITE_KEY ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" />
        </>
      ) : null}

      <div className="flex justify-center">
        <button
          type="submit"
          disabled={pending}
          aria-disabled={pending}
          className={cn(
            "inline-flex min-h-12 items-center justify-center gap-3 rounded-md px-6 text-sm font-bold transition-[transform,background-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] disabled:cursor-wait",
            onGreen ? "bg-butter text-charcoal hover:bg-sunny" : "bg-green text-cream hover:bg-green/90",
          )}
        >
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  optional,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  name: EnquiryField;
  optional?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label id={`${name}-label`} htmlFor={name} className="text-sm font-bold">
        {label}
        {optional ? <span className="font-normal"> (optional)</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={`${name}-hint`} className="text-xs">
          {hint}
        </p>
      ) : null}
      <FieldError name={name} error={error} />
    </div>
  );
}

function FieldError({ name, error }: { name: EnquiryField; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${name}-error`} className="text-xs font-bold text-charcoal">
      <span
        aria-hidden="true"
        className="mr-1.5 inline-block size-1.5 rounded-full bg-terracotta align-middle"
      />
      {error}
    </p>
  );
}
