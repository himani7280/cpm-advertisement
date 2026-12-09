import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { ScrollProgress } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { SITE } from "@/data/data";

/* Theme "Cinematic Render": warm paper, charcoal ink, brass + blueprint blue.
   Palette + fonts live here as CSS variables so globals.css only needs the Tailwind import.
   DARK_ZONE / BLUE_ZONE (data/data.ts) re-point them for sections that sit on photos. */
const THEME_VARS = "[--color-ink:#fff4dc] [--color-navy:#ffffff] [--color-white:#1b1a17] [--color-silver:#4d473d] [--color-char:#15130f] [--color-paper:#fffdf8] [--color-pink:#0a2fa8] [--color-violet:#d94400] [--color-lime:#00b86b] [--color-brand:#1244ff] [--color-sky:#1244ff] [--color-flame:#ff4d00] [--color-amber:#ffc800] [--font-display:'Barlow_Condensed','Arial_Narrow',sans-serif] [--font-body:'Manrope',system-ui,sans-serif]";
const HTML_CLASS = `${THEME_VARS} scroll-smooth overflow-x-clip selection:bg-(--color-flame) selection:text-[#fff]`;
const BODY_CLASS = "overflow-x-hidden bg-(--color-ink) bg-[radial-gradient(rgba(21,19,15,.07)_1px,transparent_1px)] bg-[size:22px_22px] font-(family-name:--font-body) text-(--color-silver) antialiased";

export const metadata: Metadata = {
  title: { default: SITE.titleDefault, template: SITE.titleTemplate },
  description: SITE.description,
  icons: { icon: "/images/logo.webp" },
};

export const viewport: Viewport = { themeColor: "#040b1f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={HTML_CLASS}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800;900&family=Manrope:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className={BODY_CLASS}>
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
