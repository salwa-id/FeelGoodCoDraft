import { PageIntro } from "@/components/layout/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Offline", path: "/offline", noIndex: true });

/* Served by the service worker when a page has not been visited before and the network is down. */
export default function OfflinePage() {
  return (
    <section className="section-y page-x">
      <div className="page-width flex flex-col items-center gap-8">
        <PageIntro title="No connection">
          <p>This page has not been saved on your device yet. It will open once you are back online.</p>
        </PageIntro>
        <div>
          <ButtonLink href="/">Go to the home page</ButtonLink>
        </div>
      </div>
    </section>
  );
}
