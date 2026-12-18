"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-obsidian/92 backdrop-blur">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="Velari Scents home" className="shrink-0">
          <Image src="/images/velari-logo.png" alt="Velari Scents" width={692} height={236} className="h-9 w-auto" priority />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-9 text-[0.95rem] tracking-wide">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={active(n.href) ? "page" : undefined}
                  className={`border-b py-1 transition-colors ${active(n.href) ? "border-gold text-gold" : "border-transparent text-ivory/80 hover:text-gold"}`}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <button className="grid h-12 w-12 place-items-center md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-gold/20 bg-obsidian md:hidden">
          <ul className="wrap py-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined}
                  className={`block border-b border-ivory/10 py-4 text-lg ${active(n.href) ? "text-gold" : ""}`}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
