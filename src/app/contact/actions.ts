"use server";

import { headers } from "next/headers";
import { deliverEnquiry } from "@/lib/enquiry-delivery";
import {
  isEnquiryTopic,
  isEnquiryType,
  looksLikeDocument,
  MAX_FILE_BYTES,
  type EnquiryState,
} from "@/lib/enquiry";

/*
 * Enquiry form handler. Spam and bot protection, in layers:
 * 1. A hidden honeypot field that people never see or fill in.
 * 2. A minimum time on the page (bots submit instantly). Set by the browser when the form loads.
 * 3. Cloudflare Turnstile, a privacy-friendly check, when TURNSTILE_SECRET_KEY is set.
 * 4. A per-visitor limit of 5 enquiries in 10 minutes (per server instance).
 * 5. Strict server-side checks on every field, and on the attachment's real file type.
 * Bots caught by 1 or 2 get a normal "thank you", so they learn nothing.
 */

const recent = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear(); // keep memory bounded
  return hits.length > LIMIT;
}

async function turnstileOk(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  try {
    const body = new URLSearchParams({ secret, response: token, remoteip: ip });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

const text = (form: FormData, key: string, max: number) =>
  String(form.get(key) ?? "")
    .trim()
    .slice(0, max);

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const values = {
    name: text(form, "name", 120),
    email: text(form, "email", 200),
    phone: text(form, "phone", 40),
    enquiry: text(form, "enquiry", 40),
    about: text(form, "about", 40),
    message: text(form, "message", 4000),
  };
  const thanks: EnquiryState = {
    status: "success",
    message: "Thank you. Your message has been sent and the team will be in touch.",
  };

  // 1 and 2: honeypot and timing
  if (text(form, "website", 200)) return thanks;
  const started = Number(form.get("started"));
  if (started && Date.now() - started < 3000) return thanks;

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";

  if (rateLimited(ip)) {
    return {
      status: "error",
      message: "Too many messages from this connection. Please try again in a few minutes.",
      values,
    };
  }

  const errors: EnquiryState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
    errors.email = "Please enter a valid email address.";
  if (values.phone && !/^[+()\d\s-]{6,}$/.test(values.phone)) errors.phone = "Please check the phone number.";
  if (!isEnquiryType(values.enquiry)) errors.enquiry = "Please choose what your message is about.";
  if (!isEnquiryTopic(values.about)) errors.about = "Please choose a brand or project.";
  if (values.message.length < 10) errors.message = "Please write a short message (10 characters or more).";
  if (form.get("consent") !== "yes") errors.consent = "Please agree so we can reply to you.";

  let file: { name: string; type: string; bytes: Uint8Array } | undefined;
  const upload = form.get("file");
  // Attachments are for careers only (the field is hidden otherwise); anything else is ignored
  if (values.enquiry === "careers" && upload instanceof File && upload.size > 0) {
    if (upload.size > MAX_FILE_BYTES) {
      errors.file = "The file is larger than 5 MB.";
    } else {
      const bytes = new Uint8Array(await upload.arrayBuffer());
      if (!looksLikeDocument(bytes, upload.name)) {
        errors.file = "Please attach a PDF or Word document.";
      } else {
        file = { name: upload.name.replace(/[^\w.\- ]/g, "_").slice(0, 120), type: upload.type, bytes };
      }
    }
  }

  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  // 3: Turnstile (only when configured)
  if (!(await turnstileOk(text(form, "cf-turnstile-response", 4000), ip))) {
    return {
      status: "error",
      message: "We could not confirm you are not a robot. Please try again.",
      values,
    };
  }

  const result = await deliverEnquiry({ ...values, file });
  if (result === "sent") return thanks;
  return {
    status: "error",
    message:
      result === "not-configured"
        ? "The form is not connected yet. Please try again later."
        : "Your message could not be sent. Please try again in a moment.",
    values,
  };
}
