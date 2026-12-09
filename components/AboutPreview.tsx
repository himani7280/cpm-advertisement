import Link from "next/link";
import { Reveal } from "./Motion";
import { Photo } from "./Photo";
import { SectionHeading } from "./SectionHeading";
import { DARK_ZONE, getVariant, img } from "@/data/data";

const FRAME = `${DARK_ZONE} relative overflow-hidden rounded-3xl border-2 border-(--color-char) shadow-[6px_6px_0_#15130f]`;

/* About: three big photos, one line of copy */
export function AboutPreview({ variant }: { variant: string }) {
  const { eyebrow, title, text, photos, cta } = getVariant("aboutPreview", variant);
  const [main, top, bottom] = photos;
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
      <div className="grid grid-cols-5 gap-4">
        <Reveal x={-40} y={0} className={`${FRAME} col-span-3 aspect-[3/4]`}>
          <Photo src={img(main.image, 1200)} alt={main.alt} />
        </Reveal>
        <div className="col-span-2 grid gap-4">
          <Reveal delay={0.15} className={FRAME}>
            <Photo src={img(top.image, 800)} alt={top.alt} sizes="25vw" />
            <div className="aspect-square" />
          </Reveal>
          <Reveal delay={0.3} className={FRAME}>
            <Photo src={img(bottom.image, 800)} alt={bottom.alt} sizes="25vw" />
            <div className="aspect-[4/3]" />
          </Reveal>
        </div>
      </div>
      <div>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <Reveal delay={0.1}><p className="mt-5 text-xl font-semibold text-(--color-white)">{text}</p></Reveal>
        <Reveal delay={0.2}><Link href={cta.href} className="mt-6 inline-block rounded-full border-2 border-(--color-char) bg-(--color-amber) px-7 py-3 font-extrabold text-(--color-char) shadow-[5px_5px_0_#15130f] transition hover:-translate-y-0.5">{cta.label}</Link></Reveal>
      </div>
    </section>
  );
}
