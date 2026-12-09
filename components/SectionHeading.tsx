import { SECTION_HEADING } from "@/data/data";
import { Reveal } from "./Motion";

export function SectionHeading({ eyebrow, title, align = "left" }: { eyebrow: string; title: string; align?: "left" | "center" }) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`mb-3 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-(--color-flame) ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-0.5 w-8 bg-(--color-flame)" /> {eyebrow}
      </p>
      <h2 className={SECTION_HEADING}>{title}</h2>
    </Reveal>
  );
}
