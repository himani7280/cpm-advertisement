"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { DARK_ZONE, SITE, getVariant } from "@/data/data";

const THEMES: Record<string, { bg: string; text: string; accent: string; pill: string }> = {
  flame: { bg: "bg-[linear-gradient(135deg,#ff3d00_0%,#ff7a00_55%,#ffc21a_100%)]", text: "text-(--color-white)", accent: "text-(--color-navy)", pill: "bg-(--color-navy) text-(--color-white)" },
  blue: { bg: "bg-[linear-gradient(135deg,#040b1f_0%,#0a3fd6_70%,#2fa8ff_100%)]", text: "text-(--color-white)", accent: "text-(--color-amber)", pill: "bg-(--color-flame) text-(--color-char)" },
  silver: { bg: "bg-[linear-gradient(135deg,#ffffff_0%,#dfe6f2_60%,#aebbd3_100%)]", text: "text-(--color-navy)", accent: "text-(--color-flame)", pill: "bg-(--color-brand) text-(--color-white)" },
};

/* Scales with its container via container-query units, so it fits a billboard or a phone. */
export function AdCreative({ variant }: { variant: string }) {
  const ad = getVariant("adCreative", variant);
  const t = THEMES[variant] ?? THEMES.flame;
  return (
    <div className={`${DARK_ZONE} @container relative size-full overflow-hidden ${t.bg} ${t.text}`}>
      {/* decorative shapes */}
      <div className="absolute -right-[12%] -top-[30%] size-[75%] rounded-full bg-(--color-white)/15" />
      <div className="absolute -bottom-[40%] right-[10%] size-[70%] rounded-full bg-black/10" />
      <div className="absolute inset-y-0 right-[22%] w-[6%] -skew-x-[18deg] bg-(--color-white)/15" />
      <div className="absolute inset-y-0 right-[12%] w-[2.5%] -skew-x-[18deg] bg-(--color-white)/25" />
      <div className="bg-[radial-gradient(rgba(255,255,255,.22)_1px,transparent_1.4px)] bg-[size:5px_5px] mix-blend-overlay absolute inset-0 opacity-70" />

      <div className="relative flex size-full flex-col justify-between p-[5cqw]">
        <div className="flex items-start justify-between gap-[3cqw]">
          <span className={`inline-block -skew-x-12 px-[2.4cqw] py-[0.8cqw] font-(family-name:--font-display) text-[3cqw] font-bold uppercase tracking-wider ${t.pill}`}>{ad.kicker}</span>
          <div className="relative h-[11cqw] w-[13.5cqw] shrink-0">
            <Image src="/images/logo.webp" alt={SITE.name} fill sizes="120px" className="object-contain drop-shadow-lg" />
          </div>
        </div>

        <div>
          <h3 className="font-(family-name:--font-display) text-[12.5cqw] font-black uppercase leading-[0.86] [text-shadow:0_.4cqw_0_rgba(0,0,0,.12)]">
            {ad.headline[0]}
            <span className={`block ${t.accent}`}>{ad.headline[1]}</span>
          </h3>
          <p className="mt-[2cqw] max-w-[62%] text-[3.1cqw] font-semibold leading-snug opacity-90">{ad.sub}</p>
        </div>

        <div className="flex items-end justify-between gap-[3cqw]">
          <div className="flex items-center gap-[2cqw]">
            <span className={`rounded-full px-[3cqw] py-[1.3cqw] font-(family-name:--font-display) text-[3.6cqw] font-extrabold uppercase tracking-wide ${t.pill}`}>{ad.cta} →</span>
            <span className="font-(family-name:--font-display) text-[4.2cqw] font-extrabold tracking-wide">{SITE.phone}</span>
          </div>
          <motion.span
            animate={{ rotate: [-8, -4, -8], scale: [1, 1.06, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="grid size-[14cqw] shrink-0 place-items-center rounded-full bg-(--color-ink) text-center font-(family-name:--font-display) text-[2.8cqw] font-black uppercase leading-none text-(--color-amber) shadow-xl"
          >
            {ad.badge}
          </motion.span>
        </div>
      </div>

      {/* light sweep */}
      <motion.div aria-hidden className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-[20deg] bg-(--color-white)/25 blur-md" animate={{ left: ["-35%", "130%"] }} transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }} />
    </div>
  );
}
