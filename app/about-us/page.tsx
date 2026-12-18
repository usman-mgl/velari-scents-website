import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMeta, crumbs } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Velari Scents | Premium Signature Perfumes",
  description: "Meet Velari Scents, a fragrance house making premium signature perfumes that reflect who you are. Discover our philosophy, values and two eau de parfums.",
  path: "/about-us",
});

const values = [
  ["Vision", "A clear idea of the person each scent is made for."],
  ["Elegance", "Restraint in the bottle, the label and the box."],
  ["Luxury", "Premium presentation, from first look to last spray."],
  ["Aura", "A presence that lingers in the memory."],
  ["Reflected Inside", "A fragrance that shows who you are, not what you wear."],
];

export default function About() {
  return (
    <>
      <section className="wrap grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <h1 className="text-5xl md:text-6xl">About Velari Scents</h1>
          <p className="mt-6 max-w-lg text-lg text-mist">Velari Scents makes premium signature perfumes for people who would rather be remembered than noticed. Today the house has two eau de parfums: Aura 27 for men and Midnight Kissed for women.</p>
          <Link href="/products" className="btn btn-solid mt-8">Explore our perfumes</Link>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src="/images/aura-27-studio-with-box.webp" alt="Aura 27 bottle in front of its black and gold Velari box" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="wrap grid gap-10 py-10 md:grid-cols-[1fr_1.3fr]" aria-labelledby="story-h">
        <h2 id="story-h" className="text-4xl">Our story</h2>
        <div className="space-y-5 text-lg text-mist">
          <p>Velari describes itself as the result of years of work, failures, doubt and belief. In the brand&rsquo;s own words, it isn&rsquo;t just a product but a blend of emotions, and what is created with heart never fades.</p>
          <p className="border border-dashed border-gold/50 p-4 text-base">[Placeholder: founder name, founding year and the full Velari Scents story to be supplied by the business. Nothing here has been invented.]</p>
        </div>
      </section>

      <section className="wrap py-14" aria-labelledby="phil-h">
        <div className="rule" />
        <h2 id="phil-h" className="mt-10 text-4xl md:text-5xl">Our philosophy: Velari is not worn. It&rsquo;s felt.</h2>
        <p className="mt-5 max-w-2xl text-lg text-mist">A perfume should not announce itself. It should leave an impression that stays after you have left the room. That idea shapes how each Velari scent is named, bottled and presented.</p>
      </section>

      <section className="wrap py-10" aria-labelledby="val-h">
        <h2 id="val-h" className="text-4xl">Brand values</h2>
        <dl className="mt-8 grid gap-px bg-gold/25 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(([t, d]) => (
            <div key={t} className="bg-obsidian p-6"><dt className="font-display text-2xl text-gold">{t}</dt><dd className="mt-2 text-mist">{d}</dd></div>
          ))}
        </dl>
      </section>

      <section className="wrap grid gap-10 py-16 md:grid-cols-2" aria-labelledby="diff-h">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src="/images/midnight-kissed-studio-rose-petals.webp" alt="Midnight Kissed bottle and vial among dark rose petals" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" loading="lazy" />
        </div>
        <div>
          <h2 id="diff-h" className="text-4xl">What makes Velari Scents different</h2>
          <ul className="mt-6 space-y-4 text-lg text-mist">
            <li>A focused range: two eau de parfums, each with a clear character and a named audience.</li>
            <li>One visual language: emerald or burgundy glass, a gold chevron label and a black-and-gold box.</li>
            <li>Sample vials shown with each bottle, so a scent can travel with you.</li>
          </ul>
        </div>
      </section>

      <section className="wrap py-10 text-center">
        <h2 className="text-4xl">Find your Velari</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/products" className="btn btn-solid">Explore products</Link>
          <Link href="/contact-us" className="btn">Contact Velari Scents</Link>
        </div>
      </section>
      <JsonLd data={crumbs([["Home", "/"], ["About Us", "/about-us"]])} />
    </>
  );
}
