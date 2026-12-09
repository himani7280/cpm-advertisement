import type { Metadata } from "next";
import { Sections } from "@/components/Sections";
import { getPage } from "@/data/data";

export const metadata: Metadata = { title: getPage("portfolio").title };

export default function PortfolioPage() {
  return <Sections page="portfolio" />;
}
