"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { DARK_ZONE, getVariant, img } from "@/data/data";
import { BookAd, type BookAdVariant } from "./BookAd";
import { Photo } from "./Photo";
import { SectionHeading } from "./SectionHeading";

const coverage = getVariant("coverageMap", "default");

const Ad = ({ v, ratio, className = "" }: { v: BookAdVariant; ratio: string; className?: string }) => (
  <div className={`overflow-hidden ${className}`} style={{ aspectRatio: ratio }}><BookAd variant={v} /></div>
);
const Pole = ({ h = "h-14 sm:h-20", w = "w-5 sm:w-7" }) => <div className={`mx-auto ${h} ${w} bg-gradient-to-r from-slate-600 via-slate-300 to-slate-600`} />;
const Lamps = ({ n = 6 }: { n?: number }) => (
  <div className="flex justify-around px-8">{Array.from({ length: n }, (_, k) => <span key={k} className="h-2.5 w-7 rounded-t-full bg-(--color-silver) shadow-[0_8px_18px_6px_rgba(255,194,26,.4)]" />)}</div>
);
const Metal = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-lg bg-gradient-to-b from-(--color-silver) to-slate-600 p-2 shadow-2xl sm:p-3 ${className}`}>{children}</div>
);
const Wheel = ({ className = "" }: { className?: string }) => <span className={`absolute rounded-full border-[5px] border-slate-300 bg-(--color-ink) ${className}`} />;
const Ground = () => <div className="mt-6 h-1.5 rounded bg-(--color-white)/10" />;

const MOCKS: Record<string, () => ReactNode> = {
  hoarding: () => (
    <div className="w-full"><Lamps /><Metal><Ad v="landscape" ratio="2/1" className="rounded" /></Metal><Pole /></div>
  ),
  billboard: () => (
    <div className="relative w-full rounded-3xl bg-gradient-to-b from-black via-[#06112e] to-[#0a1d4d] px-4 pb-0 pt-10 sm:px-10">
      {[10, 30, 50, 70, 90].map((l) => <span key={l} className="absolute top-2 h-24 w-16 -translate-x-1/2 bg-gradient-to-b from-(--color-amber)/50 to-transparent [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]" style={{ left: `${l}%` }} />)}
      <Metal className="relative shadow-[0_0_80px_rgba(246,215,122,.35)]"><Ad v="landscape" ratio="2/1" className="rounded" /></Metal>
      <div className="flex justify-around"><Pole h="h-16 sm:h-24" /><Pole h="h-16 sm:h-24" /></div>
    </div>
  ),
  unipole: () => (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
      <Metal className="w-full"><Ad v="landscape" ratio="2/1" className="rounded" /></Metal>
      <div className="h-32 w-5 bg-gradient-to-r from-slate-600 via-slate-200 to-slate-600 sm:h-52 sm:w-8" />
      <div className="h-3 w-24 rounded bg-slate-700" />
    </div>
  ),
  "bus-stand": () => (
    <div className="mx-auto w-full max-w-2xl">
      <div className="h-3 rounded-t bg-slate-400" />
      <div className="grid grid-cols-2 gap-3 border-x-4 border-slate-500 bg-slate-800/70 p-3">
        <div className="shadow-[0_0_30px_rgba(246,215,122,.4)]"><Ad v="portrait" ratio="3/4" /></div>
        <div className="shadow-[0_0_30px_rgba(246,215,122,.4)]"><Ad v="portrait" ratio="3/4" /></div>
      </div>
      <div className="mx-4 mt-3 h-3 rounded bg-slate-500" /><div className="mx-8 flex justify-between"><span className="h-6 w-2 bg-slate-600" /><span className="h-6 w-2 bg-slate-600" /></div>
    </div>
  ),
  "flex-iron-frame": () => (
    <div className="relative w-full overflow-hidden rounded-xl bg-gradient-to-b from-slate-700 to-slate-900 p-4 pb-0 sm:p-8">
      <div className="absolute inset-0 opacity-40 [background:repeating-linear-gradient(45deg,transparent_0_26px,#94a3b8_26px_28px),repeating-linear-gradient(-45deg,transparent_0_26px,#94a3b8_26px_28px)]" />
      <div className="relative border-4 border-slate-400 shadow-2xl"><Ad v="landscape" ratio="2/1" /></div>
      <div className="relative mt-4 h-20 rounded-t bg-slate-600 sm:h-28" style={{ backgroundImage: "repeating-linear-gradient(90deg,#64748b 0 40px,#475569 40px 42px)" }} />
    </div>
  ),
  "signage-board": () => (
    <div className="mx-auto w-full max-w-3xl">
      <div className="rounded-xl bg-slate-800 p-2 shadow-[0_0_60px_rgba(246,215,122,.4)] ring-4 ring-slate-500"><Ad v="banner" ratio="4/1" className="rounded" /></div>
      <div className="mx-auto mt-3 flex w-3/4 justify-between"><span className="h-10 w-1.5 bg-slate-500" /><span className="h-10 w-1.5 bg-slate-500" /></div>
    </div>
  ),
  "shop-branding": () => (
    <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-t-xl bg-slate-800 ring-4 ring-slate-600">
      <div className="shadow-[0_10px_40px_rgba(246,215,122,.35)]"><Ad v="banner" ratio="4/1" /></div>
      <div className="grid grid-cols-[1fr_1.4fr_1fr] gap-2 bg-gradient-to-b from-slate-700 to-slate-900 p-3">
        <div className="bg-(--color-sky)/10 p-1.5"><Ad v="portrait" ratio="3/4" /></div>
        <div className="grid place-items-center rounded bg-(--color-sky)/10 font-(family-name:--font-display) text-lg font-extrabold uppercase text-(--color-amber) sm:text-3xl">Open · Books</div>
        <div className="bg-(--color-sky)/10 p-1.5"><Ad v="portrait" ratio="3/4" /></div>
      </div>
    </div>
  ),
  bus: () => (
    <div className="w-full">
      <div className="relative rounded-[1.6rem] rounded-br-[2.5rem] bg-(--color-amber) p-2 shadow-2xl sm:p-3">
        <div className="flex gap-1.5 pb-1.5">{Array.from({ length: 6 }, (_, k) => <span key={k} className="h-4 flex-1 rounded-sm bg-(--color-ink)/70 sm:h-6" />)}</div>
        <Ad v="wide" ratio="3/1" className="rounded-lg" /><div className="h-4" />
        <Wheel className="-bottom-5 left-[14%] size-12 sm:size-16" /><Wheel className="-bottom-5 right-[14%] size-12 sm:size-16" />
      </div><Ground />
    </div>
  ),
  metro: () => (
    <div className="w-full">
      <div className="rounded-[2rem] bg-gradient-to-b from-slate-200 to-slate-400 p-2 shadow-2xl sm:p-3">
        <div className="flex gap-2">{[0, 1, 2].map((k) => <div key={k} className="flex-1 rounded-lg bg-slate-800 p-1.5"><div className="mb-1.5 h-3 rounded bg-(--color-sky)/40 sm:h-5" /><Ad v="banner" ratio="4/1" /></div>)}</div>
        <div className="mt-2 flex justify-around">{[0, 1, 2].map((k) => <span key={k} className="h-12 w-8 rounded-t-lg bg-slate-800 sm:h-20 sm:w-12" />)}</div>
      </div>
      <div className="mt-2 h-2 rounded bg-slate-500" /><Ground />
    </div>
  ),
  "auto-rickshaw": () => (
    <div className="mx-auto w-full max-w-md">
      <div className="relative rounded-t-[2.5rem] bg-(--color-ink) p-3 pb-0 shadow-xl ring-2 ring-slate-700">
        <Ad v="square" ratio="1/1" className="rounded-t-3xl" />
        <div className="h-24 rounded-b bg-gradient-to-b from-(--color-amber) to-yellow-500 sm:h-32" />
        <Wheel className="-bottom-5 left-[12%] size-12 sm:size-16" /><Wheel className="-bottom-5 right-[12%] size-12 sm:size-16" />
      </div><Ground />
    </div>
  ),
  "e-rickshaw-van": () => (
    <div className="w-full">
      <div className="relative flex items-end">
        <div className="relative flex-1 rounded-l-xl bg-(--color-white) p-2 shadow-2xl"><Ad v="wide" ratio="3/1" className="rounded" /><div className="h-10 sm:h-16" /></div>
        <div className="relative -ml-1 h-28 w-1/4 rounded-r-3xl bg-(--color-sky)/80 sm:h-40"><span className="absolute inset-3 rounded-r-2xl bg-slate-900/60" /></div>
        <Wheel className="-bottom-5 left-[12%] size-11 sm:size-14" /><Wheel className="-bottom-5 right-[10%] size-11 sm:size-14" />
      </div><Ground />
    </div>
  ),
  car: () => (
    <div className="mx-auto w-full max-w-2xl">
      <div className="relative">
        <div className="mx-auto h-16 w-[58%] rounded-t-[3rem] bg-slate-200 sm:h-24" style={{ clipPath: "polygon(12% 0,88% 0,100% 100%,0 100%)" }}><div className="mx-auto mt-3 h-full w-[85%] bg-slate-800/70" /></div>
        <div className="relative h-24 rounded-2xl bg-gradient-to-b from-slate-100 to-slate-300 shadow-2xl sm:h-32">
          <div className="absolute left-[22%] top-3 w-[34%] shadow-lg"><Ad v="landscape" ratio="2/1" className="rounded" /></div>
          <Wheel className="-bottom-4 left-[12%] size-12 sm:size-16" /><Wheel className="-bottom-4 right-[12%] size-12 sm:size-16" />
        </div>
      </div><Ground />
    </div>
  ),
  "event-stall": () => (
    <div className="mx-auto w-full max-w-3xl">
      <div className="grid grid-cols-[1fr_3fr] items-end gap-4">
        <div className="hidden sm:block"><Ad v="portrait" ratio="3/4" className="rounded" /></div>
        <div className="col-span-2 sm:col-span-1">
          <div className="border-x-8 border-t-8 border-slate-300 bg-slate-100"><Ad v="landscape" ratio="2/1" /></div>
          <div className="flex gap-2 border-x-8 border-slate-300 bg-slate-200 p-2"><div className="h-16 flex-1 bg-slate-300 sm:h-24" /></div>
          <div className="rounded-b bg-(--color-white) p-1.5"><Ad v="banner" ratio="4/1" /></div>
        </div>
      </div><div className="mt-2 h-2 rounded bg-slate-600" />
    </div>
  ),
  event: () => (
    <div className="mx-auto w-full max-w-3xl">
      <div className="relative rounded-t-[3rem] border-x-[14px] border-t-[14px] border-(--color-flame) bg-(--color-ink)/60 p-2 pt-6">
        <div className="absolute inset-x-6 top-1 flex justify-between">{Array.from({ length: 9 }, (_, k) => <span key={k} className="size-2 rounded-full bg-(--color-amber) shadow-[0_0_8px_#ffc21a]" />)}</div>
        <Ad v="landscape" ratio="2/1" className="rounded" />
        <div className="mt-3 flex items-end justify-between px-2"><div className="w-1/6"><Ad v="portrait" ratio="3/4" /></div><div className="h-10 w-1/3 rounded bg-slate-700" /><div className="w-1/6"><Ad v="portrait" ratio="3/4" /></div></div>
      </div>
    </div>
  ),
  indoor: () => (
    <div className="mx-auto grid w-full max-w-3xl grid-cols-[2.2fr_1fr] items-end gap-4 rounded-xl bg-gradient-to-b from-slate-200 to-slate-400 p-4 sm:p-6">
      <div className="rounded border-[10px] border-slate-800 bg-slate-800 shadow-xl"><Ad v="landscape" ratio="2/1" /></div>
      <div className="rounded border-[6px] border-slate-800 shadow-xl"><Ad v="portrait" ratio="3/4" /></div>
    </div>
  ),
  outdoor: () => (
    <div className="flex w-full items-end justify-center gap-3 sm:gap-6">
      <div className="hidden w-1/5 sm:block"><Metal className="!p-1"><Ad v="portrait" ratio="3/4" /></Metal><Pole h="h-16" w="w-3" /></div>
      <div className="w-[70%] sm:w-3/5"><Lamps n={5} /><Metal><Ad v="landscape" ratio="2/1" className="rounded" /></Metal><Pole h="h-20 sm:h-28" /></div>
      <div className="hidden w-1/5 sm:block"><Metal className="!p-1"><Ad v="portrait" ratio="3/4" /></Metal><Pole h="h-16" w="w-3" /></div>
    </div>
  ),
  "pan-india": () => {
    const cities = ["Delhi NCR", "Mumbai", "Kolkata", "Chennai", "Bengaluru", "Hyderabad", "Jaipur", "Lucknow"].filter((c) => coverage.regions.some((r) => r.cities.some((x) => x.startsWith(c.split(" ")[0]))));
    return (
      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
        {cities.slice(0, 8).map((c) => (
          <div key={c} className="rounded-xl bg-(--color-white)/5 p-2 ring-1 ring-(--color-white)/10">
            <Ad v="landscape" ratio="2/1" className="rounded" />
            <p className="mt-2 text-center font-(family-name:--font-display) text-lg font-extrabold uppercase text-(--color-amber)">📍 {c}</p>
          </div>
        ))}
      </div>
    );
  },
};

export function FeaturedAd({ variant }: { variant: string }) {
  const featured = getVariant("featuredAd", variant);
  const [id, setId] = useState("hoarding");
  const Mock = MOCKS[id] ?? MOCKS.hoarding;
  const idx = featured.formats.findIndex((f) => f.id === id);
  return (
    <section className={`${DARK_ZONE} relative isolate overflow-hidden py-12 sm:py-16`}>
      <div className="absolute inset-0 -z-20"><Photo src={img("bb1", 1800)} alt="" sizes="100vw" /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-(--color-ink) via-(--color-ink)/85 to-(--color-ink)" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
          <SectionHeading eyebrow={featured.eyebrow} title={featured.title} />
          <p className="text-(--color-silver)/75">{featured.text}</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {featured.formats.map((f) => (
            <button key={f.id} onClick={() => setId(f.id)} className={`relative rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider sm:text-sm ${id === f.id ? "text-(--color-char)" : "bg-(--color-white)/5 text-(--color-silver)/80 ring-1 ring-(--color-white)/10 hover:text-(--color-white)"}`}>
              {id === f.id && <motion.span layoutId="feat-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-(--color-amber) to-(--color-flame)" />}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </div>

        <div className="mx-auto mt-12 flex min-h-[18rem] max-w-3xl flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div key={id} className="w-full" initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45 }}>
              <Mock />
            </motion.div>
          </AnimatePresence>
          <p className="mt-8 font-(family-name:--font-display) text-xl font-bold uppercase tracking-widest text-(--color-silver)/60">{String(idx + 1).padStart(2, "0")} / {featured.formats.length} · {featured.formats[idx]?.label}</p>
        </div>
      </div>
    </section>
  );
}
