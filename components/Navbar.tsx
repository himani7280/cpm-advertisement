"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/data/data";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-(--color-ink)/85 shadow-[0_10px_40px_-10px_rgba(10,63,214,.5)] backdrop-blur-xl" : "bg-(--color-ink)/95 backdrop-blur-md"}`}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-16 lg:px-8">
        <Link href="/" aria-label={`${SITE.name} home`} className="relative h-12 w-[60px] shrink-0 lg:h-14 lg:w-[70px]">
          <Image src="/images/logo.webp" alt={SITE.name} fill sizes="70px" priority className="object-contain" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} className={`relative rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors hover:text-(--color-white) ${active ? "text-(--color-white)" : "text-(--color-silver)/80"}`}>
                {active && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-(--color-amber) ring-2 ring-(--color-char)" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a href={`tel:+${SITE.phoneIntl}`} className="hidden rounded-full bg-gradient-to-r from-(--color-amber) to-(--color-flame) px-5 py-2 text-sm font-extrabold text-(--color-char) shadow-lg shadow-(--color-flame)/30 transition-transform hover:scale-105 active:scale-95 sm:block">
            Call {SITE.phone}
          </a>
          <button onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open} className="grid size-11 place-items-center rounded-full bg-(--color-white)/10 ring-1 ring-(--color-white)/15 lg:hidden">
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-(--color-white) transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-(--color-white) transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-(--color-white) transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>
    </header>

    <AnimatePresence>
      {open && (
        <>
          <motion.div key="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-x-0 bottom-0 top-14 z-40 bg-black/50 lg:hidden" aria-hidden />
          <motion.aside key="drawer" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="bg-[linear-gradient(rgba(23,71,214,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(23,71,214,.1)_1px,transparent_1px)] bg-[size:56px_56px] fixed bottom-0 left-0 top-14 z-40 flex w-[min(18rem,85vw)] flex-col justify-between border-r-2 border-(--color-char) bg-(--color-ink) px-5 pb-6 pt-4 lg:hidden" aria-label="Menu">
            <div className="flex flex-col">
              {NAV.map((l, i) => (
                <motion.div key={l.href} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i + 0.1 }}>
                  <Link href={l.href} className="flex items-baseline justify-between border-b border-(--color-white)/10 py-3 font-(family-name:--font-display) text-3xl font-bold uppercase text-(--color-white)">
                    {l.label}
                    <span className="text-sm text-(--color-flame)">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
            <a href={`tel:+${SITE.phoneIntl}`} className="rounded-2xl bg-gradient-to-r from-(--color-amber) to-(--color-flame) py-3 text-center text-base font-extrabold text-(--color-char)">
              Call {SITE.phone}
            </a>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
    </>
  );
}
