import Image from "next/image";

export type Collection = { name: string; blurb: string; src: string; alt: string; pos?: string };

export default function ComingSoonCard({ c }: { c: Collection }) {
  return (
    <article className="flex flex-col border border-gold/25 bg-coal">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={c.src} alt={c.alt} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover" style={{ objectPosition: c.pos ?? "center" }} loading="lazy" />
        <span className="absolute left-4 top-4 border border-gold bg-obsidian/85 px-3 py-1 text-sm text-gold">Coming soon</span>
      </div>
      <div className="p-6">
        <h3 className="text-3xl">{c.name}</h3>
        <p className="mt-3 text-mist">{c.blurb}</p>
        <p className="mt-4 text-sm text-gold">Not yet available to order</p>
      </div>
    </article>
  );
}
