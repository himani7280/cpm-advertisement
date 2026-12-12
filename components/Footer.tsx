import Image from "next/image";
import Link from "next/link";
import { DARK_ZONE, NAV, SITE, getVariant } from "@/data/data";

type SocialLink = { label: string; href: string; path: string };

const SOCIALS: SocialLink[] = [
  { label: "Facebook", href: SITE.social.facebook, path: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" },
  { label: "Instagram", href: SITE.social.instagram, path: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" },
  { label: "LinkedIn", href: SITE.social.linkedin, path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" },
  { label: "YouTube", href: SITE.social.youtube, path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" },
];

const ICON_PROPS = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", className: "size-4", "aria-hidden": true } as const;

const ContactIcon = ({ kind }: { kind: "pin" | "phone" | "mail" }) => (
  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border-2 border-(--color-char) bg-(--color-amber) text-(--color-char)">
    <svg {...ICON_PROPS}>
      {kind === "pin" && <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>}
      {kind === "phone" && <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />}
      {kind === "mail" && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>}
    </svg>
  </span>
);

export function Footer({ variant = "default" }: { variant?: string }) {
  const footer = getVariant("footer", variant);
  return (
    <footer className={`${DARK_ZONE} relative overflow-hidden border-t border-(--color-white)/10 bg-gradient-to-b from-(--color-ink) to-(--color-navy)`}>
      <div className="bg-[repeating-linear-gradient(-45deg,#f2a900_0_14px,#111_14px_28px)] h-2 w-full" />
      <div className="bg-[linear-gradient(rgba(23,71,214,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(23,71,214,.1)_1px,transparent_1px)] bg-[size:56px_56px] absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 pb-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.4fr] lg:gap-14">
          <div>
            <div className="relative h-16 w-[100px]">
              <Image src="/images/logo.webp" alt={SITE.name} fill sizes="120px" className="object-contain object-left" />
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-(--color-silver)/70">{footer.blurb}</p>
            <ul className="mt-5 flex gap-2.5" aria-label="Social media">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-10 place-items-center rounded-full border-2 border-(--color-char) bg-(--color-amber) text-(--color-char) shadow-[3px_3px_0_#15130f] transition hover:-translate-y-0.5 hover:bg-(--color-flame)">
                    <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true"><path d={s.path} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-(family-name:--font-display) text-xl font-bold uppercase tracking-wide text-(--color-amber)">Pages</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-(--color-silver)/80">
              {NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-2 transition-colors hover:text-(--color-amber)">
                    <span className="h-0.5 w-3 bg-(--color-flame) transition-all group-hover:w-5" />{l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-(family-name:--font-display) text-xl font-bold uppercase tracking-wide text-(--color-amber)">Reach us</h3>
            <ul className="mt-4 space-y-4 text-sm text-(--color-silver)/80">
              <li className="flex gap-3"><ContactIcon kind="pin" /><span>{SITE.address}</span></li>
              <li className="flex gap-3"><ContactIcon kind="phone" /><a href={`tel:+${SITE.phoneIntl}`} className="self-center transition-colors hover:text-(--color-amber)">{SITE.phone}</a></li>
              <li className="flex gap-3"><ContactIcon kind="mail" /><a href={`mailto:${SITE.email}`} className="self-center break-all hover:text-(--color-amber)">{SITE.email}</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-(--color-white)/10 px-4 py-3 text-center text-xs text-(--color-silver)/60">
        <p>
          Copyright © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          <span className="mx-2 text-(--color-silver)/30">|</span>
          Powered by{" "}
          <a href="https://lestow.com" target="_blank" rel="noopener noreferrer" className="font-bold text-(--color-amber) transition-colors hover:text-(--color-white)">Lestow</a>
        </p>
        <p className="mt-1 text-[10px] text-(--color-silver)/40">
          Indoor advertising photo:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Interior_of_Westend_Mall,_Aundh,_Pune.jpg" target="_blank" rel="noopener noreferrer" className="underline">DesiBoy101</a>
          {" "}(<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY 4.0</a>)
        </p>
      </div>
    </footer>
  );
}
