import type { ComponentType } from "react";
import { AboutPreview } from "./AboutPreview";
import { AboutStory } from "./AboutStory";
import { AboutValues } from "./AboutValues";
import { BillboardHero } from "./BillboardHero";
import { ContactSection } from "./ContactSection";
import { CoverageMap } from "./CoverageMap";
import { CtaBand } from "./CtaBand";
import { FeaturedAd } from "./FeaturedAd";
import { LocationMap } from "./LocationMap";
import { PageHero } from "./PageHero";
import { PortfolioGrid } from "./PortfolioGrid";
import { ProcessBand } from "./ProcessBand";
import { ServicesGrid } from "./ServicesGrid";
import { ServicesPreview } from "./ServicesPreview";
import { StatsBand } from "./StatsBand";
import { ThankYouNote } from "./ThankYouNote";
import { Ticker } from "./Ticker";
import { Timeline } from "./Timeline";
import { getPage, type ComponentName, type PageName } from "@/data/data";

/* Props every section can receive. Page-specific values (e.g. ?service=) travel in `extra`. */
type SectionProps = { variant: string; service?: string };

/* Component names used in data.json "pages" → the React component that renders them. */
const REGISTRY: Partial<Record<ComponentName, ComponentType<SectionProps>>> = {
  billboardHero: BillboardHero,
  ticker: Ticker,
  statsBand: StatsBand,
  aboutPreview: AboutPreview,
  servicesPreview: ServicesPreview,
  featuredAd: FeaturedAd,
  process: ProcessBand,
  ctaBand: CtaBand,
  pageHero: PageHero,
  aboutStory: AboutStory,
  aboutValues: AboutValues,
  timeline: Timeline,
  servicesGrid: ServicesGrid,
  portfolioGrid: PortfolioGrid,
  coverageMap: CoverageMap,
  contactInfo: ContactSection,
  locationMap: LocationMap,
  thankYouNote: ThankYouNote,
};

const isComponentName = (name: string): name is ComponentName => name in REGISTRY;

/* Renders a page from data.json: each section = { key, component, variant }. */
export function Sections({ page, extra }: { page: PageName; extra?: Omit<SectionProps, "variant"> }) {
  return (
    <>
      {getPage(page).sections.map(({ key, component, variant }) => {
        const Component = isComponentName(component) ? REGISTRY[component] : undefined;
        if (!Component) throw new Error(`Page "${page}": no component registered for "${component}"`);
        return <Component key={key} variant={variant} {...extra} />;
      })}
    </>
  );
}
