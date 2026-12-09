"use client";

import { motion } from "framer-motion";
import { SITE, WHATSAPP } from "@/data/data";
import { PulseRing } from "./Motion";

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <motion.a
        href={WHATSAPP("Hi CPM Advertising, I want to enquire about advertising.")}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp us"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-(--color-white) shadow-xl shadow-black/40"
      >
        <PulseRing className="absolute inset-0 rounded-full bg-[#25D366]" />
        <svg viewBox="0 0 24 24" className="relative size-7 fill-current"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z" /></svg>
      </motion.a>
      <motion.a
        href={`tel:+${SITE.phoneIntl}`}
        aria-label="Call us"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.4, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-(--color-amber) to-(--color-flame) text-(--color-char) shadow-xl shadow-black/40"
      >
        <svg viewBox="0 0 24 24" className="size-6 fill-current"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1Z" /></svg>
      </motion.a>
    </div>
  );
}
