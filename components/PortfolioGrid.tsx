"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { DARK_ZONE, PORTFOLIO, PORTFOLIO_TONE, getVariant, img } from "@/data/data";
import { Photo } from "./Photo";

type Item = (typeof PORTFOLIO)[number];

/* Desktop mosaic: every block of 4 tiles one 3x2 rectangle (tall + wide + 2 small); a short last block is stretched to fill its row. */
const desktopSpan = (i: number, total: number) => {
  const start = i - (i % 4);
  const inBlock = Math.min(4, total - start);
  const k = i - start;
  if (inBlock === 4) return ["lg:row-span-2", "lg:col-span-2", "", ""][k];
  if (inBlock === 2) return k === 0 ? "lg:col-span-2" : "";
  if (inBlock === 1) return "lg:col-span-3";
  return "";
};

export function PortfolioGrid({ variant }: { variant: string }) {
  const { filters } = getVariant("portfolioGrid", variant);
  const [f, setF] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const list = PORTFOLIO.filter((p) => f === "All" || p.type === f);
  const open: Item | undefined = openIndex === null ? undefined : list[openIndex];
  const close = () => setOpenIndex(null);
  const step = (dir: 1 | -1) => setOpenIndex((i) => (i === null ? null : (i + dir + list.length) % list.length));

  useEffect(() => {
    if (openIndex === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex, list.length]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
    <LayoutGroup>
      <div className="relative mx-auto max-w-sm sm:hidden">
        <select aria-label="Filter" value={f} onChange={(e) => setF(e.target.value)} className="w-full appearance-none rounded-xl border-2 border-(--color-char) bg-(--color-paper) px-4 py-3 pr-11 text-sm font-extrabold uppercase tracking-wider text-(--color-char) shadow-[4px_4px_0_#15130f] outline-none focus:border-(--color-flame)">
          {filters.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-(--color-char)" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </div>
      <div style={{ "--n": filters.length } as React.CSSProperties} className="mx-auto hidden max-w-5xl gap-3 sm:grid sm:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]">
        {filters.map((c) => (
          <button key={c} onClick={() => setF(c)} className={`relative flex min-h-11 items-center justify-center rounded-full border-2 border-(--color-char) px-3 py-2 text-center text-xs font-extrabold leading-tight sm:text-sm font-extrabold uppercase tracking-wider transition-transform hover:-translate-y-0.5 ${f === c ? (PORTFOLIO_TONE[c] ?? PORTFOLIO_TONE.All).chip : "bg-(--color-navy) text-(--color-white)"}`}>
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:auto-rows-[240px] lg:grid-flow-dense lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.button key={p.title} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} transition={{ duration: 0.5 }} onClick={() => setOpenIndex(i)} className={`${DARK_ZONE} group relative overflow-hidden rounded-2xl border-2 border-(--color-char) text-left shadow-[5px_5px_0_#15130f] aspect-[4/3] lg:aspect-auto ${desktopSpan(i, list.length)}`}>
              <Photo src={`/portfolio/${p.local}`} fallback={img(p.image, 1000)} alt={p.title} sizes="(min-width:1024px) 33vw, 100vw" className="transition-transform duration-[1200ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-(--color-ink)/90 via-(--color-ink)/10 to-transparent transition-opacity group-hover:from-(--color-brand)/80" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 transition-transform duration-500 group-hover:translate-y-0 sm:p-5">
                <span className={`inline-block rounded-full border-2 border-(--color-char) px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider bg-(--color-flame) text-[#fff]`}>{p.type} · {p.place}</span>
                <h3 className="mt-1 font-(family-name:--font-display) text-2xl font-extrabold uppercase leading-none text-(--color-white) sm:text-3xl">{p.title}</h3>
              </div>
              <span className="absolute right-4 top-4 grid size-10 scale-0 place-items-center rounded-full bg-(--color-flame) text-(--color-char) transition-transform duration-300 group-hover:scale-100">+</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-[80] grid place-items-center bg-(--color-ink)/90 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label={open.title}>
            <motion.div initial={{ scale: 0.92, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, opacity: 0 }} onClick={(e) => e.stopPropagation()} className={`${DARK_ZONE} relative w-full max-w-4xl overflow-hidden rounded-3xl bg-(--color-navy) ring-1 ring-(--color-white)/15`}>
              {/* every photo gets the same frame */}
              <div className="relative aspect-[4/3] w-full bg-(--color-ink) sm:aspect-[16/10]">
                <Photo key={open.title} src={`/portfolio/${open.local}`} fallback={img(open.image, 1600)} alt={open.title} sizes="900px" />
                <button onClick={close} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-(--color-ink)/70 text-2xl leading-none text-(--color-white) backdrop-blur transition hover:bg-(--color-flame) hover:text-(--color-char)" aria-label="Close">×</button>
                {list.length > 1 && (
                  <>
                    <button onClick={() => step(-1)} className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-(--color-ink)/70 text-xl text-(--color-white) backdrop-blur transition hover:bg-(--color-amber) hover:text-(--color-char)" aria-label="Previous image">←</button>
                    <button onClick={() => step(1)} className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-(--color-ink)/70 text-xl text-(--color-white) backdrop-blur transition hover:bg-(--color-amber) hover:text-(--color-char)" aria-label="Next image">→</button>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-(--color-amber)">{open.type} · {open.place}</p>
                  <h3 className="font-(family-name:--font-display) text-2xl font-extrabold uppercase text-(--color-white) sm:text-3xl">{open.title}</h3>
                </div>
                <span className="shrink-0 font-(family-name:--font-display) text-lg font-bold tracking-widest text-(--color-silver)/70">{String((openIndex ?? 0) + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
    </section>
  );
}
