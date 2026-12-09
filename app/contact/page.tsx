import type { Metadata } from "next";
import { Sections } from "@/components/Sections";
import { getPage } from "@/data/data";

export const metadata: Metadata = { title: getPage("contact").title };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return <Sections page="contact" extra={{ service }} />;
}
