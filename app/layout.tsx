import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE, CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Velari Scents | Buy Perfume Online in Rawalpindi", template: "%s" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#0b0a09" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = { "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, logo: SITE.url + SITE.logo, email: CONTACT.emails[0], sameAs: [CONTACT.instagram, CONTACT.facebook], areaServed: [{ "@type": "City", name: "Rawalpindi" }, { "@type": "City", name: "Islamabad" }] };
  const site = { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url, inLanguage: "en" };
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:text-obsidian">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={org} /><JsonLd data={site} />
      </body>
    </html>
  );
}
