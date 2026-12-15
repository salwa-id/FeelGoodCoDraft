/**
 * Analytics consent, kept in localStorage. Nothing is tracked until the visitor accepts.
 * Bahrain's Personal Data Protection Law (Law No. 30 of 2018) is the reason for opt-in.
 */
export type Consent = "granted" | "denied" | "unset";

const KEY = "fgc-analytics-consent";
const EVENT = "fgc-consent-change";
const OPEN_EVENT = "fgc-consent-open";

export function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch {
    return "unset"; // storage blocked (private mode, strict settings): ask again, track nothing
  }
}

export function writeConsent(value: Exclude<Consent, "unset">) {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {
    /* ignore: the choice still applies for this page view */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
}

export function subscribeConsent(callback: () => void) {
  const onStorage = (e: StorageEvent) => e.key === KEY && callback();
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", onStorage); // keeps several open tabs in sync
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function requestConsentPanel() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function subscribeConsentPanel(callback: () => void) {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}
