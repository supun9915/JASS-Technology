// Single source of truth for business details: used by the Footer, Contact page, WhatsApp links and Privacy Policy.
// index.html (JSON-LD) and public/sitemap.xml repeat some of these values; update them there too.
export const site = {
  name: "Jass Technology",
  url: "https://supun9915.github.io/JASS-Technology/",
  tagline: "Powering Businesses with Smart RFID Technology",
  address: "Braliyagoda, Wahala Kananke, Imaduwa 80130, Sri Lanka",
  mapQuery: "Braliyagoda, Wahala Kananke, Imaduwa 80130, Sri Lanka",
  email: "supunsandaruwan543@gmail.com",
  phoneDisplay: "076 854 8423",
  phoneHref: "+94768548423",
  whatsapp: "94768548423",
  hours: "Mon – Sat, 9:00 AM – 6:00 PM", // TODO: confirm opening hours (not yet verified by the owner)
};

export const whatsappLink = (text = "Hello Jass Technology, I would like to enquire about RFID products.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const industries = [
  { title: "Retail & Apparel", text: "Item-level tagging for faster stock counts and fewer out-of-stocks.", icon: "shopping-bag" },
  { title: "Warehousing & Logistics", text: "Track pallets, cartons and assets through dock doors and storage.", icon: "warehouse" },
  { title: "Manufacturing", text: "Follow work-in-progress, tools and components across the line.", icon: "factory" },
  { title: "Healthcare", text: "Identify equipment, samples and supplies with traceable records.", icon: "heart-pulse" },
  { title: "Access & Identity", text: "Cards and readers for staff, visitor and campus access control.", icon: "id-card" },
  { title: "Asset Management", text: "Know where laptops, tools and fixed assets are, and who holds them.", icon: "boxes" },
] as const;

export const benefits = [
  { title: "Faster, more accurate counts", text: "Read many items at once instead of scanning one by one." },
  { title: "Real-time visibility", text: "Know what you have and where it is, without manual checks." },
  { title: "Less loss and error", text: "Reduce misplaced stock and keying mistakes." },
  { title: "Scales with you", text: "Start with a handheld and grow into fixed readers and printers." },
];
