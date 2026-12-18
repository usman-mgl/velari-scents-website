import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { POSTS } from "@/lib/posts";
import { SITE } from "@/lib/site";
import { pageMeta, crumbs } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((b) => ({ slug: b.slug }));
const find = (s: string) => POSTS.find((b) => b.slug === s);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const b = find((await params).slug);
  return b ? pageMeta({ title: b.seo.title, description: b.seo.description, path: `/blog/${b.slug}`, image: b.image.src }) : {};
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const b = find((await params).slug);
  if (!b) notFound();
  const article = {
    "@context": "https://schema.org", "@type": "Article", headline: b.title, description: b.seo.description,
    datePublished: b.date, dateModified: b.date, image: SITE.url + b.image.src,
    author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: SITE.url + SITE.logo } },
    mainEntityOfPage: `${SITE.url}/blog/${b.slug}`,
  };
  const more = POSTS.filter((o) => o.slug !== b.slug).slice(0, 3);
  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap pt-8 text-sm text-mist">
        <Link href="/" className="hover:text-gold">Home</Link> / <Link href="/blog" className="hover:text-gold">Blog</Link> / <span className="text-ivory">{b.title}</span>
      </nav>
      <article className="wrap max-w-3xl py-10">
        <h1 className="text-5xl md:text-6xl">{b.title}</h1>
        <p className="mt-3 text-sm text-mist"><time dateTime={b.date}>18 December 2026</time> · Velari Scents</p>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden"><Image src={b.image.src} alt={b.image.alt} fill priority sizes="(min-width:768px) 768px, 100vw" className="object-cover" /></div>
        {b.sections.map((s) => (
          <section key={s.h2} className="mt-10">
            <h2 className="text-3xl md:text-4xl">{s.h2}</h2>
            {s.p.map((t) => <p key={t} className="mt-4 text-lg leading-relaxed text-mist">{t}</p>)}
          </section>
        ))}
        <div className="mt-12 border border-gold/25 p-6">
          <h2 className="text-2xl">Explore Velari Scents</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={`/products/${b.related.slug}`} className="btn btn-solid">{b.related.label}</Link>
            <Link href="/products" className="btn">All perfumes</Link>
          </div>
        </div>
        <h2 className="mt-14 text-3xl">More guides</h2>
        <ul className="mt-4 space-y-2">{more.map((o) => <li key={o.slug}><Link href={`/blog/${o.slug}`} className="text-gold underline underline-offset-4">{o.title}</Link></li>)}</ul>
      </article>
      <JsonLd data={article} /><JsonLd data={crumbs([["Home", "/"], ["Blog", "/blog"], [b.title, `/blog/${b.slug}`]])} />
    </>
  );
}
