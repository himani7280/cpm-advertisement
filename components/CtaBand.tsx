import Link from "next/link";
import { SECTION_HEADING, SITE, getVariant } from "@/data/data";
import { PhotoBand } from "./PhotoBand";
import { Reveal } from "./Motion";

export function CtaBand({ variant }: { variant: string }) {
  const cta = getVariant("ctaBand", variant);
  return (
    <PhotoBand image="bus1" className="py-10 sm:py-14" tint="from-[#0a1fa8]/90 via-[#071a4a]/85 to-[#040b1f]/95">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <Reveal><h2 className={SECTION_HEADING}>{cta.title}</h2></Reveal>
        <Reveal delay={0.1}><p className="mt-3 text-base font-semibold text-(--color-white)/90 sm:text-lg">{cta.text}</p></Reveal>
        <Reveal delay={0.2} className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`tel:+${SITE.phoneIntl}`} className="rounded-full border-2 border-(--color-char) bg-(--color-amber) px-6 py-2.5 text-base font-extrabold text-(--color-char) shadow-[4px_4px_0_#15130f] transition hover:-translate-y-0.5">Call {SITE.phone}</a>
          <Link href="/contact" className="rounded-full border-2 border-(--color-white)/70 px-6 py-2.5 text-base font-bold text-(--color-white) transition hover:bg-(--color-white) hover:text-(--color-char)">Request a quote</Link>
        </Reveal>
      </div>
    </PhotoBand>
  );
}
