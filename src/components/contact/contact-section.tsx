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
        <div className="mt-8 w-full rounded-xl bg-cream-deep p-6 sm:p-10" data-reveal>
          <EnquiryForm tone="cream" />
        </div>
      </div>
    </section>
  );
}
