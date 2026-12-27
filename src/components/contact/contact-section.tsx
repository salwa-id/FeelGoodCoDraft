import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { EnquiryForm } from "./enquiry-form";

/*
 * Brochure p23, Contact, in two columns (client meeting, 22 Dec 2026): the big title, the
 * brochure's line and the email address on the left; the enquiry form on the right, straight on
 * the cream-deep background with no card around it. Used on Home and /contact.
 */
export function ContactSection({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-cream-deep page-x section-y">
      <div className="page-width split">
        <div className="flex flex-col gap-6">
          <SectionHeading as={as} id="contact-title">
            {contact.title}
          </SectionHeading>
          <div className="flex flex-col gap-2" data-reveal>
            <p className="max-w-[46ch] text-[0.9375rem] leading-relaxed">{contact.lead}</p>
            {site.contactEmail ? (
              <p>
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="inline-flex min-h-11 items-center text-h3 font-black [overflow-wrap:anywhere] text-charcoal underline decoration-sunny decoration-2 underline-offset-6 hover:decoration-charcoal"
                >
                  {site.contactEmail}
                </a>
              </p>
            ) : null}
          </div>
        </div>
        <div data-reveal style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
          <EnquiryForm tone="cream" />
        </div>
      </div>
    </section>
  );
}
