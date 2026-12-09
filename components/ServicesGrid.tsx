"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { CATEGORY_TONE, SERVICES, getVariant } from "@/data/data";

import { ServiceCard } from "./ServiceCard";

export function ServicesGrid({ variant }: { variant: string }) {
  const { categories } = getVariant("servicesGrid", variant);
  const [cat, setCat] = useState("all");
  const list = SERVICES.filter((s) => cat === "all" || s.category === cat);
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
    <LayoutGroup>
      <div className="relative mx-auto max-w-sm sm:hidden">
        <select aria-label="Filter" value={cat} onChange={(e) => setCat(e.target.value)} className="w-full appearance-none rounded-xl border-2 border-(--color-char) bg-(--color-paper) px-4 py-3 pr-11 text-sm font-extrabold uppercase tracking-wider text-(--color-char) shadow-[4px_4px_0_#15130f] outline-none focus:border-(--color-flame)">
          {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-(--color-char)" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </div>
      <div style={{ "--n": categories.length } as React.CSSProperties} className="mx-auto hidden max-w-5xl gap-3 sm:grid sm:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]">
        {categories.map((c) => (
          <button key={c.id} onClick={() => setCat(c.id)} className={`relative flex min-h-11 items-center justify-center rounded-full border-2 border-(--color-char) px-3 py-2 text-center text-xs font-extrabold leading-tight sm:text-sm font-extrabold uppercase tracking-wider transition-transform hover:-translate-y-0.5 ${cat === c.id ? (CATEGORY_TONE[c.id] ?? CATEGORY_TONE.all).chip : "bg-(--color-navy) text-(--color-white)"}`}>
            <span className="relative">{c.label}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 flex flex-wrap justify-center gap-4 sm:mt-10 sm:gap-6 [&>article]:w-full sm:[&>article]:w-[calc((100%-1.5rem)/2)] lg:[&>article]:w-[calc((100%-3rem)/3)]">
        <AnimatePresence mode="popLayout">
          {list.map((s, i) => (
            <ServiceCard key={s.id} s={s} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
    </section>
  );
}
