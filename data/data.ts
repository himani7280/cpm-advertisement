import raw from "./data.json";

/* ───────── Content (data.json) ───────── */

const template = raw.Cpm;
const sections: Record<string, { variants: Record<string, unknown> }> = template.sections;
const pages = template.templateComponents["template-1"].pages;

export const SITE = raw.components.site;
export const NAV = raw.components.nav;
export const FOOTER = raw.components.footer;
export const SERVICES = template.sections.Services.variants.CpmServices1.items;
export const PORTFOLIO = template.sections.Portfolio.variants.CpmPortfolio1.items;
export const fonts = template.fonts;

type Sections = typeof template.sections;
type SectionKey = keyof Sections;
type VariantOf<S extends SectionKey> = Sections[S]["variants"][keyof Sections[S]["variants"]];
export type ComponentName = "footer" | { [K in SectionKey]: Uncapitalize<K> }[SectionKey];

const capitalize = (word: string) => word[0].toUpperCase() + word.slice(1);

/* Variant name = "Cpm" + Section + Variant ("default" becomes "1"). */
export const variantName = (component: string, variant: string) =>
  "Cpm" + capitalize(component) + (variant === "default" ? "1" : capitalize(variant));

/* getVariant("pageHero", "about") returns that variant's data. */
export function getVariant(component: "footer", variant?: string): typeof raw.components.footer;
export function getVariant<C extends ComponentName>(component: C, variant: string): VariantOf<Extract<SectionKey, Capitalize<C>>>;
export function getVariant(component: string, variant = "default"): unknown {
  if (component === "footer") return raw.components.footer;
  const found = sections[capitalize(component)]?.variants[variantName(component, variant)];
  if (found === undefined) throw new Error(`Unknown variant "${variant}" for component "${component}"`);
  return found; // checked at runtime
}

/* A page is a list of { key, component }. */
export type PageName = keyof typeof pages;
export const getPage = (name: PageName) => pages[name];

/* Variant name to { section, variant }. */
const VARIANT_INDEX = new Map(
  Object.entries(sections).flatMap(([section, { variants }]) =>
    Object.keys(variants).map((name) => {
      const rest = name.slice(3 + section.length);
      return [name, { section, variant: rest === "1" ? "default" : rest[0].toLowerCase() + rest.slice(1) }] as const;
    }),
  ),
);

export const parseVariantName = (name: string) => {
  const found = VARIANT_INDEX.get(name);
  if (!found) throw new Error(`Unknown component variant "${name}"`);
  return found;
};

const IMAGE_IDS: Record<string, string> = raw.components.images;

/* Image key to an Unsplash URL or a local path. */
export const img = (key: string, w = 1600) => {
  const id = IMAGE_IDS[key] ?? IMAGE_IDS.bb1;
  if (id.startsWith("/")) return id;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
};

export const WHATSAPP = (text: string) => `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(text)}`;

/* ───────── Theme (colour tones, zones, section heading) ───────── */

/* Colour tones per category. */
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

/* Colour cycle for steps, values and stats. */
export const CYCLE = [
  { solid: "bg-(--color-brand) text-(--color-white)", text: "text-(--color-brand)", light: "text-(--color-sky)" },
  { solid: "bg-(--color-flame) text-(--color-white)", text: "text-(--color-flame)", light: "text-[#ff8a4d]" },
  { solid: "bg-(--color-pink) text-(--color-white)", text: "text-(--color-pink)", light: "text-(--color-sky)" },
  { solid: "bg-(--color-violet) text-(--color-white)", text: "text-(--color-violet)", light: "text-[#ff8a4d]" },
] as const;
export const cycle = (i: number) => CYCLE[i % CYCLE.length];

/* Shared section heading size. */
export const SECTION_HEADING = "font-(family-name:--font-display) text-3xl font-extrabold uppercase leading-[0.98] text-(--color-white) sm:text-4xl lg:text-5xl";

/* Colour zones for sections on photos. */
export const DARK_ZONE = "[--color-ink:#040b1f] [--color-navy:#071a4a] [--color-white:#fff] [--color-silver:#dfe6f2] [--color-sky:#2fa8ff] text-(--color-silver)!";
export const BLUE_ZONE = "[--color-ink:#0a1fa8] [--color-navy:#0d2bd1] [--color-white:#fff] [--color-silver:#e6ecff] [--color-sky:#9fd8ff] text-(--color-silver)!";
