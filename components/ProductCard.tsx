import Image from "next/image";
import Link from "next/link";
import { Product, rs } from "@/lib/site";

export default function ProductCard({ p, priority = false }: { p: Product; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col border border-gold/25 bg-coal transition-colors hover:border-gold">
      <Link href={`/products/${p.slug}`} className="relative block aspect-[3/4] overflow-hidden" aria-label={`${p.name}, ${p.audience}`}>
        <Image src={p.card.src} alt={p.card.alt} fill sizes="(min-width:768px) 45vw, 100vw" priority={priority} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-gold">{p.audience}</p>
        <h3 className="mt-1 text-4xl"><Link href={`/products/${p.slug}`}>{p.name}</Link></h3>
        <p className="mt-3 text-mist">{p.summary}</p>
        <p className="mt-4 text-lg">{p.price ? rs(p.price) : <span className="text-mist">Price to be confirmed</span>}</p>
        <div className="mt-6 flex flex-wrap gap-3 pt-2">
          <Link href={`/products/${p.slug}`} className="btn btn-solid">View details</Link>
          <Link href="/contact-us" className="btn">Enquire</Link>
        </div>
      </div>
    </article>
  );
}
