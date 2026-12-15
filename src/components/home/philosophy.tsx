import { SectionHeading } from "@/components/ui/section-heading";
import { philosophy } from "@/content/home";
import { Venn } from "./venn";

/* Brochure p4, Our philosophy: ethos and approach as two small cards, then the Venn diagram. */
export function Philosophy() {
  const columns = [philosophy.ethos, philosophy.approach];
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="bg-cream section-y page-x">
      <div className="page-width">
        <SectionHeading kicker={philosophy.kicker} id="philosophy-title">
          {philosophy.title}
        </SectionHeading>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {columns.map((column, i) => (
            <div
              key={column.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 120}ms` } as React.CSSProperties}
              className="flex flex-col gap-2 rounded-lg bg-cream-deep p-6"
            >
              <h3 className="text-h3 font-bold text-green">{column.title}</h3>
              {column.body.map((p) => (
                <p key={p} className="text-sm">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <Venn items={philosophy.venn} className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}
