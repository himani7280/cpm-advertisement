import { ContactForm } from "./ContactForm";
import { Reveal } from "./Motion";
import { SITE, getVariant } from "@/data/data";

/* Contact cards on the left, enquiry form on the right (equal height). */
export function ContactSection({ variant, service }: { variant: string; service?: string }) {
  const { hours } = getVariant("contactInfo", variant);
  const cards = [
    { k: "Call", v: SITE.phone, href: `tel:+${SITE.phoneIntl}` },
    { k: "Email", v: SITE.email, href: `mailto:${SITE.email}` },
    { k: "Visit", v: SITE.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}` },
    { k: "Hours", v: hours, href: undefined },
  ];
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 overflow-x-clip px-4 py-12 sm:py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-stretch lg:px-8">
      <div className="flex min-w-0 flex-col gap-3">
        {cards.map((c, i) => {
          const tone = ["bg-(--color-brand)", "bg-(--color-flame)"][i % 2];
          const body = (
            <>
              <p className={`mb-1 inline-block rounded-full border-2 border-(--color-char) px-3 py-0.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#fff] ${tone}`}>{c.k}</p>
              <p className="mt-1 text-lg font-semibold text-(--color-white) [overflow-wrap:anywhere]">{c.v}</p>
            </>
          );
          return (
            <Reveal key={c.k} delay={i * 0.08} x={-30} y={0} className="flex flex-1">
              {c.href ? <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex w-full flex-col items-start justify-center rounded-2xl border-2 border-(--color-char) bg-(--color-navy) p-4 shadow-[5px_5px_0_#15130f] transition hover:-translate-y-0.5">{body}</a> : <div className="flex w-full flex-col items-start justify-center rounded-2xl border-2 border-(--color-char) bg-(--color-navy) p-4 shadow-[5px_5px_0_#15130f]">{body}</div>}
            </Reveal>
          );
        })}
      </div>
      <Reveal x={30} y={0} className="h-full min-w-0"><ContactForm service={service} /></Reveal>
    </section>
  );
}
