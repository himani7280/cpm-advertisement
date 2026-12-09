import type { Metadata } from "next";
import { Sections } from "@/components/Sections";
import { getPage } from "@/data/data";
 
export const metadata: Metadata = { title: getPage("thankYou").title, robots: { index: false } };

export default function ThankYouPage() {
  return <Sections page="thankYou" />;
}
