import { SectionHeading } from "@/components/ui/section-heading";
import { feelgoodPhilosophy, vision } from "@/content/home";

/*
 * Sourcebook 09 and 10, closing the home page. Two separate sections laid out like Salwa's
 * reference (13 Dec 2026): a single reading column, centred on the page; in the philosophy, each term beside its line.
 */
export function Vision() {
  return (
    <section aria-labelledby="vision-title" className="bg-cream section-y page-x">
      <div className="page-width">
        <div className="mx-auto flex max-w-3xl flex-col gap-8">
          <SectionHeading id="vision-title">{vision.title}</SectionHeading>
          <div className="flex flex-col gap-5 text-[0.9375rem] leading-relaxed md:text-base" data-reveal>
            {vision.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeelgoodPhilosophy() {
  return (
    <section aria-labelledby="feelgood-title" className="bg-cream-deep section-y page-x">
      <div className="page-width">
        <div className="mx-auto flex max-w-3xl flex-col gap-8">
          <SectionHeading id="feelgood-title">{feelgoodPhilosophy.title}</SectionHeading>
          <div className="flex flex-col gap-6 text-[0.9375rem] leading-relaxed md:text-base" data-reveal>
            <p>{feelgoodPhilosophy.intro}</p>
            <dl className="flex flex-col gap-4">
              {feelgoodPhilosophy.points.map((point) => (
                <div
                  key={point.term}
                  className="grid grid-cols-[minmax(0,1fr)] gap-1 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="font-bold text-sunny">{point.term}</dt>
                  <dd className="max-w-none text-sm leading-relaxed sm:text-[0.9375rem]">{point.body}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-4">
              {feelgoodPhilosophy.outro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
