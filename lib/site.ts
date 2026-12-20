export const SITE = {
  name: "Velari Scents",
  // PLACEHOLDER: replace with the real domain (set NEXT_PUBLIC_SITE_URL on the host).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.velariscents.com",
  logo: "/images/velari-logo.png",
  ogImage: "/images/og-velari-scents.jpg",
};
export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Products", href: "/products" },
  { label: "Coming Soon", href: "/coming-soon" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];
// Supplied by the business. Address and a phone-call number are still missing.
export const CONTACT = {
  emails: ["usmanmgl101@gmail.com", "awaismalik0031@gmail.com"],
  whatsapp: [
    { display: "0325-9512528", intl: "923259512528" },
    { display: "0312-3994675", intl: "923123994675" },
  ],
  address: undefined as string | undefined,
  instagram: "https://www.instagram.com/velari.scent",
  facebook: "https://www.facebook.com/share/1JvyTNQ644/",
};
export const DELIVERY_AREAS = ["Rawalpindi", "Islamabad"];
export const DELIVERY_NOTE = "We currently deliver in Rawalpindi and Islamabad only.";
export const waLink = (text = "Hello Velari Scents, I'd like to ask about your perfumes.") =>
  `https://wa.me/${CONTACT.whatsapp[0].intl}?text=${encodeURIComponent(text)}`;

export type Product = {
  slug: string; name: string; audience: string; tagline: string; summary: string; description: string[];
  price?: number; character?: string; notes?: { top: string[]; heart: string[]; base: string[] }; moments?: string[];
  card: { src: string; alt: string }; gallery: { src: string; alt: string }[]; tone: "emerald" | "oxblood";
  seo: { title: string; description: string };
};
export const PRODUCTS: Product[] = [
  {
    slug: "aura-27", name: "Aura 27", audience: "Men's Eau de Parfum", tone: "emerald",
    tagline: "Leave an impression.",
    summary: "An emerald-glass eau de parfum for men, finished with a gold chevron label.",
    description: [
      "Aura 27 is the Velari Scents eau de parfum for men, made for the man who doesn't follow and leaves a mark wherever he goes.",
      "It comes in emerald-green glass with a gold chevron label, alongside a matching sample vial and a black-and-gold box.",
    ],
    price: 3499,
    notes: { top: ["Bergamot", "Lemon", "Green Apple"], heart: ["Lavender", "Geranium", "Spicy Accord"], base: ["Amber", "Musk", "Sandalwood"] },
    moments: ["Office meetings", "Date nights", "Special occasions", "Everyday confidence"],
    card: { src: "/images/aura-27-bottle-with-sample-vial.webp", alt: "Aura 27 men's eau de parfum in emerald-green glass with a gold chevron label, next to a green sample vial" },
    gallery: [
      { src: "/images/aura-27-studio-emerald-marble.webp", alt: "Aura 27 bottle and sample vial on a green marble plinth with evergreen leaves behind" },
      { src: "/images/aura-27-mens-eau-de-parfum-bottle.webp", alt: "Front view of the Aura 27 bottle with its black cap and gold chevron label" },
      { src: "/images/aura-27-studio-with-box.webp", alt: "Aura 27 bottle in front of its black and gold gift box on a dark green set" },
      { src: "/images/aura-27-bottle-outdoor.webp", alt: "Aura 27 bottle photographed outdoors on a wooden surface with hedges behind" },
    ],
    seo: { title: "Aura 27 Men's Perfume in Pakistan | Velari Scents", description: "Aura 27 by Velari Scents: a men's eau de parfum with bergamot, lavender and amber notes, in emerald glass. See details and enquire online." },
  },
  {
    slug: "midnight-kissed", name: "Midnight Kissed", audience: "Women's Eau de Parfum", tone: "oxblood",
    tagline: "Own the night.",
    summary: "A sweet and sensual eau de parfum for women, blending juicy fruit, creamy vanilla and warm caramel.",
    description: [
      "Midnight Kissed is the Velari Scents eau de parfum for women, written for the woman who owns the night.",
      "A deliciously sweet and captivating fragrance that blends juicy fruits with creamy vanilla and warm caramel. Soft florals add elegance, while amber and musk leave a smooth, irresistible trail.",
      "It comes in warm amber glass with the same gold chevron label as the rest of the house, alongside a sample vial and a black-and-gold box.",
    ],
    price: 4000, character: "Sweet & Sensual",
    notes: { top: ["Juicy Mandarin", "Red Berries", "Pear"], heart: ["Vanilla Orchid", "Jasmine", "Sweet Caramel"], base: ["Warm Vanilla", "White Musk", "Amber", "Tonka Bean"] },
    card: { src: "/images/midnight-kissed-bottle-with-sample-vial.webp", alt: "Midnight Kissed women's eau de parfum in amber glass with a gold chevron label, next to a clear sample vial" },
    gallery: [
      { src: "/images/midnight-kissed-studio-rose-petals.webp", alt: "Midnight Kissed bottle and sample vial among dark rose petals with warm lights behind" },
      { src: "/images/midnight-kissed-womens-eau-de-parfum-bottle.webp", alt: "Front view of the Midnight Kissed bottle with its black cap and gold chevron label" },
      { src: "/images/midnight-kissed-studio-spotlight.webp", alt: "Midnight Kissed bottle lit by a warm spotlight on a dark reflective surface" },
      { src: "/images/midnight-kissed-studio-with-box.webp", alt: "Midnight Kissed bottle beside its black and gold box" },
    ],
    seo: { title: "Midnight Kissed Perfume for Women | Velari Scents", description: "Midnight Kissed by Velari Scents: a sweet, sensual women's eau de parfum with vanilla, caramel and amber notes. Rs. 4,000. Enquire online." },
  },
];
export const rs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
