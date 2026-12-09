"use client";

import { motion, useReducedMotion, type MotionValue, useTransform } from "framer-motion";
import { SITE } from "@/data/data";

const BUILDINGS = [
  [4, 46], [6, 70], [5, 52], [7, 90], [5, 60], [8, 110], [6, 74], [5, 48], [7, 96], [6, 64], [5, 80], [8, 120], [6, 58], [5, 72], [7, 100], [5, 50],
] as const;

function Wheel({ size = 34 }: { size?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="relative block rounded-full border-[5px] border-slate-300 bg-(--color-char)"
      style={{ width: size, height: size }}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
    >
      <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-slate-400" />
      <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-slate-400" />
    </motion.span>
  );
}

function Bus() {
  return (
    <div className="relative w-[250px] sm:w-[340px] lg:w-[400px]">
      <div className="relative rounded-xl rounded-br-3xl border-2 border-(--color-char) bg-(--color-amber) p-1.5 shadow-[4px_4px_0_#15130f]">
        <div className="flex gap-1 pb-1">
          {[0, 1, 2, 3, 4].map((n) => <span key={n} className="h-3.5 flex-1 rounded-sm bg-(--color-char)/80 sm:h-5" />)}
          <span className="h-3.5 w-9 rounded-tr-xl bg-(--color-sky)/70 sm:h-5 sm:w-12" />
        </div>
        <div className="flex items-center justify-between rounded-md bg-(--color-flame) px-3 py-1.5 font-(family-name:--font-display) font-black uppercase leading-none text-(--color-white) sm:py-2.5">
          <span className="text-lg sm:text-3xl">Your ad here</span>
          <span className="text-xs text-(--color-char) sm:text-lg">{SITE.phone}</span>
        </div>
        <div className="h-3 sm:h-4" />
      </div>
      <div className="absolute -bottom-3 left-[14%]"><Wheel /></div>
      <div className="absolute -bottom-3 right-[16%]"><Wheel /></div>
    </div>
  );
}

function Auto() {
  return (
    <div className="relative w-[120px] sm:w-[160px]">
      <div className="rounded-t-[1.6rem] border-2 border-(--color-char) bg-(--color-char) px-1.5 pt-1.5 shadow-[3px_3px_0_#15130f]">
        <div className="grid h-9 place-items-center rounded-t-2xl bg-(--color-flame) font-(family-name:--font-display) text-sm font-black uppercase leading-none text-(--color-white) sm:h-12 sm:text-lg">Book now</div>
        <div className="h-9 bg-gradient-to-b from-(--color-amber) to-yellow-500 sm:h-12" />
      </div>
      <div className="absolute -bottom-2.5 left-[10%]"><Wheel size={26} /></div>
      <div className="absolute -bottom-2.5 right-[10%]"><Wheel size={26} /></div>
    </div>
  );
}

function Metro() {
  return (
    <div className="flex w-[300px] gap-1 sm:w-[420px]">
      {[0, 1, 2].map((n) => (
        <div key={n} className="flex-1 rounded-md bg-(--color-white)/85 p-1">
          <div className="flex gap-0.5">{[0, 1, 2, 3].map((k) => <span key={k} className="h-2 flex-1 rounded-sm bg-(--color-brand)" />)}</div>
          <div className="mt-0.5 h-1.5 rounded-sm bg-(--color-flame)" />
        </div>
      ))}
    </div>
  );
}

export function RoadScene({ mx }: { mx: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const farX = useTransform(mx, [-1, 1], [14, -14]);
  const midX = useTransform(mx, [-1, 1], [30, -30]);
  const travel = (from: string, to: string, duration: number, delay = 0) =>
    reduce ? { initial: { x: "35vw" } } : { initial: { x: from }, animate: { x: to }, transition: { duration, delay, repeat: Infinity, ease: "linear" as const } };

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-[150px] sm:h-[180px]" aria-hidden>
      {/* skyline with a metro on an elevated line */}
      <motion.div style={{ x: farX }} className="absolute inset-x-[-4%] bottom-[50px] flex items-end justify-around sm:bottom-[60px]">
        {BUILDINGS.map(([w, h], i) => (
          <div key={i} className="relative rounded-t-sm bg-[#0a1fa8]/70" style={{ width: `${w}%`, height: h * 1.4 }}>
            <motion.span className="absolute inset-x-[18%] top-[14%] h-[40%] bg-[repeating-linear-gradient(0deg,#ffc800_0_3px,transparent_3px_9px)]" animate={reduce ? undefined : { opacity: [0.35, 0.9, 0.35] }} transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity, delay: (i % 5) * 0.6 }} />
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-x-0 bottom-[98px] h-1.5 bg-(--color-white)/40 sm:bottom-[120px]" />
      <motion.div className="absolute bottom-[102px] left-0 sm:bottom-[124px]" {...travel("-30vw", "110vw", 22)}><Metro /></motion.div>

      {/* road */}
      <div className="absolute inset-x-0 bottom-0 h-[56px] border-t-4 border-(--color-char) bg-[#141414] sm:h-[66px]">
        <motion.div className="absolute inset-x-0 top-1/2 h-1 bg-[repeating-linear-gradient(90deg,#ffc800_0_48px,transparent_48px_96px)] bg-[size:96px_100%]" animate={reduce ? undefined : { backgroundPositionX: ["0px", "-96px"] }} transition={{ duration: 0.9, ease: "linear", repeat: Infinity }} />
      </div>

      {/* vehicles */}
      <motion.div style={{ x: midX }} className="absolute inset-x-0 bottom-[34px] sm:bottom-[40px]">
        <motion.div className="absolute bottom-0 left-0" {...travel("-45vw", "115vw", 16)}><Bus /></motion.div>
        <motion.div className="absolute bottom-[-18px] left-0" {...travel("115vw", "-30vw", 11, 2)}><Auto /></motion.div>
      </motion.div>
    </div>
  );
}
