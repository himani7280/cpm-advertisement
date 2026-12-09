import type { Metadata } from "next";
import { Sections } from "@/components/Sections";
import { getPage } from "@/data/data";

export const metadata: Metadata = { title: getPage("about").title };

export default function AboutPage() {
  return <Sections page="about" />;
}
