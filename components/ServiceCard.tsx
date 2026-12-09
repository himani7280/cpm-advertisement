"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { CATEGORY_TONE, DARK_ZONE, SERVICES, img } from "@/data/data";
import { Photo } from "./Photo";

export type ServiceItem = (typeof SERVICES)[number];

/* Image-led tile: the photo does the talking, text is just a title. Description appears on hover. */
export function ServiceCard({ s, index }: { s: ServiceItem; index: number }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 160, damping: 16 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 160, damping: 16 });
  return (
    <motion.article
      layout
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { px.set(0); py.set(0); }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className={`${DARK_ZONE} group relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-square lg:aspect-[4/5] border-2 border-(--color-char) shadow-[6px_6px_0_#15130f]`}
    >
      <Photo src={img(s.image, 1000)} alt={s.title} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
      <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10 transition-colors duration-500 ${(CATEGORY_TONE[s.category] ?? CATEGORY_TONE.all).wash}`} />
      <span className="absolute left-5 top-4 font-(family-name:--font-display) text-6xl font-black leading-none text-(--color-white)/90 [text-shadow:0_2px_12px_rgba(0,0,0,.6)]">{String(index + 1).padStart(2, "0")}</span>
      <span className={`absolute right-4 top-5 rounded-full border-2 border-(--color-char) px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest bg-(--color-flame) text-[#fff]`}>{s.category}</span>
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="font-(family-name:--font-display) text-3xl font-extrabold uppercase leading-[0.95] text-(--color-white) sm:text-4xl">{s.title}</h3>
        <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
          <div className="overflow-hidden">
            <p className="pt-3 text-sm leading-snug text-(--color-white)/85">{s.text}</p>
            <Link href={`/contact?service=${encodeURIComponent(s.title)}`} className="mt-3 inline-block rounded-full bg-(--color-amber) px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-(--color-char)">Enquire →</Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
