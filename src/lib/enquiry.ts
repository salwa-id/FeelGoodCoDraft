import { enquiryTopics, enquiryTypes } from "@/content/contact";

export type EnquiryField = "name" | "email" | "phone" | "enquiry" | "about" | "message" | "file" | "consent";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<EnquiryField, string>>;
  values?: Partial<Record<Exclude<EnquiryField, "file" | "consent">, string>>;
};

export const MAX_FILE_BYTES = 5 * 1024 * 1024;

export const isEnquiryType = (v: string) => enquiryTypes.some((t) => t.value === v);
export const isEnquiryTopic = (v: string) => enquiryTopics.some((t) => t.value === v);

/* PDF, Word 97–2003 and Word (.docx is a zip). Checked by the first bytes, not the name. */
export function looksLikeDocument(bytes: Uint8Array, name: string) {
  const ext = name.toLowerCase().split(".").pop();
  const startsWith = (sig: number[]) => sig.every((b, i) => bytes[i] === b);
  if (ext === "pdf") return startsWith([0x25, 0x50, 0x44, 0x46]);
  if (ext === "doc") return startsWith([0xd0, 0xcf, 0x11, 0xe0]);
  if (ext === "docx") return startsWith([0x50, 0x4b, 0x03, 0x04]);
  return false;
}
