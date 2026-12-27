import { Breadcrumb, SectionHeading } from "@/components/ui/section-heading";
import { philosophy } from "@/content/home";
import { Venn } from "./venn";

/*
 * Brochure p4, Our philosophy, over two screens (Salwa, 27 Dec 2026): first the big title beside
 * the ethos and approach, then the Venn beside its four parts, each opening to its explanation.
 */
export function Philosophy() {
  const columns = [philosophy.ethos, philosophy.approach];
  return (
    <>
      <section id="philosophy" aria-labelledby="philosophy-title" className="bg-cream-deep page-x section-y">
        <div className="page-width split">
          <SectionHeading kicker={philosophy.kicker} id="philosophy-title">
            {philosophy.title}
          </SectionHeading>
          <div className="flex flex-col divide-y divide-sage">
            {columns.map((column, i) => (
              <div
                key={column.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 160}ms` } as React.CSSProperties}
                className="flex flex-col gap-3 py-6 first:pt-0 last:pb-0"
              >
                <Breadcrumb className="mb-1">{column.title}</Breadcrumb>
                {column.body.map((p) => (
                  <p key={p} className="text-[0.9375rem] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section aria-labelledby="venn-title" className="bg-cream-deep page-x section-y">
        <div className="page-width">
          <h2 id="venn-title" className="sr-only">
            {philosophy.title}: {philosophy.venn.map((v) => v.title).join(", ")}
          </h2>
          <Venn items={philosophy.venn} />
        </div>
      </section>
    </>
  );
}
