import { Stagger, StaggerItem } from "./Motion";
import { PhotoBand } from "./PhotoBand";
import { SectionHeading } from "./SectionHeading";
import { cycle, getVariant } from "@/data/data";

export function ProcessBand({ variant }: { variant: string }) {
  const { image, eyebrow, title, steps } = getVariant("process", variant);
  return (
    <PhotoBand image={image} className="py-12 sm:py-16" tint="from-[#1244ff]/85 via-[#0a1fa8]/80 to-[#040b1f]/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <Stagger className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {steps.map((p, pi) => (
            <StaggerItem key={p.n} className={`rounded-3xl border-2 border-(--color-char) p-6 shadow-[6px_6px_0_#15130f] ${cycle(pi).solid}`}>
              <span className="font-(family-name:--font-display) text-6xl font-black text-(--color-white)/50">{p.n}</span>
              <h3 className="font-(family-name:--font-display) text-3xl font-extrabold uppercase">{p.title}</h3>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </PhotoBand>
  );
}
