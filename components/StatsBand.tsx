import { Counter, Stagger, StaggerItem } from "./Motion";
import { PhotoBand } from "./PhotoBand";
import { getVariant } from "@/data/data";

export function StatsBand({ variant }: { variant: string }) {
  const { image, items } = getVariant("statsBand", variant);
  return (
    <PhotoBand image={image} className="border-y-4 border-(--color-char) py-6 sm:py-8" tint="from-[#0a1fa8]/90 via-[#071a4a]/88 to-[#040b1f]/92">
      <Stagger className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((s) => (
          <StaggerItem key={s.label} className="text-center lg:border-l-2 lg:border-(--color-flame)/40 lg:first:border-l-0">
            <p className="font-(family-name:--font-display) text-6xl font-black text-(--color-flame) sm:text-8xl"><Counter value={s.value} suffix={s.suffix} /></p>
            <p className="mt-1 whitespace-pre-line text-sm font-bold uppercase leading-snug tracking-widest text-(--color-white)">{s.label}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </PhotoBand>
  );
}
