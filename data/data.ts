import raw from "./data.json";

/* ───────── Content (data.json: site, nav, images, services, portfolio + components → variants) ───────── */

export const SITE = raw.site;
export const NAV = raw.nav;
export const SERVICES = raw.services;
export const PORTFOLIO = raw.portfolio;

type Components = typeof raw.components;
export type ComponentName = keyof Components;
type VariantOf<C extends ComponentName> = Components[C]["variants"][keyof Components[C]["variants"]];

/* getVariant("pageHero", "about") → the "about" variant of the pageHero component */
export const getVariant = <C extends ComponentName>(component: C, variant: string): VariantOf<C> => {
  const variants: Record<string, unknown> = raw.components[component].variants;
  const found = variants[variant];
  if (found === undefined) throw new Error(`Unknown variant "${variant}" for component "${component}"`);
  return found as VariantOf<C>; // the one boundary cast: names come from JSON strings
};

/* Pages are lists of sections: { key, component, variant } */
export type PageName = keyof typeof raw.pages;
export type Section = { key: string; component: string; variant: string };
export const getPage = (name: PageName) => raw.pages[name];

const IMAGE_IDS: Record<string, string> = raw.images;

/* Resolve an image key to an Unsplash URL, or a local /public path */
export const img = (key: string, w = 1600) => {
  const id = IMAGE_IDS[key] ?? IMAGE_IDS.bb1;
  if (id.startsWith("/")) return id;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
};

export const WHATSAPP = (text: string) => `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(text)}`;

/* ───────── Theme (colour tones, zones, section heading) ───────── */

/* "Poster Pop" colour system. One role per colour, reused by every component.
   Blue = Outdoor · Orange = Transit · Pink = Branding · Violet = Indoor / Pan India · Yellow = action */
export type Tone = { chip: string; solid: string; wash: string; text: string };

export const CATEGORY_TONE: Record<string, Tone> = {
  outdoor: { chip: "bg-(--color-brand) text-(--color-white)", solid: "bg-(--color-brand) text-(--color-white)", wash: "group-hover:from-(--color-brand)/90", text: "text-(--color-brand)" },
  transit: { chip: "bg-(--color-flame) text-(--color-white)", solid: "bg-(--color-flame) text-(--color-white)", wash: "group-hover:from-(--color-flame)/90", text: "text-(--color-flame)" },
  branding: { chip: "bg-(--color-pink) text-(--color-white)", solid: "bg-(--color-pink) text-(--color-white)", wash: "group-hover:from-(--color-pink)/90", text: "text-(--color-pink)" },
  reach: { chip: "bg-(--color-violet) text-(--color-white)", solid: "bg-(--color-violet) text-(--color-white)", wash: "group-hover:from-(--color-violet)/90", text: "text-(--color-violet)" },
  all: { chip: "bg-(--color-amber) text-(--color-char)", solid: "bg-(--color-amber) text-(--color-char)", wash: "group-hover:from-(--color-amber)/90", text: "text-(--color-amber)" },
};

export const PORTFOLIO_TONE: Record<string, Tone> = {
  Outdoor: CATEGORY_TONE.outdoor,
  Transit: CATEGORY_TONE.transit,
  Branding: CATEGORY_TONE.branding,
  All: CATEGORY_TONE.all,
};

/* Cycle used for numbered steps, values, stats */
export const CYCLE = [
  { solid: "bg-(--color-brand) text-(--color-white)", text: "text-(--color-brand)", light: "text-(--color-sky)" },
  { solid: "bg-(--color-flame) text-(--color-white)", text: "text-(--color-flame)", light: "text-[#ff8a4d]" },
  { solid: "bg-(--color-pink) text-(--color-white)", text: "text-(--color-pink)", light: "text-(--color-sky)" },
  { solid: "bg-(--color-violet) text-(--color-white)", text: "text-(--color-violet)", light: "text-[#ff8a4d]" },
] as const;
export const cycle = (i: number) => CYCLE[i % CYCLE.length];

/* One size for every section heading (banners excluded) */
export const SECTION_HEADING = "font-(family-name:--font-display) text-3xl font-extrabold uppercase leading-[0.98] text-(--color-white) sm:text-4xl lg:text-5xl";

/* Colour zones: sections that sit on photos redefine the palette tokens. */
export const DARK_ZONE = "[--color-ink:#040b1f] [--color-navy:#071a4a] [--color-white:#fff] [--color-silver:#dfe6f2] [--color-sky:#2fa8ff] text-(--color-silver)!";
export const BLUE_ZONE = "[--color-ink:#0a1fa8] [--color-navy:#0d2bd1] [--color-white:#fff] [--color-silver:#e6ecff] [--color-sky:#9fd8ff] text-(--color-silver)!";
