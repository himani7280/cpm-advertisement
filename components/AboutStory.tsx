import { Reveal } from "./Motion";
import { Photo } from "./Photo";
import { SectionHeading } from "./SectionHeading";
import { DARK_ZONE, getVariant, img } from "@/data/data";

export function AboutStory({ variant }: { variant: string }) {
  const { eyebrow, title, paragraphs, image, imageAlt } = getVariant("aboutStory", variant);
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div>
        <SectionHeading eyebrow={eyebrow} title={title} />
        {paragraphs.map((p, i) => <Reveal key={i} delay={0.1 * (i + 1)}><p className="mt-6 text-lg leading-relaxed text-(--color-silver)/75">{p}</p></Reveal>)}
      </div>
      <Reveal x={40} y={0} className={`${DARK_ZONE} relative aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-(--color-white)/10`}>
        <Photo src={img(image, 1200)} alt={imageAlt} />
        <div className="absolute inset-0 bg-gradient-to-tr from-(--color-brand)/40 to-transparent" />
      </Reveal>
    </section>
  );
}
