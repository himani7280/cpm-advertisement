import Link from "next/link";
import { SectionHeading } from "./SectionHeading";
import { ServiceCard } from "./ServiceCard";
import { SERVICES, getVariant } from "@/data/data";

/* Services: photo tiles for the ids listed in the variant */
export function ServicesPreview({ variant }: { variant: string }) {
  const { eyebrow, title, ids, cta } = getVariant("servicesPreview", variant);
  const preview = ids.map((id) => SERVICES.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => Boolean(s));
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 pt-0 sm:pb-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((s, i) => <ServiceCard key={s.id} s={s} index={i} />)}
      </div>
      <div className="mt-10 text-center"><Link href={cta.href} className="inline-block rounded-full border-2 border-(--color-char) bg-(--color-amber) px-8 py-3.5 font-extrabold text-(--color-char) shadow-[5px_5px_0_#15130f] transition hover:-translate-y-0.5">{cta.label}</Link></div>
    </section>
  );
}
