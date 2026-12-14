/**
 * All copy and imagery lives here so the sections stay purely presentational.
 * Images are Unsplash stock placeholders — swap in Jenfel's own field photography
 * (especially the hero harvest shot) by replacing the URLs below.
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=${w}`;

export const images = {
  heroMain: u("photo-1524350876685-274059332603", 1400),
  heroTeff: u("photo-1574323347407-f5e1ad6d020b", 600),
  heroOilseeds: u("photo-1500937386664-56d1dfef3854", 600),
  founder: u("photo-1511537190424-bbbab87ac5eb", 1400),
  exportDesk: u("photo-1447933601403-0c6688de566e", 2000),
};

export const nav = [
  { label: "Origin", href: "#origin" },
  { label: "Products", href: "#products" },
  { label: "Our Story", href: "#story" },
  { label: "Sustainability", href: "#sustainability" },
];

export const marquee = [
  "Ethiopian Green Coffee",
  "Direct Traceability",
  "High-Altitude Arabica",
  "Sustainable Trade",
  "Teff & Oilseeds",
];

export const marqueeAlt = [
  "Yirgacheffe",
  "Sidamo",
  "Harrar",
  "Djimmah",
  "Ivory Teff",
  "White Sesame",
  "Niger Seed",
  "Chickpeas",
];

export const originChapters = [
  {
    n: "01",
    title: "High-Altitude Terrains",
    kicker: "2,100m+ microclimates",
    body: "Cherries ripen slowly on volcanic slopes above 2,100 metres, where cool nights and equatorial sun build the dense, sugar-rich beans that define Ethiopian Arabica.",
    image: u("photo-1500964757637-c85e8a162699"),
    caption: "Southern highlands · Gedeo Zone",
  },
  {
    n: "02",
    title: "Traditional Processing",
    kicker: "Natural & honey processes",
    body: "Whole cherries dry for weeks on raised African beds, hand-turned through the day. The slow ferment preserves sweet berry and jasmine notes that machines strip away.",
    image: u("photo-1447933601403-0c6688de566e"),
    caption: "Raised drying beds · 18–24 days",
  },
  {
    n: "03",
    title: "Unrivaled Flavor Profiles",
    kicker: "Citrus · lavender · wine",
    body: "Bright bergamot and lavender from Yirgacheffe, tea-like clarity from Sidamo, and the blueberry-wine depth of a sun-dried Harrar. Every lot is cupped before it ships.",
    image: u("photo-1442550528053-c431ecb55509"),
    caption: "Cupping table · SCA 85+",
  },
  {
    n: "04",
    title: "Cultural Elegance",
    kicker: "Jebena Buna ceremony",
    body: "In Ethiopia coffee is hospitality: roasted over charcoal, brewed in a clay jebena and served in three rounds. We carry that respect into every export contract.",
    image: u("photo-1498804103079-a6351b050096"),
    caption: "Abol · Tona · Baraka",
  },
];

export type Category = "all" | "coffee" | "teff" | "oilseeds";

export const categories: { id: Category; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "coffee", label: "Green Coffee Beans" },
  { id: "teff", label: "Teff & Grains" },
  { id: "oilseeds", label: "Oilseeds & Pulses" },
];

export type Product = {
  id: string;
  index: string;
  category: Exclude<Category, "all">;
  title: string;
  italic: string;
  blurb: string;
  image: string;
  tags: string[];
  size: "lg" | "wide" | "sm";
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    id: "coffee",
    index: "01",
    category: "coffee",
    title: "Specialty",
    italic: "Coffee",
    blurb: "Washed and natural Arabica from Ethiopia’s most celebrated origins, graded and cupped at source.",
    image: u("photo-1587734195503-904fca47e0e9", 1400),
    tags: ["Yirgacheffe", "Sidamo", "Harrar", "Djimmah"],
    size: "lg",
    specs: [
      { label: "Grades", value: "Grade 1 – Grade 4" },
      { label: "Process", value: "Natural · Washed · Honey" },
      { label: "Cupping", value: "SCA 85+ on specialty lots" },
      { label: "Altitude", value: "1,800 – 2,300 m" },
      { label: "Packing", value: "60 kg jute + GrainPro liner" },
      { label: "MOQ", value: "1 × 20' FCL (320 bags)" },
    ],
  },
  {
    id: "coffee-commercial",
    index: "01b",
    category: "coffee",
    title: "Commercial",
    italic: "Arabica",
    blurb: "Consistent, traceable exchange-grade lots for roasters building year-round blends.",
    image: u("photo-1580933073521-dc49ac0d4e6a", 1000),
    tags: ["Djimmah", "Limu", "Grade 3–5"],
    size: "sm",
    specs: [
      { label: "Grades", value: "Grade 3 – Grade 5" },
      { label: "Process", value: "Natural · Washed" },
      { label: "Screen", value: "14+" },
      { label: "Packing", value: "60 kg jute bags" },
    ],
  },
  {
    id: "teff",
    index: "02",
    category: "teff",
    title: "Ancient",
    italic: "Teff",
    blurb: "Naturally gluten-free ivory and brown teff, as whole grain or stone-milled flour.",
    image: u("photo-1574323347407-f5e1ad6d020b", 1200),
    tags: ["Ivory", "Brown", "Flour", "Whole grain"],
    size: "sm",
    specs: [
      { label: "Varieties", value: "Magna ivory · Red/brown" },
      { label: "Form", value: "Whole grain · Stone-milled flour" },
      { label: "Purity", value: "99.5% min · Gluten-free" },
      { label: "Packing", value: "25 / 50 kg PP bags or retail" },
    ],
  },
  {
    id: "oilseeds",
    index: "03",
    category: "oilseeds",
    title: "Organic Oilseeds",
    italic: "& Pulses",
    blurb: "Humera sesame, niger seed and cleaned pulses for food processors and importers.",
    image: u("photo-1500937386664-56d1dfef3854", 1200),
    tags: ["Sesame", "Niger seed", "Chickpeas", "Lentils", "Horse beans"],
    size: "wide",
    specs: [
      { label: "Sesame", value: "Humera / Wollega · 99/1 · 98/2" },
      { label: "Niger seed", value: "99% purity · bird-feed & oil grade" },
      { label: "Pulses", value: "Kabuli & desi chickpea, red lentil, faba" },
      { label: "Packing", value: "50 kg PP bags" },
    ],
  },
];

export const stats = [
  { value: 2022, suffix: "", label: "Founded", note: "August, Addis Ababa" },
  { value: 3, suffix: "", label: "Global Regions", note: "Europe · Middle East · Asia" },
  { value: 100, suffix: "%", label: "Traceable", note: "Cooperative-level lots" },
  { value: 0, suffix: "", label: "Fair Compensation", note: "Direct-to-farm premiums", text: "Fair" },
];

export const sustainability = [
  {
    n: "01",
    title: "Empowering Ethiopian Women",
    short: "Women-led harvesting & processing",
    body: "Women carry most of the picking and sorting work in Ethiopian coffee. We prioritise women-led washing stations and sorting crews, with premiums paid directly to them and training in quality grading.",
    image: u("photo-1625246333195-78d9c38ad449", 1200),
    points: ["Women-led sorting crews", "Direct premium payments", "Quality-grading training"],
  },
  {
    n: "02",
    title: "Fair Trade Partnerships",
    short: "Direct-to-farm premiums",
    body: "By buying from cooperatives and unions rather than layered intermediaries, more of every contract reaches the household that grew it — and buyers know exactly whose lot they are roasting.",
    image: u("photo-1495474472287-4d71bcdd2085", 1200),
    points: ["Cooperative contracts", "Transparent price build-up", "Multi-season relationships"],
  },
  {
    n: "03",
    title: "Environmental Stewardship",
    short: "Biodiversity, water, organic",
    body: "Shade-grown forest coffee protects native canopy and soil. We favour stations that recycle wash water and growers who farm without synthetic inputs.",
    image: u("photo-1523348837708-15d4a09cfac2", 1200),
    points: ["Biodiversity corridors", "Wash-water recycling", "Organic practices"],
  },
];

export const contact = {
  address: [
    "Sarbet Mechare / Bisrat Gebriel",
    "Lideta Subcity W/08",
    "NOC Building, 1st Floor",
    "Addis Ababa, Ethiopia",
  ],
  emails: ["info@jenfeltrading.com", "jenfel2023@gmail.com"],
  phones: ["+251 113 8500 20", "+251 911 20 1336"],
};
