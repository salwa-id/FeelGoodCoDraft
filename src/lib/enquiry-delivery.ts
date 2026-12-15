/*
 * Where enquiries go. Hosting and an email service are not chosen yet (Salwa, 10 Dec 2026), so
 * this is the one place to connect one. Today it supports Resend (resend.com), switched on by
 * environment variables only:
 *   RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL (a verified sender address)
 * Without them: development logs the enquiry to the terminal; production reports the form as
 * not connected, so nothing is silently lost.
 */
export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  enquiry: string;
  about: string;
  message: string;
  file?: { name: string; type: string; bytes: Uint8Array };
};

export async function deliverEnquiry(enquiry: Enquiry): Promise<"sent" | "not-configured" | "failed"> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  const text = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "-"}`,
    `About: ${enquiry.enquiry} / ${enquiry.about}`,
    "",
    enquiry.message,
  ].join("\n");

  if (!key || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[enquiry] (not sent: no email service configured)\n${text}`);
      return "sent";
    }
    return "not-configured";
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: enquiry.email,
        subject: `Website enquiry: ${enquiry.enquiry} (${enquiry.about})`,
        text,
        attachments: enquiry.file
          ? [{ filename: enquiry.file.name, content: Buffer.from(enquiry.file.bytes).toString("base64") }]
          : undefined,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
