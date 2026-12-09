import { Reveal } from "./Motion";
import { SectionHeading } from "./SectionHeading";
import { getVariant } from "@/data/data";

export function Timeline({ variant }: { variant: string }) {
  const { eyebrow, title, items } = getVariant("timeline", variant);
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:py-16 sm:px-6">
      <SectionHeading eyebrow={eyebrow} title={title} align="center" />
      <div className="relative mt-14 space-y-10 border-l-2 border-(--color-flame)/50 pl-8 sm:pl-12">
        {items.map((t) => (
          <Reveal key={t.year} x={-30} y={0} className="relative">
            <span className="absolute -left-[41px] top-1.5 size-4 rounded-full bg-(--color-flame) ring-4 ring-(--color-ink) sm:-left-[57px]" />
            <p className="font-(family-name:--font-display) text-4xl font-black uppercase text-(--color-white)">{t.year}</p>
            <p className="mt-1 text-(--color-silver)/70">{t.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
