import { PageIntro } from "@/components/layout/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { mainNav } from "@/content/site";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section-y page-x">
      <div className="page-width flex flex-col items-center gap-8">
        <PageIntro title="This page isn’t here">
          <p>The link may be old, or the address may have a typo.</p>
        </PageIntro>
        <div className="flex flex-wrap justify-center gap-3">
          {mainNav
            .filter((item) => !item.children)
            .map((item, i) => (
              <ButtonLink key={item.href} href={item.href} variant={i === 0 ? "primary" : "secondary"}>
                {item.label === "Home" ? "Go to the home page" : `Go to ${item.label}`}
              </ButtonLink>
            ))}
        </div>
      </div>
    </section>
  );
}
