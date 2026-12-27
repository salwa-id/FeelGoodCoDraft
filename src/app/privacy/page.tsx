import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: `How ${site.name} handles information collected through this website.`,
  path: "/privacy",
});

/*
 * DRAFT for client review. Confirm the contact address, the analytics retention period set in
 * Google Analytics, how long enquiries and CVs are kept (12 and 6 months are proposals), and
 * whether a legal reviewer needs to approve this text before launch. When an email service is
 * chosen for the enquiry form, check its data location and name it here if the client wants.
 */
const updated = "14 December 2026";

const sections: Array<{ title: string; body: string[] }> = [
  {
    title: "Who we are",
    body: [
      `This website is run by ${site.name}, a hospitality and management consulting group based in Bahrain. We follow Bahrain’s Personal Data Protection Law (Law No. 30 of 2018).`,
    ],
  },
  {
    title: "What we collect",
    body: [
      "The site has no accounts. We only ask for personal details when you send us an enquiry.",
      "If you allow analytics, Google Analytics records how the site is used: pages viewed, time on page, device type, browser and approximate location by country or city. We use this only to improve the site. We do not use it for advertising and we do not sell it.",
      "If you decline, no analytics cookies are set and Google Analytics does not load.",
    ],
  },
  {
    title: "Enquiries",
    body: [
      "When you send the enquiry form, we receive your name, email address, phone number if you give one, what your enquiry is about, the brand or project it concerns and your message.",
      "If you apply for a role, you can attach a CV. We use it only to consider you for work with the group and its brands.",
      "We use these details only to reply to you and follow up on your enquiry. We do not add you to a mailing list, and we do not sell or share your details with anyone outside the group.",
      "Your enquiry is delivered to our team by email through a service provider that handles it on our behalf. To stop spam, the site briefly notes the network address a message came from; this is not stored.",
    ],
  },
  {
    title: "Cookies and local storage",
    body: [
      "We save your analytics choice in your browser so we don’t ask again on every page. Google Analytics sets its own cookies only after you allow it.",
      "The site may also save pages on your device so they open on a weak connection. This holds no personal information.",
    ],
  },
  {
    title: "Changing your mind",
    body: [
      "You can change your choice at any time with “Cookie settings” at the bottom of every page, or by clearing this site’s data in your browser.",
    ],
  },
  {
    title: "How long data is kept",
    body: [
      "Enquiries are kept for up to 12 months after our last reply, then deleted.",
      "CVs are kept for up to 6 months so we can consider you for other roles, then deleted. Ask us at any time and we will delete yours sooner.",
      "Analytics data is kept for 14 months and then deleted automatically by Google Analytics.",
    ],
  },
  {
    title: "Contact",
    body: [
      site.contactEmail
        ? `For any question about this policy or your data, or to see, correct or delete what we hold about you, email ${site.contactEmail}.`
        : "For any question about this policy or your data, or to see, correct or delete what we hold about you, send us a message through the enquiry form on this site.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article className="page-x section-y">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12">
        <header className="flex flex-col gap-4">
          <h1 className="text-title font-black text-headline">Privacy policy</h1>
          <p className="text-sm">Last updated {updated}</p>
        </header>
        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <section
              key={section.title}
              className="flex flex-col gap-3 md:grid md:grid-cols-[minmax(0,18rem)_1fr] md:items-baseline md:gap-12"
            >
              <h2 className="text-h3 font-black text-charcoal">{section.title}</h2>
              <div className="flex flex-col gap-3 text-sm">
                {section.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
