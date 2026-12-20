import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/content/contact";
import { EnquiryForm } from "./enquiry-form";

/* The heading on green, then the enquiry form in a centred cream card (Salwa, 13 Dec 2026). Used on Home and /contact. */
export function ContactSection({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-green section-y page-x">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
        {/* Heading and lead sit above the card, on the green (Salwa, 13 Dec 2026) */}
        <SectionHeading as={as} kicker={contact.kicker} id="contact-title" tone="green" align="center">
          {contact.title}
        </SectionHeading>
        <p className="mt-4 text-center text-sm text-cream">{contact.lead}</p>
        {/* Brochure 2026 (15 Dec edition): business enquiries, partnerships and media by email too */}
        {site.contactEmail ? (
          <p className="mt-1 text-center text-sm text-cream">
            Or email{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="font-bold underline decoration-sunny decoration-2 underline-offset-4 hover:decoration-cream"
            >
              {site.contactEmail}
            </a>
          </p>
        ) : null}
        <div className="mt-8 w-full rounded-xl bg-cream-deep p-6 sm:p-10" data-reveal>
          <EnquiryForm tone="cream" />
        </div>
      </div>
    </section>
  );
}
