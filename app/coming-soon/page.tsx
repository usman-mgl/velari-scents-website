import Link from "next/link";
import ComingSoonCard, { Collection } from "@/components/ComingSoonCard";
import JsonLd from "@/components/JsonLd";
import { pageMeta, crumbs } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Perfume Gift Sets, Travel Sizes & Testers | Velari",
  description: "Velari Scents is preparing perfume gift sets, travel size perfumes and perfume testers. See the upcoming collections. Not yet available to order.",
  path: "/coming-soon",
  image: "/images/velari-perfume-gift-set.webp",
});

const items: Collection[] = [
  { name: "Travel Packs", src: "/images/velari-perfume-travel-pack.webp", pos: "center 62%",
    alt: "Open black zip travel case holding three compact perfume bottles in emerald, burgundy and amber glass",
    blurb: "Travel size perfumes made to slip into a bag, so your signature scent goes wherever you do." },
  { name: "Gift Packs", src: "/images/velari-perfume-gift-set.webp",
    alt: "Black gift box with gold line detail holding two perfume bottles, one emerald and one burgundy, with a gold ribbon",
    blurb: "Perfume gift sets presented in black and gold, made for birthdays, Eid and every occasion in between." },
  { name: "Testers", src: "/images/velari-perfume-testers-collection.webp",
    alt: "Row of six perfume tester bottles in emerald, burgundy and amber on a dark reflective surface",
    blurb: "Perfume testers for trying a scent before you commit to a full bottle." },
];

export default function ComingSoon() {
  return (
    <>
      <section className="wrap py-16 text-center md:py-24">
        <h1 className="mx-auto max-w-3xl text-5xl md:text-6xl">Perfume gift sets, travel sizes and testers are coming soon</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-mist">Velari Scents is preparing three new collections. None of them can be ordered yet, so for now, here is a first look at the concepts.</p>
      </section>
      <section className="wrap" aria-labelledby="col-h">
        <h2 id="col-h" className="sr-only">Upcoming collections</h2>
        <div className="grid gap-8 md:grid-cols-3">{items.map((c) => <ComingSoonCard key={c.name} c={c} />)}</div>
      </section>
      <section className="wrap mt-20 text-center">
        <h2 className="text-3xl">Available now</h2>
        <p className="mx-auto mt-3 max-w-xl text-mist">Meet Aura 27 and Midnight Kissed while you wait.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link href="/products" className="btn btn-solid">Shop products</Link>
          <Link href="/" className="btn">Back to home</Link>
        </div>
      </section>
      <JsonLd data={crumbs([["Home", "/"], ["Coming Soon", "/coming-soon"]])} />
    </>
  );
}
