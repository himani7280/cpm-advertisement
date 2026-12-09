"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BLUE_ZONE, DARK_ZONE, SITE, getVariant, img } from "@/data/data";
import { Photo } from "./Photo";
import { Float, WordReveal } from "./Motion";
import { AdCreative } from "./AdCreative";
import { RoadScene } from "./RoadScene";

const BG = ["bb1", "street", "metro2", "bb2", "bus1", "bb4"] as const;

export function BillboardHero({ variant }: { variant: string }) {
  const hero = getVariant("billboardHero", variant);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-8, 8]), { stiffness: 120, damping: 18 });

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % hero.slides.length), 4200);
    return () => clearInterval(t);
  }, []);

  const slide = hero.slides[i];
  const bg = i % BG.length;
  const adVariant = slide.ad ?? null;

  return (
    <section
      className={`${BLUE_ZONE} relative isolate flex min-h-svh items-center overflow-hidden pb-[160px] pt-[72px] sm:pb-[190px] lg:pt-[80px]`}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
    >
      <div className="absolute inset-0 -z-30 bg-[#0a1fa8]" />
      <AnimatePresence>
        <motion.div key={bg} className="absolute inset-0 -z-20" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6, ease: "easeOut" }}>
          <Photo src={img(BG[bg], 2000)} alt="" priority sizes="100vw" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a1fa8]/95 via-[#1244ff]/70 to-[#0a1fa8]/45" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-72 bg-gradient-to-t from-[#0a1fa8] via-[#0a1fa8]/60 to-transparent" />
      
      <div className="absolute -left-32 top-40 -z-10 size-96 rounded-full bg-(--color-amber)/30 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:px-8">
        <div>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border-2 border-(--color-char) bg-(--color-char) px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-(--color-amber) sm:px-4 sm:text-sm sm:tracking-[0.2em]">
            <span className="size-2 animate-pulse rounded-full bg-(--color-flame)" /> {hero.eyebrow}
          </motion.p>
          <h1 className="font-(family-name:--font-display) text-[2.5rem] font-black uppercase leading-[0.92] text-(--color-white) sm:text-6xl lg:text-[4.25rem]">
            <span className="block"><WordReveal text={hero.titleLines[0]} delay={0.1} /></span>
            <span className="block text-(--color-amber)"><WordReveal text={hero.titleLines[1]} delay={0.35} /></span>
            <span className="block text-(--color-white)/80"><WordReveal text={hero.titleLines[2]} delay={0.6} /></span>
          </h1>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }} className="mt-6 flex flex-wrap gap-3">
            <Link href={hero.primaryCta.href} className="group relative overflow-hidden rounded-full bg-gradient-to-r from-(--color-amber) to-(--color-flame) px-7 py-3.5 text-base font-extrabold text-(--color-char) shadow-[5px_5px_0_#15130f] transition-transform hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#15130f] active:translate-y-0.5 active:shadow-none">
              <span className="relative z-10">{hero.primaryCta.label} →</span>
            </Link>
            <Link href={hero.secondaryCta.href} className="rounded-full border-2 border-(--color-white)/60 bg-(--color-white)/10 px-7 py-3.5 text-base font-bold text-(--color-white) backdrop-blur transition-colors hover:bg-(--color-white) hover:text-(--color-char)">
              {hero.secondaryCta.label}
            </Link>
          </motion.div>
        </div>

        {/* Billboard */}
        <div className="[perspective:1400px]">
          <motion.div style={reduce ? undefined : { rotateX: rx, rotateY: ry }} initial={{ opacity: 0, y: 60, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-[420px] [transform-style:preserve-3d] sm:max-w-[480px] lg:max-w-[500px]">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-(--color-white)/20 blur-3xl" />
            {/* top lamps */}
            <div className="mb-1 flex justify-around px-6">
              {[0, 1, 2, 3, 4].map((n) => (
                <span key={n} className="relative h-2.5 w-7 rounded-t-full bg-(--color-silver)/90 shadow-[0_8px_18px_6px_rgba(255,194,26,.45)]" />
              ))}
            </div>
            {/* frame */}
            <div className="rounded-xl bg-gradient-to-b from-(--color-silver) via-slate-400 to-slate-600 p-2 shadow-2xl shadow-black/60 sm:p-3">
              <div className={`${DARK_ZONE} relative aspect-[16/10] overflow-hidden rounded-md bg-(--color-ink)`}>
                <AnimatePresence mode="wait">
                  <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1, ease: "easeOut" }}>
                    {adVariant ? <AdCreative variant={adVariant} /> : <Photo src={img(slide.image ?? "bb1", 1200)} alt={slide.tag} priority sizes="(min-width:1024px) 600px, 100vw" />}
                  </motion.div>
                </AnimatePresence>
                {!adVariant && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-(--color-ink)/90 via-transparent to-(--color-brand)/30" />
                    <div className="bg-[radial-gradient(rgba(255,255,255,.22)_1px,transparent_1.4px)] bg-[size:5px_5px] mix-blend-overlay absolute inset-0" />
                    <AnimatePresence mode="wait">
                      <motion.div key={`t${i}`} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} transition={{ duration: 0.6 }} className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                        <span className="inline-block -skew-x-12 bg-(--color-flame) px-3 py-1 font-(family-name:--font-display) text-sm font-bold uppercase tracking-widest text-(--color-char) sm:text-base">{slide.tag}</span>
                        <p className="mt-2 font-(family-name:--font-display) text-3xl font-extrabold uppercase leading-none text-(--color-white) sm:text-5xl">{slide.line}</p>
                      </motion.div>
                    </AnimatePresence>
                  </>
                )}
                <div className="absolute right-3 top-3 flex gap-1.5">
                  {hero.slides.map((_, n) => (
                    <span key={n} className={`h-1 rounded-full transition-all duration-500 ${n === i ? "w-6 bg-(--color-amber)" : "w-2 bg-(--color-white)/40"}`} />
                  ))}
                </div>
              </div>
              {/* contact strip, like a real site board */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 rounded bg-(--color-paper) px-3 py-1.5 font-(family-name:--font-display) text-sm font-extrabold uppercase tracking-wide text-[#071a4a] sm:text-lg">
                <span>{hero.siteStrip}</span>
                <span className="text-(--color-flame)">{SITE.phone}</span>
              </div>
            </div>
            {/* pole */}
            <div className="mx-auto h-8 w-4 bg-gradient-to-r from-slate-600 via-slate-300 to-slate-600 sm:h-10 sm:w-5" />
            <div className="mx-auto h-2 w-24 rounded-full bg-black/50 blur-sm" />

            <Float className="absolute -right-2 -top-6 sm:-right-8" amount={10} duration={4}>
              <div className="grid size-24 rotate-12 place-items-center rounded-full bg-gradient-to-br from-(--color-amber) to-(--color-flame) text-center font-(family-name:--font-display) font-black uppercase leading-none text-(--color-char) shadow-xl sm:size-28">
                <span><span className="block text-xs tracking-widest">Since</span><span className="block text-3xl sm:text-4xl">{SITE.since}</span></span>
              </div>
            </Float>
          </motion.div>
        </div>
      </div>
    <RoadScene mx={mx} />
    </section>
  );
}
