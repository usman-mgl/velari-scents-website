import type { Metadata } from "next";
import { SITE } from "./site";
export function pageMeta(o: { title: string; description: string; path: string; image?: string }): Metadata {
  const img = o.image ?? SITE.ogImage;
  return {
    title: { absolute: o.title }, description: o.description,
    alternates: { canonical: o.path },
    openGraph: { title: o.title, description: o.description, url: o.path, siteName: SITE.name, locale: "en_PK", type: "website", images: [{ url: img, width: 1200, height: 630, alt: "Velari Scents eau de parfum bottles in emerald and burgundy" }] },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [img] },
  };
}
export const crumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + path })),
});
