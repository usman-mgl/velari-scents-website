import JsonLd from "@/components/JsonLd";
import { MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { CONTACT, waLink } from "@/lib/site";
import { pageMeta, crumbs } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Velari Scents | Perfume Orders & Enquiries",
  description: "Contact Velari Scents on WhatsApp or email to order Aura 27 or Midnight Kissed. We deliver in Rawalpindi and Islamabad, with cash on delivery.",
  path: "/contact-us",
});

export default function Contact() {
  const rows: [string, React.ReactNode][] = [
    ["Email", <div key="e">{CONTACT.emails.map((e) => <a key={e} href={`mailto:${e}`} className="block hover:text-gold">{e}</a>)}</div>],
    ["WhatsApp", <div key="w">{CONTACT.whatsapp.map((w) => <a key={w.intl} href={`https://wa.me/${w.intl}`} className="block hover:text-gold">{w.display}</a>)}</div>],
    ["Address", <span key="a" className="text-mist">[Business address to be added]</span>],
    ["Instagram", <a key="i" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">@velari.scent</a>],
    ["Facebook", <a key="f" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold">Velari Scents on Facebook</a>],
    ["Delivery", <span key="d">Rawalpindi and Islamabad only. Cash on delivery available.</span>],
  ];
  return (
    <>
      <section className="wrap py-16 md:py-24">
        <h1 className="text-5xl md:text-6xl">Contact Velari Scents</h1>
        <p className="mt-6 max-w-2xl text-lg text-mist">Questions about Aura 27, Midnight Kissed or what&rsquo;s coming next? Write to us and tell us what you&rsquo;re looking for.</p>
      </section>
      <section className="wrap grid gap-14 md:grid-cols-[1.3fr_1fr]">
        <div><h2 className="mb-6 text-3xl">Send an enquiry</h2><ContactForm /></div>
        <aside aria-labelledby="det-h">
          <h2 id="det-h" className="text-3xl">Business details</h2>
          <a href={waLink()} className="btn btn-solid mt-6"><MessageCircle className="h-5 w-5" aria-hidden />Chat on WhatsApp</a>
          <dl className="mt-6 divide-y divide-gold/20 border-y border-gold/20">
            {rows.map(([k, v]) => <div key={k} className="grid grid-cols-[110px_1fr] py-4"><dt className="text-gold">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <a href={waLink("Hello Velari Scents, I have a question.")} className="btn btn-solid mt-8">Message us on WhatsApp</a>
        </aside>
      </section>
      <JsonLd data={crumbs([["Home", "/"], ["Contact Us", "/contact-us"]])} />
    </>
  );
}
