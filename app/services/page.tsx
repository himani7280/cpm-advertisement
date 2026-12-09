import type { Metadata } from "next";
import { Sections } from "@/components/Sections";
import { getPage } from "@/data/data";

export const metadata: Metadata = { title: getPage("services").title };

export default function ServicesPage() {
  return <Sections page="services" />;
}
