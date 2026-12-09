import { PulseRing, Reveal, Stagger, StaggerItem } from "./Motion";
import { SectionHeading } from "./SectionHeading";
import { cycle, getVariant } from "@/data/data";

export function CoverageMap({ variant }: { variant: string }) {
  const { eyebrow, title, note, base, regions } = getVariant("coverageMap", variant);
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-12 sm:py-16 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
      <Reveal className="relative mx-auto grid aspect-square w-full max-w-md place-items-center">
        {[1, 2, 3].map((n) => <PulseRing key={n} className="absolute inset-[30%] rounded-full border border-(--color-sky)/60" delay={n * 0.8} />)}
        <div className="absolute inset-0 rounded-full border border-dashed border-(--color-white)/15" />
        <div className="absolute inset-[15%] rounded-full border border-dashed border-(--color-white)/10" />
        <div className="relative grid size-32 place-items-center rounded-full bg-gradient-to-br from-(--color-amber) to-(--color-flame) text-center font-(family-name:--font-display) text-xl font-black uppercase leading-none text-(--color-char) shadow-2xl shadow-(--color-flame)/40">
          {base}
        </div>
      </Reveal>
      <div>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <Stagger className="mt-8 grid gap-4 sm:grid-cols-2">
          {regions.map((r, ri) => (
            <StaggerItem key={r.name} className="rounded-3xl border-2 border-(--color-char) bg-(--color-navy) p-5 shadow-[6px_6px_0_#15130f]">
              <h3 className={`inline-block rounded-full border-2 border-(--color-char) px-4 py-0.5 font-(family-name:--font-display) text-2xl font-extrabold uppercase ${cycle(ri).solid}`}>{r.name}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {r.cities.map((c) => <span key={c} className="rounded-full border-2 border-(--color-char) bg-(--color-paper) px-3 py-1 text-sm font-bold text-(--color-char) transition hover:-translate-y-0.5 hover:bg-(--color-amber)">{c}</span>)}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-6 text-sm text-(--color-silver)/60">{note}</p>
      </div>
    </section>
  );
}
