import Link from "next/link";
import { Reveal } from "./Motion";
import { SITE, getVariant } from "@/data/data";

export function ThankYouNote({ variant }: { variant: string }) {
  const { message, hintStart, hintMiddle, button } = getVariant("thankYouNote", variant);
  return (
    <section className="mx-auto max-w-2xl px-4 py-12 text-center sm:px-6 sm:py-16">
      <Reveal>
        <p className="text-lg font-semibold text-(--color-white)">{message}</p>
        <p className="mt-3 text-sm text-(--color-silver)/70">{hintStart}<a href={`tel:+${SITE.phoneIntl}`} className="font-bold text-(--color-flame)">{SITE.phone}</a>{hintMiddle}<a href={`mailto:${SITE.email}`} className="break-all font-bold text-(--color-flame)">{SITE.email}</a>.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={button.href} className="rounded-full border-2 border-(--color-char) bg-(--color-amber) px-7 py-3 font-extrabold text-(--color-char) shadow-[4px_4px_0_#15130f] transition hover:-translate-y-0.5">{button.label}</Link>
        </div>
      </Reveal>
    </section>
  );
}
