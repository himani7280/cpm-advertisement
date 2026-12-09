import { Photo } from "./Photo";
import { WordReveal } from "./Motion";
import { DARK_ZONE, getVariant, img } from "@/data/data";

type Props = { variant: string };

export function PageHero({ variant }: Props) {
  const { eyebrow, title, image } = getVariant("pageHero", variant);
  return (
    <section className={`${DARK_ZONE} relative isolate flex min-h-[44svh] items-end overflow-hidden pb-8 pt-24 sm:min-h-[52svh] sm:pb-12 sm:pt-28 lg:min-h-[60svh]`}>
      <div className="absolute inset-0 -z-20">
        <Photo src={img(image, 1800)} alt="" priority sizes="100vw" className="scale-105" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-(--color-ink) via-(--color-ink)/80 to-(--color-navy)/60" />
      <div className="bg-[radial-gradient(rgba(255,255,255,.22)_1px,transparent_1.4px)] bg-[size:5px_5px] mix-blend-overlay absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-(--color-amber)">
          <span className="h-0.5 w-10 bg-(--color-flame)" /> {eyebrow}
        </p>
        <h1 className="max-w-4xl font-(family-name:--font-display) text-3xl font-extrabold uppercase leading-[0.95] text-(--color-white) sm:text-5xl lg:text-6xl">
          <WordReveal text={title} />
        </h1>
      </div>
      <div className="bg-[repeating-linear-gradient(-45deg,#f2a900_0_14px,#111_14px_28px)] absolute inset-x-0 bottom-0 h-2" />
    </section>
  );
}
