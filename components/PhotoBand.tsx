import type { ReactNode } from "react";
import { Photo } from "./Photo";
import { DARK_ZONE, img } from "@/data/data";

/* Full-bleed photo background with a colour wash. Children sit on top. */
export function PhotoBand({ image, tint = "from-[#040b1f]/85 via-[#071a4a]/75 to-[#040b1f]/90", className = "", children }: { image: string; tint?: string; className?: string; children: ReactNode }) {
  return (
    <section className={`${DARK_ZONE} relative isolate overflow-hidden ${className}`}>
      <div className="absolute inset-0 -z-20"><Photo src={img(image, 2000)} alt="" sizes="100vw" /></div>
      <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${tint}`} />
      {children}
    </section>
  );
}
