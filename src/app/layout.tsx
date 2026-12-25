import type { Metadata, Viewport } from "next";
import { Dela_Gothic_One, JetBrains_Mono, Zen_Kaku_Gothic_New } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";

const display = Dela_Gothic_One({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Zen_Kaku_Gothic_New({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-body" });
const instrument = JetBrains_Mono({ weight: ["500", "800"], subsets: ["latin"], variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Driftway, a focus timer you have to fly", template: "%s · Driftway" },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1a2638" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${instrument.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
