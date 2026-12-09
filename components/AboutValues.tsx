import { Stagger, StaggerItem } from "./Motion";
import { SectionHeading } from "./SectionHeading";
import { getVariant } from "@/data/data";

export function AboutValues({ variant }: { variant: string }) {
  const { eyebrow, title, items } = getVariant("aboutValues", variant);
  return (
    <section className="border-y-4 border-(--color-char) bg-(--color-amber) py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((v, i) => (
            <StaggerItem key={v.title} className="rounded-3xl border-2 border-(--color-char) bg-(--color-navy) p-7 shadow-[6px_6px_0_#15130f]">
              <span className="inline-grid size-14 place-items-center rounded-2xl border-2 border-(--color-char) bg-(--color-flame) font-(family-name:--font-display) text-3xl font-black text-[#fff]">0{i + 1}</span>
              <h3 className="mt-2 font-(family-name:--font-display) text-2xl font-extrabold uppercase text-(--color-white)">{v.title}</h3>
              <p className="mt-2 text-sm text-(--color-silver)/70">{v.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
