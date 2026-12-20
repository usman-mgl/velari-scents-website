import Image from "next/image";
import Link from "next/link";
import { NAV, CONTACT, DELIVERY_NOTE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/20 bg-coal">
      <div className="wrap grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/images/velari-logo.png" alt="Velari Scents" width={692} height={236} className="h-10 w-auto" loading="lazy" />
          <p className="mt-5 max-w-sm text-mist">Velari Scents makes eau de parfum for those who would rather be remembered than noticed. Aura 27 for men, Midnight Kissed for women.</p>
          <p className="mt-3 text-sm text-gold">{DELIVERY_NOTE}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-xl text-gold">Explore</h2>
          <ul className="mt-4 space-y-2">
            {NAV.map((n) => <li key={n.href}><Link href={n.href} className="text-mist hover:text-ivory">{n.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="text-xl text-gold">Get in touch</h2>
          <ul className="mt-4 space-y-2 text-mist">
            {CONTACT.emails.map((e) => <li key={e}><a href={`mailto:${e}`} className="hover:text-ivory">{e}</a></li>)}
            {CONTACT.whatsapp.map((w) => <li key={w.intl}><a href={`https://wa.me/${w.intl}`} className="hover:text-ivory">WhatsApp {w.display}</a></li>)}
            <li><a href={CONTACT.instagram} rel="noopener noreferrer" target="_blank" className="hover:text-ivory">Instagram</a> · <a href={CONTACT.facebook} rel="noopener noreferrer" target="_blank" className="hover:text-ivory">Facebook</a></li>
            <li><Link href="/contact-us" className="text-ivory underline decoration-gold/60 underline-offset-4 hover:text-gold">Send an enquiry</Link></li>
          </ul>
        </div>
      </div>
      <div className="rule" />
      <p className="wrap py-6 text-sm text-mist">© {new Date().getFullYear()} Velari Scents. All rights reserved.</p>
    </footer>
  );
}
