import { ContactSection } from "@/components/contact/contact-section";
import { contact } from "@/content/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: contact.description,
  path: "/contact",
});

export default function ContactPage() {
  return <ContactSection as="h1" />;
}
