import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";
import { PRODUCTS, SITE } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about-us", "/products", ...PRODUCTS.map((p) => `/products/${p.slug}`), "/coming-soon", "/blog", ...POSTS.map((b) => `/blog/${b.slug}`), "/contact-us"];
  return paths.map((p) => ({ url: SITE.url + (p === "/" ? "" : p), lastModified: new Date() }));
}
