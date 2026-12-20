import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import { PRODUCTS, SITE } from "@/lib/site";
import { pageMeta, crumbs } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Luxury Perfumes in Pakistan | Velari Scents Collection",
  description: "Browse Velari Scents luxury perfumes: Aura 27 for men and Midnight Kissed for women. Cash on delivery in Rawalpindi and Islamabad.",
  path: "/products",
});

export default function Products() {
  const list = { "@context": "https://schema.org", "@type": "ItemList", itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}/products/${p.slug}`, name: p.name })) };
  return (
    <>
      <section className="wrap py-16 md:py-24">
        <h1 className="max-w-3xl text-5xl md:text-6xl">Luxury perfumes in Pakistan, from Velari Scents</h1>
        <p className="mt-6 max-w-2xl text-lg text-mist">Two eau de parfums, one for men and one for women. Open a product to see its details, then order on WhatsApp or by email. We deliver in Rawalpindi and Islamabad only, with cash on delivery.</p>
      </section>
      <section className="wrap" aria-labelledby="all-h">
        <h2 id="all-h" className="sr-only">All perfumes</h2>
        <div className="grid gap-8 md:grid-cols-2">
          {PRODUCTS.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 2} />)}
        </div>
      </section>
      <section className="wrap mt-20 border border-gold/25 p-8 text-center">
        <h2 className="text-3xl">Not sure which scent suits you?</h2>
        <p className="mx-auto mt-3 max-w-xl text-mist">Our guides cover how to choose a perfume, make it last and store it well.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4"><Link href="/blog/how-to-choose-a-perfume" className="btn">How to choose a perfume</Link><Link href="/coming-soon" className="btn">Gift sets, travel sizes &amp; testers: coming soon</Link></div>
      </section>
      <JsonLd data={crumbs([["Home", "/"], ["Products", "/products"]])} /><JsonLd data={list} />
    </>
  );
}
