/**
 * All copy and imagery lives here so the sections stay purely presentational.
 * Photos live in public/images/ — replace a file there (keep its name) to swap a photo.
 * See public/images/README.md for which file appears where.
 */

const img = (name: string) => `/images/${name}.jpg`;

export const images = {
  heroMain: img("hero-main"),
  heroTeff: img("hero-teff"),
  heroOilseeds: img("hero-oilseeds"),
  founder: "/images/jenfel_trading_ceo_rahel_minda.png",
  exportDesk: img("export-desk"),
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
    image: img("origin-1-highlands"),
    caption: "Southern highlands · Gedeo Zone",
  },
  {
    n: "02",
    title: "Traditional Processing",
    kicker: "Natural & honey processes",
    body: "Whole cherries dry for weeks on raised African beds, hand-turned through the day. The slow ferment preserves sweet berry and jasmine notes that machines strip away.",
    image: img("origin-2-processing"),
    caption: "Raised drying beds · 18–24 days",
  },
  {
    n: "03",
    title: "Unrivaled Flavor Profiles",
    kicker: "Citrus · lavender · wine",
    body: "Bright bergamot and lavender from Yirgacheffe, tea-like clarity from Sidamo, and the blueberry-wine depth of a sun-dried Harrar. Every lot is cupped before it ships.",
    image: img("origin-3-flavor"),
    caption: "Cupping table · SCA 85+",
  },
  {
    n: "04",
    title: "Cultural Elegance",
    kicker: "Jebena Buna ceremony",
    body: "In Ethiopia coffee is hospitality: roasted over charcoal, brewed in a clay jebena and served in three rounds. We carry that respect into every export contract.",
    image: img("origin-4-ceremony"),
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
    image: img("product-specialty-coffee"),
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
    image: img("product-commercial-arabica"),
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
    image: img("product-teff"),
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
    image: img("product-oilseeds"),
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
    image: img("sustain-1-women"),
    points: ["Women-led sorting crews", "Direct premium payments", "Quality-grading training"],
  },
  {
    n: "02",
    title: "Fair Trade Partnerships",
    short: "Direct-to-farm premiums",
    body: "By buying from cooperatives and unions rather than layered intermediaries, more of every contract reaches the household that grew it — and buyers know exactly whose lot they are roasting.",
    image: img("sustain-2-fair-trade"),
    points: ["Cooperative contracts", "Transparent price build-up", "Multi-season relationships"],
  },
  {
    n: "03",
    title: "Environmental Stewardship",
    short: "Biodiversity, water, organic",
    body: "Shade-grown forest coffee protects native canopy and soil. We favour stations that recycle wash water and growers who farm without synthetic inputs.",
    image: img("sustain-3-environment"),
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
