import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { POSTS } from "@/lib/posts";
import { pageMeta, crumbs } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Perfume Guides and Tips for Everyday Wear | Velari Blog",
  description: "Practical perfume guides from Velari Scents: how to choose a perfume, make it last longer, store it well and understand eau de parfum.",
  path: "/blog",
});

export default function Blog() {
  return (
    <>
      <section className="wrap py-16 md:py-24">
        <h1 className="max-w-3xl text-5xl md:text-6xl">Perfume guides and tips from Velari Scents</h1>
        <p className="mt-6 max-w-2xl text-lg text-mist">Short, practical reading on choosing, wearing and caring for your fragrance.</p>
      </section>
      <section className="wrap" aria-labelledby="posts-h">
        <h2 id="posts-h" className="sr-only">All guides</h2>
        <ul className="grid gap-8 md:grid-cols-2">
          {POSTS.map((b, i) => (
            <li key={b.slug} className="group border border-gold/25 bg-coal transition-colors hover:border-gold">
              <Link href={`/blog/${b.slug}`} className="relative block aspect-[16/9] overflow-hidden" aria-label={b.title}>
                <Image src={b.image.src} alt={b.image.alt} fill sizes="(min-width:768px) 45vw, 100vw" priority={i < 2} className="object-cover" />
              </Link>
              <div className="p-6">
                <h3 className="text-3xl"><Link href={`/blog/${b.slug}`}>{b.title}</Link></h3>
                <p className="mt-3 text-mist">{b.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <JsonLd data={crumbs([["Home", "/"], ["Blog", "/blog"]])} />
    </>
  );
}
