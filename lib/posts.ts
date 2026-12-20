export type Post = {
  slug: string; title: string; excerpt: string; date: string; seo: { title: string; description: string };
  image: { src: string; alt: string }; sections: { h2: string; p: string[] }[];
  related: { slug: string; label: string };
};
const date = "2026-12-18";
export const POSTS: Post[] = [
  {
    slug: "buy-perfume-online-rawalpindi-islamabad", date, title: "Buy perfume online in Rawalpindi and Islamabad",
    excerpt: "How to order Velari Scents perfume online, pay on delivery and what to know about our delivery areas.",
    seo: { title: "Buy Perfume Online in Rawalpindi & Islamabad | Velari", description: "Buy perfume online in Rawalpindi and Islamabad from Velari Scents. Order Aura 27 or Midnight Kissed by WhatsApp or email and pay on delivery." },
    image: { src: "/images/velari-black-gold-perfume-box.webp", alt: "Velari Scents black perfume box with a diagonal gold line pattern" },
    related: { slug: "aura-27", label: "Shop Aura 27" },
    sections: [
      { h2: "Where we deliver", p: ["Velari Scents currently delivers in Rawalpindi and Islamabad only. If you live in either city, you can buy perfume online without visiting a shop."] },
      { h2: "How to order", p: ["Choose your perfume on our products page, then message us on WhatsApp or send an email enquiry. Aura 27 is our men's eau de parfum, and Midnight Kissed is our women's eau de parfum."] },
      { h2: "Pay on delivery", p: ["Cash on delivery is available on all Velari Scents products, so you pay when your order arrives."] },
      { h2: "Not sure which scent to pick?", p: ["Read our guide on how to choose a perfume, or message us and we will help you decide."] },
    ],
  },
  {
    slug: "how-to-choose-a-perfume", date, title: "How to choose a perfume",
    excerpt: "Start with the occasion, learn the three layers of notes, and test on skin before you commit.",
    seo: { title: "How to Choose a Perfume: A Simple Guide | Velari Scents", description: "Not sure how to choose a perfume? Learn to match scent to occasion, read top, heart and base notes, and test on skin before you buy." },
    image: { src: "/images/aura-27-studio-emerald-marble.webp", alt: "Aura 27 bottle and sample vial on a green marble plinth" },
    related: { slug: "aura-27", label: "See Aura 27 for men" },
    sections: [
      { h2: "Start with where you will wear it", p: ["The easiest way to choose a perfume is to begin with the occasion, not the note list. A best perfume for daily use is usually fresh and easy to live with. Office wear tends to suit lighter, cleaner scents, while evenings and special occasions can carry something deeper and warmer."] },
      { h2: "Learn the three layers of notes", p: ["Most perfumes unfold in three stages. Top notes are the first impression and fade first. Heart notes form the body of the scent. Base notes arrive last and stay the longest.", "Aura 27 is a useful example: its top notes are bergamot, lemon and green apple, its heart is lavender, geranium and a spicy accord, and its base is amber, musk and sandalwood."] },
      { h2: "Test it on your skin", p: ["A scent smells different on paper than on skin, and it changes over a few hours. If you can, try a sample vial or tester first, wear it for a day, and see how it settles before choosing a full bottle."] },
      { h2: "Check the concentration", p: ["Concentration affects how strong a perfume feels. Our guide to the difference between perfume and eau de parfum explains the common types."] },
      { h2: "Trust your own reaction", p: ["Soft or bold, floral or woody, the right perfume is the one you keep reaching for. Choose the scent you feel like yourself in."] },
    ],
  },
  {
    slug: "how-to-make-perfume-last-longer", date, title: "How to make perfume last longer",
    excerpt: "Six simple habits that help a fragrance stay with you through the day.",
    seo: { title: "How to Make Perfume Last Longer: 6 Tips | Velari Scents", description: "Want your fragrance to stay longer? Six practical tips on skin prep, pulse points, storage and more to help you make perfume last longer." },
    image: { src: "/images/midnight-kissed-studio-rose-petals.webp", alt: "Midnight Kissed bottle and sample vial among dark rose petals" },
    related: { slug: "midnight-kissed", label: "See Midnight Kissed for women" },
    sections: [
      { h2: "Apply to moisturised skin", p: ["Fragrance tends to hold better on hydrated skin than on dry skin. Apply an unscented moisturiser after your shower, then spray."] },
      { h2: "Spray on pulse points", p: ["The neck, wrists, behind the ears and the chest are warm areas where a scent opens up well. Spraying from a little distance spreads it evenly."] },
      { h2: "Don't rub your wrists together", p: ["Rubbing can break down the top notes faster. Spray, then let it dry naturally."] },
      { h2: "Choose a higher concentration", p: ["Eau de parfum usually contains more fragrance oil than eau de toilette. Read more in our guide to perfume and eau de parfum."] },
      { h2: "Store it well", p: ["Heat and light affect a perfume over time. Our guide on how to store perfumes properly shows how to protect yours."] },
      { h2: "Carry a sample vial", p: ["A small vial lets you refresh your scent later in the day without carrying a full bottle."] },
    ],
  },
  {
    slug: "perfume-vs-eau-de-parfum", date, title: "Perfume vs eau de parfum: what is the difference?",
    excerpt: "It comes down to concentration: how much fragrance oil sits in the bottle.",
    seo: { title: "Perfume vs Eau de Parfum: The Difference | Velari Scents", description: "What is the difference between perfume and eau de parfum? A clear guide to fragrance concentration, and how it affects strength and feel." },
    image: { src: "/images/aura-27-studio-with-box.webp", alt: "Aura 27 bottle in front of its black and gold box" },
    related: { slug: "aura-27", label: "See Aura 27 eau de parfum" },
    sections: [
      { h2: "It is about concentration", p: ["Perfume labels describe how much fragrance oil is blended into the liquid. Commonly cited ranges are roughly 20 to 30 percent for perfume (also called parfum or extrait), 15 to 20 percent for eau de parfum, and 5 to 15 percent for eau de toilette. Exact figures vary by brand."] },
      { h2: "What that means when you wear it", p: ["A higher concentration usually feels richer and can stay on the skin longer. A lower one often feels lighter and more airy. Neither is automatically better; it depends on the feel you want."] },
      { h2: "Where Velari fits", p: ["Both Aura 27 and Midnight Kissed are made as eau de parfum."] },
    ],
  },
  {
    slug: "how-to-store-perfumes-properly", date, title: "How to store perfumes properly",
    excerpt: "Keep heat, light and humidity away from your bottles so the scent stays true.",
    seo: { title: "How to Store Perfumes Properly | Velari Scents", description: "Learn how to store perfumes properly: where to keep them, what to avoid, and simple habits that protect your fragrance over time." },
    image: { src: "/images/velari-black-gold-perfume-box.webp", alt: "Velari Scents black perfume box with a diagonal gold line pattern" },
    related: { slug: "midnight-kissed", label: "See Midnight Kissed" },
    sections: [
      { h2: "Keep it cool and out of sunlight", p: ["Heat and direct light can change how a perfume smells over time. A drawer or wardrobe is a better home than a sunny windowsill."] },
      { h2: "Avoid the bathroom", p: ["Steam and temperature swings are hard on fragrance. Store bottles in a stable, dry room."] },
      { h2: "Keep the box and the cap on", p: ["The box shields the bottle from light, and the cap limits air contact. Put both back each time."] },
      { h2: "Do not shake the bottle", p: ["Shaking adds air to the liquid. Handle it gently and spray as normal."] },
    ],
  },
  {
    slug: "best-perfume-notes-for-summer", date, title: "Best perfume notes for summer",
    excerpt: "Citrus, green and light floral notes feel fresh in the heat. Here is how to spot them.",
    seo: { title: "Best Perfume Notes for Summer | Velari Scents", description: "Looking for the best perfume notes for summer? Explore citrus, green, aquatic and light floral notes, plus tips for wearing fragrance in the heat." },
    image: { src: "/images/aura-27-studio-smoke.webp", alt: "Aura 27 bottle and sample vial in green smoke" },
    related: { slug: "aura-27", label: "See Aura 27" },
    sections: [
      { h2: "Citrus notes", p: ["Bergamot, lemon and grapefruit open bright and clean, which many people find refreshing in warm weather."] },
      { h2: "Green and fruity notes", p: ["Green apple and herbal notes add a crisp, fresh feel. Aura 27 opens with bergamot, lemon and green apple."] },
      { h2: "Light florals and woods", p: ["Soft florals and airy woods keep a fragrance gentle rather than heavy."] },
      { h2: "Wearing fragrance in the heat", p: ["Warm skin amplifies scent, so one or two sprays often go a long way. Test a new perfume on a warm day before deciding."] },
    ],
  },
];
