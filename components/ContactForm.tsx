"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, type FormEvent } from "react";
import { getVariant } from "@/data/data";

const { services } = getVariant("contactInfo", "default");

const field = "w-full min-w-0 rounded-xl border-2 border-(--color-char) bg-(--color-paper) px-4 py-2.5 text-base text-(--color-char) placeholder:text-(--color-char)/40 outline-none transition focus:-translate-y-0.5 focus:shadow-[4px_4px_0_#ff4d00]";

export function ContactForm({ service = "" }: { service?: string }) {
  const router = useRouter();

  // warm the route so the redirect after submit is instant
  useEffect(() => router.prefetch("/thank-you"), [router]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    router.push("/thank-you");
  };

  return (
    <form onSubmit={submit} className="flex h-full flex-col gap-3 rounded-3xl border-2 border-(--color-char) bg-(--color-navy) p-4 shadow-[8px_8px_0_#1244ff] sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">Your name<input required name="name" placeholder="Full name" className={field} /></label>
        <label className="grid gap-1.5 text-sm font-semibold">Phone<input required name="phone" type="tel" inputMode="tel" placeholder="10-digit mobile" className={field} /></label>
        <label className="grid gap-1.5 text-sm font-semibold">City<input name="city" placeholder="Where to advertise?" className={field} /></label>
        <label className="grid gap-1.5 text-sm font-semibold">Service
          <select name="service" defaultValue={service || services[0]} className={field}>
            {service && !services.includes(service) && <option>{service}</option>}
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>
      <label className="flex flex-1 flex-col gap-1.5 text-sm font-semibold">Campaign details<textarea name="message" rows={3} placeholder="Product, budget, duration, preferred locations…" className={`${field} min-h-20 flex-1 resize-none`} /></label>
      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} type="submit" className="rounded-xl border-2 border-(--color-char) bg-(--color-amber) py-3 text-base font-extrabold uppercase tracking-wider text-(--color-char) shadow-[5px_5px_0_#15130f]">
        Send Enquiry →
      </motion.button>
    </form>
  );
}
