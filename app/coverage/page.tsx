import type { Metadata } from "next";
import { Sections } from "@/components/Sections";
import { getPage } from "@/data/data";

export const metadata: Metadata = { title: getPage("coverage").title };

export default function CoveragePage() {
  return <Sections page="coverage" />;
}
