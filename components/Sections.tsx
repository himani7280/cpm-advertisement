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
import { getPage, parseVariantName, type PageName } from "@/data/data";

/* Props every section receives. */
type SectionProps = { variant: string; service?: string };

/* Section name to component. */
const REGISTRY: Record<string, ComponentType<SectionProps>> = {
  BillboardHero: BillboardHero,
  Ticker: Ticker,
  StatsBand: StatsBand,
  AboutPreview: AboutPreview,
  ServicesPreview: ServicesPreview,
  FeaturedAd: FeaturedAd,
  Process: ProcessBand,
  CtaBand: CtaBand,
  PageHero: PageHero,
  AboutStory: AboutStory,
  AboutValues: AboutValues,
  Timeline: Timeline,
  ServicesGrid: ServicesGrid,
  PortfolioGrid: PortfolioGrid,
  CoverageMap: CoverageMap,
  ContactInfo: ContactSection,
  LocationMap: LocationMap,
  ThankYouNote: ThankYouNote,
};


/* Renders a page from data.json. */
export function Sections({ page, extra }: { page: PageName; extra?: Omit<SectionProps, "variant"> }) {
  return (
    <>
      {getPage(page).components.map(({ key, component }) => {
        const { section, variant } = parseVariantName(component);
        const Component = REGISTRY[section];
        if (!Component) throw new Error(`Page "${page}": no component registered for "${section}"`);
        return <Component key={key} variant={variant} {...extra} />;
      })}
    </>
  );
}
