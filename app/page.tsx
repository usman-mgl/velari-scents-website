import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Droplet, Package, Truck } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import { PRODUCTS } from "@/lib/site";
import { POSTS } from "@/lib/posts";
import { pageMeta, crumbs } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Velari Scents | Buy Perfume Online in Rawalpindi",
  description: "Order Velari Scents eau de parfum online in Rawalpindi and Islamabad: Aura 27 for men and Midnight Kissed for women. Cash on delivery available.",
  path: "/",
});

const panels = [
  { p: PRODUCTS[0], img: "/images/aura-27-studio-smoke.webp", alt: "Aura 27 men's eau de parfum bottle and sample vial in green smoke", bg: "from-emerald" },
  { p: PRODUCTS[1], img: "/images/midnight-kissed-studio-spotlight.webp", alt: "Midnight Kissed women's eau de parfum bottle lit by a warm spotlight", bg: "from-oxblood" },
];

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-h" className="relative">
        <div className="grid md:grid-cols-2">
          {panels.map(({ p, img, alt }, i) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="group relative block min-h-[420px] overflow-hidden md:min-h-[640px]" aria-label={`${p.name}, ${p.audience}`}>
              <Image src={img} alt={alt} fill priority={i === 0} sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/30" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                <p className="text-gold">{p.audience}</p>
                <p className="mt-1 font-display text-5xl md:text-6xl">{p.name}</p>
                <p className="mt-2 inline-flex items-center gap-2 text-ivory/85">{p.tagline} <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" aria-hidden /></p>
              </div>
            </Link>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center px-6 pt-10 md:pt-14">
          <h1 id="hero-h" className="max-w-3xl text-center text-4xl drop-shadow-[0_2px_20px_rgba(0,0,0,.8)] md:text-6xl">Perfume online in Rawalpindi and Islamabad, worn like a signature</h1>
        </div>
      </section>

      <section className="wrap py-20 md:py-28" aria-labelledby="intro-h">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-end">
          <h2 id="intro-h" className="text-4xl md:text-5xl">Velari is not worn. It&rsquo;s felt.</h2>
          <div>
            <p className="max-w-xl text-lg text-mist">Velari Scents is a fragrance house built around two eau de parfums: Aura 27 for men and Midnight Kissed for women. Each has its own character, and both share the gold chevron that marks the house.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/products" className="btn btn-solid">Shop the collection</Link>
              <Link href="/about-us" className="btn">About Velari Scents</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="feat-h">
        <h2 id="feat-h" className="text-4xl md:text-5xl">Featured perfumes</h2>
        <div className="rule mt-6" />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {PRODUCTS.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="wrap mt-24" aria-labelledby="why-h">
        <h2 id="why-h" className="text-4xl md:text-5xl">Why choose Velari Scents</h2>
        <div className="mt-10 grid gap-px bg-gold/25 md:grid-cols-3">
          {[
            { i: Package, t: "Dressed for gifting", d: "Every bottle is shown with a matching sample vial and a black-and-gold box with a gold line pattern." },
            { i: Droplet, t: "Two distinct signatures", d: "Aura 27 is built on bergamot, lavender and amber. Midnight Kissed is its warm, burgundy counterpart for women." },
            { i: Truck, t: "Cash on delivery", d: "Order Aura 27 or Midnight Kissed by WhatsApp or email and pay when it is delivered. We deliver in Rawalpindi and Islamabad only." },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="bg-obsidian p-8">
              <Icon className="h-7 w-7 text-gold" strokeWidth={1.25} aria-hidden />
              <h3 className="mt-5 text-2xl">{t}</h3>
              <p className="mt-3 text-mist">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 bg-coal" aria-labelledby="vel-h">
        <div className="wrap grid items-center gap-10 py-16 md:grid-cols-2">
          <div className="relative aspect-[3/4] max-h-[560px] overflow-hidden md:order-2">
            <Image src="/images/velari-black-gold-perfume-box.webp" alt="Velari Scents black perfume box with a diagonal gold line pattern" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" loading="lazy" />
          </div>
          <div>
            <h2 id="vel-h" className="text-4xl md:text-5xl">Vision. Elegance. Luxury. Aura. Reflected. Inside.</h2>
            <p className="mt-6 max-w-lg text-lg text-mist">That is how the Velari name is spelled out by the brand itself: a scent meant to reflect who you are from the inside.</p>
            <Link href="/about-us" className="btn mt-8">Read our story</Link>
          </div>
        </div>
      </section>

      <section className="wrap mt-24" aria-labelledby="blog-h">
        <h2 id="blog-h" className="text-4xl md:text-5xl">From the Velari journal</h2>
        <div className="rule mt-6" />
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {POSTS.slice(0, 3).map((b) => (
            <li key={b.slug} className="border border-gold/25 p-6 transition-colors hover:border-gold">
              <h3 className="text-2xl"><Link href={`/blog/${b.slug}`}>{b.title}</Link></h3>
              <p className="mt-3 text-mist">{b.excerpt}</p>
            </li>
          ))}
        </ul>
        <Link href="/blog" className="btn mt-8">Read all guides</Link>
      </section>
      <JsonLd data={crumbs([["Home", "/"]])} />
    </>
  );
}
