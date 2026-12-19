export type Frequency = "LF" | "HF" | "UHF";

export type Category =
  | "RFID Readers"
  | "RFID Handheld Readers"
  | "RFID Tags"
  | "RFID Cards"
  | "RFID Antennas"
  | "RFID Printers"
  | "RFID Accessories";

export const categories: { name: Category; slug: string; blurb: string }[] = [
  { name: "RFID Readers", slug: "readers", blurb: "Fixed and desktop readers for portals, dock doors and counters." },
  { name: "RFID Handheld Readers", slug: "handheld-readers", blurb: "Mobile readers and sleds for stock counts and asset audits." },
  { name: "RFID Tags", slug: "tags", blurb: "Labels, inlays and on-metal tags for items, cartons and assets." },
  { name: "RFID Cards", slug: "cards", blurb: "Proximity and smart cards for access and identification." },
  { name: "RFID Antennas", slug: "antennas", blurb: "Antennas to shape and extend your read zone." },
  { name: "RFID Printers", slug: "printers", blurb: "Print and encode RFID labels in one pass." },
  { name: "RFID Accessories", slug: "accessories", blurb: "Mounts, cables, power and the parts that complete a system." },
];

export interface Product {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: Category;
  frequency: Frequency[];
  short: string;
  description: string;
  specs: { label: string; value: string }[];
  readRange: string;
  connectivity: string[];
  compatibility: string;
  applications: string[];
  /** Demo price in USD. null = "Request a Quote". All prices are DEMO data. */
  demoPrice: number | null;
  /** Optional real photos, relative to public/ (e.g. "images/products/c72-front.jpg"). Falls back to illustrations when absent. */
  images?: string[];
  popularity: number;
  featured?: boolean;
}

const RANGE_NOTE = "Varies with tag, antenna and environment. Confirm with the manufacturer datasheet.";
const DS = "See manufacturer datasheet";

export const products: Product[] = [
  {
    id: "zebra-fx9600",
    name: "Zebra FX9600 Fixed RFID Reader",
    brand: "Zebra",
    model: "FX9600",
    category: "RFID Readers",
    frequency: ["UHF"],
    short: "Fixed UHF reader for portals, dock doors and conveyors.",
    description:
      "A fixed UHF RFID reader designed for permanent installations such as dock doors, conveyor lines and checkpoints. It connects multiple external antennas and sends tag reads to your network. Speak to us to match the right regional variant and antenna set to your site.",
    specs: [
      { label: "Type", value: "Fixed UHF RFID reader" },
      { label: "Frequency", value: "UHF (region-specific variants)" },
      { label: "Antenna connection", value: "External antenna ports" },
      { label: "Mounting", value: "Fixed / bracket mount" },
      { label: "Detailed specifications", value: DS },
    ],
    readRange: RANGE_NOTE,
    connectivity: ["Ethernet", "Network integration"],
    compatibility: "Works with external UHF antennas and standard EPC UHF tags.",
    applications: ["Dock door portals", "Conveyor tracking", "Warehouse checkpoints", "Production lines"],
    demoPrice: null,
    popularity: 92,
    featured: true,
  },
  {
    id: "zebra-rfd40",
    name: "Zebra RFD40 RFID Sled",
    brand: "Zebra",
    model: "RFD40",
    category: "RFID Handheld Readers",
    frequency: ["UHF"],
    short: "UHF RFID sled that adds RFID reading to a compatible Zebra mobile computer.",
    description:
      "A handheld UHF RFID sled that pairs with a compatible Zebra mobile computer to turn it into an RFID reader for inventory counts, item search and asset audits. We help you choose the right sled and host device combination.",
    specs: [
      { label: "Type", value: "UHF RFID sled (handheld attachment)" },
      { label: "Frequency", value: "UHF" },
      { label: "Use", value: "Inventory, item search, audits" },
      { label: "Host device", value: "Compatible Zebra mobile computer" },
      { label: "Detailed specifications", value: DS },
    ],
    readRange: RANGE_NOTE,
    connectivity: ["Connects to host mobile computer"],
    compatibility: "Compatible Zebra mobile computers only. Confirm the model with us.",
    applications: ["Retail stock counts", "Item locating", "Asset audits", "Warehouse picking checks"],
    demoPrice: null,
    popularity: 85,
    featured: true,
  },
  {
    id: "chainway-c72",
    name: "Chainway C72 UHF RFID Handheld Reader",
    brand: "Chainway",
    model: "C72",
    category: "RFID Handheld Readers",
    frequency: ["UHF"],
    short: "Android handheld with built-in UHF reader for field and warehouse work.",
    description:
      "An all-in-one Android handheld terminal with an integrated UHF RFID reader, suited to inventory, asset management and logistics tasks. Ask us for the variant that matches your region and accessories.",
    specs: [
      { label: "Type", value: "Android handheld with UHF reader" },
      { label: "Frequency", value: "UHF" },
      { label: "Form factor", value: "Pistol-grip handheld" },
      { label: "Operating system", value: "Android" },
      { label: "Detailed specifications", value: DS },
    ],
    readRange: RANGE_NOTE,
    connectivity: ["Wi-Fi", "Bluetooth", "USB"],
    compatibility: "Reads standard EPC UHF tags. Runs Android apps and SDK-based custom software.",
    applications: ["Inventory counting", "Asset tracking", "Logistics", "Field audits"],
    demoPrice: 899,
    popularity: 88,
    featured: true,
  },
  {
    id: "uhf-label-tag",
    name: "UHF RFID Adhesive Label Tags",
    brand: "Jass Select",
    model: "UHF-LBL",
    category: "RFID Tags",
    frequency: ["UHF"],
    short: "Self-adhesive UHF labels for cartons, parcels and retail items.",
    description:
      "General-purpose adhesive UHF RFID labels for cartons, parcels and items. Available in different sizes and chip options. Tell us your surface and read distance requirements and we will recommend the right label.",
    specs: [
      { label: "Type", value: "Adhesive UHF label / inlay" },
      { label: "Frequency", value: "UHF" },
      { label: "Standard", value: "EPC UHF (ISO 18000-63 family)" },
      { label: "Sizes & chips", value: "Several options, ask us" },
    ],
    readRange: RANGE_NOTE,
    connectivity: ["Passive (no battery)"],
    compatibility: "Works with standard EPC UHF readers. Printable on RFID label printers.",
    applications: ["Retail items", "Cartons and parcels", "Library and document tracking"],
    demoPrice: 0.15,
    popularity: 90,
    featured: true,
  },
  {
    id: "uhf-on-metal-tag",
    name: "UHF On-Metal Asset Tags",
    brand: "Jass Select",
    model: "UHF-MTL",
    category: "RFID Tags",
    frequency: ["UHF"],
    short: "Rugged tags designed to work when mounted on metal assets.",
    description:
      "Metal surfaces can detune ordinary RFID tags. These on-metal tags are built for tools, equipment, racks and containers. Share the asset type and mounting surface and we will confirm the right tag.",
    specs: [
      { label: "Type", value: "On-metal UHF tag" },
      { label: "Frequency", value: "UHF" },
      { label: "Mounting", value: "Adhesive or screw, depending on model" },
      { label: "Durability", value: "Model-dependent, ask us" },
    ],
    readRange: RANGE_NOTE,
    connectivity: ["Passive (no battery)"],
    compatibility: "Works with standard EPC UHF readers.",
    applications: ["IT assets", "Tools and equipment", "Racks and containers"],
    demoPrice: 1.8,
    popularity: 70,
  },
  {
    id: "hf-nfc-tag",
    name: "HF 13.56 MHz RFID / NFC Tags",
    brand: "Jass Select",
    model: "HF-TAG",
    category: "RFID Tags",
    frequency: ["HF"],
    short: "Short-range HF tags for smart packaging, libraries and authentication.",
    description:
      "High-frequency tags for short-range applications such as library items, smart packaging and product authentication. Many HF tags can also be read by NFC-enabled phones, depending on the chip.",
    specs: [
      { label: "Type", value: "HF label / tag" },
      { label: "Frequency", value: "HF 13.56 MHz" },
      { label: "Standards", value: "ISO 15693 / ISO 14443 depending on chip" },
    ],
    readRange: "Short range, typically centimetres. Depends on tag and reader.",
    connectivity: ["Passive (no battery)"],
    compatibility: "Reader must support the tag's chip type and standard.",
    applications: ["Libraries", "Smart packaging", "Authentication"],
    demoPrice: 0.3,
    popularity: 55,
  },
  {
    id: "hf-access-card",
    name: "HF 13.56 MHz Proximity Cards",
    brand: "Jass Select",
    model: "HF-CARD",
    category: "RFID Cards",
    frequency: ["HF"],
    short: "PVC smart cards for access control, attendance and ID.",
    description:
      "Standard-size PVC cards with an HF chip for access control, time and attendance, and staff or student ID. Can be printed with your artwork. Ask about chip options.",
    specs: [
      { label: "Type", value: "PVC proximity / smart card" },
      { label: "Frequency", value: "HF 13.56 MHz" },
      { label: "Size", value: "Standard card size" },
      { label: "Chip options", value: "Ask us" },
    ],
    readRange: "Short range, typically centimetres.",
    connectivity: ["Passive (no battery)"],
    compatibility: "Readers must support the card's chip type.",
    applications: ["Access control", "Attendance", "Staff and student ID", "Membership"],
    demoPrice: 0.9,
    popularity: 74,
    featured: true,
  },
  {
    id: "lf-125-card",
    name: "LF 125 kHz Proximity Cards",
    brand: "Jass Select",
    model: "LF-CARD",
    category: "RFID Cards",
    frequency: ["LF"],
    short: "Low-frequency cards for simple, established access systems.",
    description:
      "Low-frequency proximity cards used in many existing access systems. A good fit if you already run a 125 kHz reader base. Confirm your system's card format before ordering.",
    specs: [
      { label: "Type", value: "PVC proximity card" },
      { label: "Frequency", value: "LF 125 kHz" },
      { label: "Format", value: "Confirm with your access system" },
    ],
    readRange: "Short range. Depends on reader.",
    connectivity: ["Passive (no battery)"],
    compatibility: "Compatible with matching 125 kHz readers.",
    applications: ["Door access", "Time attendance", "Parking"],
    demoPrice: 0.7,
    popularity: 48,
  },
  {
    id: "uhf-circular-antenna",
    name: "UHF Circularly Polarized Antenna",
    brand: "Jass Select",
    model: "UHF-ANT-CP",
    category: "RFID Antennas",
    frequency: ["UHF"],
    short: "Circular-polarized UHF antenna that reads tags in any orientation.",
    description:
      "A circularly polarized UHF antenna suited to portals, shelves and tunnels where tag orientation varies. Used with fixed readers. Tell us the read zone you need and we will advise on the number and placement of antennas.",
    specs: [
      { label: "Type", value: "Circularly polarized UHF antenna" },
      { label: "Frequency", value: "UHF (region-specific)" },
      { label: "Connector", value: "Confirm with model" },
      { label: "Mounting", value: "Wall / pole / bracket" },
    ],
    readRange: RANGE_NOTE,
    connectivity: ["Coaxial cable to reader"],
    compatibility: "Fixed UHF readers with external antenna ports.",
    applications: ["Dock doors", "Smart shelves", "Checkpoints"],
    demoPrice: 85,
    popularity: 66,
  },
  {
    id: "zebra-zd621r",
    name: "Zebra ZD621R RFID Printer",
    brand: "Zebra",
    model: "ZD621R",
    category: "RFID Printers",
    frequency: ["UHF"],
    short: "Desktop printer that prints and encodes UHF RFID labels.",
    description:
      "A desktop thermal-transfer printer with RFID encoding, for printing and programming UHF RFID labels in one pass. Ideal for on-demand tagging of cartons, assets and retail items. Contact us to confirm the resolution and region variant.",
    specs: [
      { label: "Type", value: "Desktop thermal-transfer RFID printer" },
      { label: "RFID", value: "UHF encoding" },
      { label: "Function", value: "Print + encode labels" },
      { label: "Detailed specifications", value: DS },
    ],
    readRange: "Not applicable (encodes labels).",
    connectivity: ["USB", "Ethernet", "Other options, ask us"],
    compatibility: "Use RFID-qualified labels recommended for the printer.",
    applications: ["On-demand tagging", "Asset labelling", "Retail item labels"],
    demoPrice: null,
    popularity: 80,
    featured: true,
  },
  {
    id: "usb-desktop-reader",
    name: "USB Desktop UHF RFID Reader",
    brand: "Jass Select",
    model: "UHF-DSK",
    category: "RFID Readers",
    frequency: ["UHF"],
    short: "Plug-and-play desktop reader for counters, check-in and tag enrolment.",
    description:
      "A compact desktop UHF reader that connects to a PC over USB. Useful for enrolling tags, check-in and checkout counters, and small-scale tracking. Ask us about SDK and software support.",
    specs: [
      { label: "Type", value: "Desktop UHF reader" },
      { label: "Frequency", value: "UHF" },
      { label: "Host", value: "PC via USB" },
    ],
    readRange: "Short to medium range. Depends on model and tag.",
    connectivity: ["USB"],
    compatibility: "Windows PCs. SDK availability varies by model.",
    applications: ["Tag enrolment", "Check-in/out", "Library desks"],
    demoPrice: 210,
    popularity: 62,
  },
  {
    id: "poe-injector-mount",
    name: "Mounting Bracket & PoE Power Kit",
    brand: "Jass Select",
    model: "ACC-KIT",
    category: "RFID Accessories",
    frequency: ["UHF"],
    short: "Brackets, cabling and power accessories for fixed RFID installs.",
    description:
      "Mounting brackets, coax cables and power accessories to complete a fixed reader and antenna installation. Tell us your reader and antenna models and we will assemble the right kit.",
    specs: [
      { label: "Contents", value: "Brackets, cables, power accessories (kit varies)" },
      { label: "Use", value: "Fixed reader and antenna installs" },
    ],
    readRange: "Not applicable.",
    connectivity: ["Cables and power"],
    compatibility: "Kit is matched to your chosen reader and antenna.",
    applications: ["Dock doors", "Portals", "Wall and pole installs"],
    demoPrice: 45,
    popularity: 40,
  },
];

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort();
export const getProduct = (id: string) => products.find((p) => p.id === id);
export const categorySlug = (c: Category) => categories.find((x) => x.name === c)!.slug;
export const priceLabel = (p: Product) => (p.demoPrice === null ? "Request a Quote" : `$${p.demoPrice.toFixed(p.demoPrice < 10 ? 2 : 0)}`);
