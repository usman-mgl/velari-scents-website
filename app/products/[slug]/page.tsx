import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { PRODUCTS, SITE, rs, waLink, DELIVERY_NOTE } from "@/lib/site";
import { pageMeta, crumbs } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
const find = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.seo.title, description: p.seo.description, path: `/products/${p.slug}`, image: SITE.ogImage });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  if (!p) notFound();
  const url = `${SITE.url}/products/${p.slug}`;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org", "@type": "Product", name: `${p.name} ${p.audience}`, description: p.summary,
    brand: { "@type": "Brand", name: SITE.name }, image: p.gallery.map((g) => SITE.url + g.src), url,
  };
  // Price comes from Velari's own Aura 27 promo graphic; confirm before launch. No ratings or availability are claimed.
  if (p.price) schema.offers = { "@type": "Offer", price: p.price, priceCurrency: "PKR", url };
  const [hero, ...rest] = p.gallery;
  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap pt-8 text-sm text-mist">
        <Link href="/" className="hover:text-gold">Home</Link> / <Link href="/products" className="hover:text-gold">Products</Link> / <span className="text-ivory">{p.name}</span>
      </nav>
      <section className="wrap grid gap-10 py-10 md:grid-cols-2">
        <div className="space-y-3">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={hero.src} alt={hero.alt} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {rest.map((g) => (
              <div key={g.src} className="relative aspect-square overflow-hidden"><Image src={g.src} alt={g.alt} fill sizes="20vw" className="object-cover" loading="lazy" /></div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-gold">{p.audience}</p>
          <h1 className="mt-2 text-5xl md:text-6xl">{p.name}</h1>
          <p className="mt-3 font-display text-2xl italic text-mist">{p.tagline}</p>
          <p className="mt-6 text-2xl">{p.price ? rs(p.price) : <span className="text-mist">Price to be confirmed</span>}</p>
          <div className="mt-6 space-y-4 text-lg text-mist">{p.description.map((d) => <p key={d}>{d}</p>)}</div>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={waLink(`Hello Velari Scents, I'd like to order ${p.name}.`)} className="btn btn-solid">Order on WhatsApp</a>
            <Link href="/contact-us" className="btn">Email enquiry</Link>
            <Link href="/products" className="btn">All products</Link>
          </div>
          <p className="mt-4 text-sm text-mist">Cash on delivery available. {DELIVERY_NOTE}</p>
        </div>
      </section>

      {(p.notes || p.character) && (
        <section className="wrap py-10" aria-labelledby="notes-h">
          <h2 id="notes-h" className="text-4xl">Fragrance notes</h2>
          {p.character && <p className="mt-4 text-lg text-mist">Scent character: <span className="text-ivory">{p.character}</span></p>}
          {p.notes ? (
            <dl className="mt-6 grid gap-px bg-gold/25 md:grid-cols-3">
              {([["Top notes", p.notes.top], ["Heart notes", p.notes.heart], ["Base notes", p.notes.base]] as const).map(([t, n]) => (
                <div key={t} className="bg-obsidian p-6"><dt className="font-display text-2xl text-gold">{t}</dt><dd className="mt-2 text-lg text-mist">{n.join(", ")}</dd></div>
              ))}
            </dl>
          ) : (
            <dl className="mt-6 grid gap-px bg-gold/25 md:grid-cols-3">
              {["Top notes", "Heart notes", "Base notes"].map((t) => (
                <div key={t} className="bg-obsidian p-6"><dt className="font-display text-2xl text-gold">{t}</dt><dd className="mt-2 text-mist">[To be supplied by Velari Scents]</dd></div>
              ))}
            </dl>
          )}
        </section>
      )}
      {p.moments && (
        <section className="wrap py-10" aria-labelledby="mom-h">
          <h2 id="mom-h" className="text-4xl">Made for powerful moments</h2>
          <ul className="mt-6 flex flex-wrap gap-3">{p.moments.map((m) => <li key={m} className="border border-gold/30 px-4 py-2">{m}</li>)}</ul>
        </section>
      )}
      <section className="wrap py-10" aria-labelledby="spec-h">
        <h2 id="spec-h" className="text-4xl">Product details</h2>
        <p className="mt-4 max-w-2xl border border-dashed border-gold/50 p-4 text-mist">
          [Placeholder: {p.notes ? "bottle size and ingredients" : "bottle size and ingredients"} to be supplied by Velari Scents. None have been assumed.]
        </p>
      </section>
      <section className="wrap py-10">
        <h2 className="text-3xl">Explore more from Velari Scents</h2>
        <div className="mt-6 flex flex-wrap gap-4">
          {PRODUCTS.filter((o) => o.slug !== p.slug).map((o) => <Link key={o.slug} href={`/products/${o.slug}`} className="btn">{o.name}, {o.audience}</Link>)}
          <Link href="/about-us" className="btn">About Velari Scents</Link>
        </div>
      </section>
      <JsonLd data={schema} /><JsonLd data={crumbs([["Home", "/"], ["Products", "/products"], [p.name, `/products/${p.slug}`]])} />
    </>
  );
}
