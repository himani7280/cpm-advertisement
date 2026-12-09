"use client";

import { motion } from "framer-motion";
import { DARK_ZONE, SITE } from "@/data/data";

export type BookAdVariant = "landscape" | "wide" | "banner" | "portrait" | "square";

const STARS = Array.from({ length: 18 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 53) % 55, s: 0.6 + ((i * 7) % 5) / 4, d: (i % 6) * 0.4 }));

/* Illustrated cover: moonlit night, a steam train on a bridge. */
export function BookCover({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 180" className={className} aria-hidden>
      <defs>
        <linearGradient id="bkSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050b24" />
          <stop offset=".6" stopColor="#12306b" />
          <stop offset="1" stopColor="#f0a53a" />
        </linearGradient>
        <radialGradient id="bkMoon"><stop offset="0" stopColor="#fff7d6" /><stop offset="1" stopColor="#f6d77a" /></radialGradient>
      </defs>
      <rect width="120" height="180" rx="3" fill="url(#bkSky)" />
      {STARS.map((s, i) => <circle key={i} cx={s.x * 1.2} cy={s.y * 1.3} r={s.s * 0.7} fill="#fff" opacity=".85" />)}
      <circle cx="82" cy="46" r="20" fill="url(#bkMoon)" />
      <circle cx="90" cy="40" r="20" fill="#0c1f4d" opacity=".25" />
      <path d="M0 128 Q30 108 60 122 T120 112 V180 H0Z" fill="#0a1535" />
      <path d="M0 150 H120" stroke="#f0a53a" strokeWidth="1.2" opacity=".8" />
      <path d="M0 156 H120" stroke="#f0a53a" strokeWidth=".6" opacity=".6" />
      {/* train */}
      <g fill="#050b24">
        <rect x="18" y="128" width="46" height="20" rx="2" />
        <rect x="52" y="116" width="14" height="32" rx="1" />
        <rect x="22" y="118" width="7" height="10" />
        <rect x="68" y="134" width="22" height="14" rx="1" />
        <rect x="92" y="134" width="22" height="14" rx="1" />
      </g>
      <circle cx="30" cy="150" r="4" fill="#050b24" stroke="#f0a53a" strokeWidth="1" />
      <circle cx="50" cy="150" r="4" fill="#050b24" stroke="#f0a53a" strokeWidth="1" />
      <rect x="56" y="121" width="6" height="6" fill="#ffd36b" />
      <circle cx="26" cy="112" r="4" fill="#fff" opacity=".35" /><circle cx="30" cy="104" r="5.5" fill="#fff" opacity=".22" />
      <text x="60" y="22" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="800" fontSize="9" letterSpacing="3" fill="#f6d77a">A NOVEL</text>
      <text x="60" y="78" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="900" fontSize="22" fill="#fff" stroke="#050b24" strokeWidth=".4">THE MIDNIGHT</text>
      <text x="60" y="97" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="900" fontSize="22" fill="#f6d77a">TRAIN</text>
      <text x="60" y="172" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" fontSize="8" letterSpacing="2" fill="#fff">RITIKA SEN</text>
    </svg>
  );
}

function Book({ className = "" }: { className?: string }) {
  return (
    <motion.div className={`relative aspect-[2/3] [perspective:900px] ${className}`} animate={{ y: [0, -2.5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
      <div className="absolute inset-0 rounded-[3px] shadow-[2cqw_3cqw_5cqw_rgba(0,0,0,.55)] [transform:rotateY(-18deg)_rotateX(3deg)] [transform-style:preserve-3d]">
        <BookCover className="size-full rounded-[3px]" />
        <span className="absolute inset-y-0 left-0 w-[6%] rounded-l-[3px] bg-gradient-to-r from-black/50 to-transparent" />
      </div>
    </motion.div>
  );
}

export function BookAd({ variant = "landscape" }: { variant?: BookAdVariant }) {
  const portrait = variant === "portrait";
  const square = variant === "square";
  const banner = variant === "banner";
  return (
    <div className={`${DARK_ZONE} @container relative size-full overflow-hidden bg-[linear-gradient(120deg,#050b24_0%,#0f2a63_55%,#c9791f_130%)] text-(--color-white)`}>
      {STARS.map((s, i) => (
        <motion.span key={i} className="absolute rounded-full bg-(--color-white)" style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.s * 0.5}cqw`, height: `${s.s * 0.5}cqw` }} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2.5, delay: s.d, repeat: Infinity }} />
      ))}
      <div className="absolute -right-[8%] -top-[40%] size-[60%] rounded-full bg-[#f6d77a]/25 blur-2xl" />
      <div className="absolute inset-x-0 bottom-[14%] h-[1px] bg-[#f0a53a]/50" />

      {portrait || square ? (
        <div className="relative flex size-full flex-col items-center justify-between p-[7cqw] text-center">
          <p className="font-(family-name:--font-display) text-[8cqw] font-extrabold uppercase leading-[0.9]">Ek safar.<span className="block text-[#f6d77a]">Ek raaz.</span></p>
          <Book className={portrait ? "w-[58%]" : "h-[58%]"} />
          <p className="rounded-full bg-[#f6d77a] px-[4cqw] py-[1.4cqw] font-(family-name:--font-display) text-[5cqw] font-black uppercase tracking-wide text-[#050b24]">Now in bookstores</p>
        </div>
      ) : (
        <div className="relative flex size-full items-center justify-between gap-[2cqw] px-[5cqw]">
          <div className="min-w-0 flex-1">
            <span className={`mb-[1.2cqw] inline-block -skew-x-12 bg-[#f6d77a] px-[2cqw] py-[0.6cqw] font-(family-name:--font-display) font-black uppercase tracking-wider text-[#050b24] ${banner ? "text-[2cqw]" : "text-[2.6cqw]"}`}>New mystery novel</span>
            <h3 className={`font-(family-name:--font-display) font-black uppercase leading-[0.86] ${banner ? "text-[8.5cqw]" : variant === "wide" ? "text-[9.5cqw]" : "text-[11cqw]"}`}>
              EK SAFAR. <span className="block text-[#f6d77a]">EK RAAZ.</span>
            </h3>
            {!banner && <p className="mt-[1.5cqw] text-[2.6cqw] font-semibold opacity-90">The Midnight Train · Ritika Sen</p>}
          </div>
          <Book className={`shrink-0 ${banner ? "h-[92%]" : variant === "wide" ? "h-[88%]" : "h-[80%]"}`} />
        </div>
      )}

      {!banner && (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/45 px-[3cqw] py-[0.6cqw] font-(family-name:--font-display) text-[2cqw] font-bold uppercase tracking-wider backdrop-blur-sm max-md:text-[2.6cqw]">
          <span className="opacity-80">Sample campaign · by CPM Advertising</span>
          <span className="text-[#f6d77a]">{SITE.phone}</span>
        </div>
      )}
    </div>
  );
}
