import Link from "next/link";
export const metadata = { title: "Page not found | Velari Scents", robots: { index: false } };
export default function NotFound() {
  return (
    <section className="wrap py-28 text-center">
      <h1 className="text-5xl">This page could not be found</h1>
      <p className="mt-4 text-mist">The link may be broken or the page may have moved.</p>
      <div className="mt-8 flex justify-center gap-4"><Link href="/" className="btn btn-solid">Go home</Link><Link href="/products" className="btn">View products</Link></div>
    </section>
  );
}
