import type { Drink, Plan, Product } from "./types";

const coffeeSizes = (price: number) => [
  { id: "250g", label: "250 g", price },
  { id: "1kg", label: "1 kg", price: Math.round((price * 3.6) / 50) * 50 },
];
const teaSizes = (price: number) => [
  { id: "100g", label: "100 g", price },
  { id: "250g", label: "250 g", price: Math.round((price * 2.2) / 50) * 50 },
];

/** Sample catalogue. Replace the names, prices and descriptions with real stock. */
export const products: Product[] = [
  {
    slug: "first-light", name: "First Light", drink: "coffee", kind: "House blend",
    origin: "Brazil and Colombia", notes: ["Milk chocolate", "Hazelnut", "Toffee"], strength: 3,
    description: "An easy, rounded blend that works black or with milk. Start here if you aren't sure what you like.",
    brew: "18 g to 300 ml water at 94°C. Good in a cafetière, filter or moka pot.",
    colour: "#c2562a", sizes: coffeeSizes(950),
  },
  {
    slug: "night-shift", name: "Night Shift", drink: "coffee", kind: "Dark espresso",
    origin: "Sumatra and Brazil", notes: ["Dark cocoa", "Molasses", "Smoke"], strength: 5,
    description: "Roasted dark for a heavy, low-acid espresso that holds its own in a flat white.",
    brew: "18 g in, 36 g out, in about 28 seconds.",
    colour: "#4a2a22", sizes: coffeeSizes(1000),
  },
  {
    slug: "yirga-bloom", name: "Yirga Bloom", drink: "coffee", kind: "Single origin",
    origin: "Yirgacheffe, Ethiopia", notes: ["Jasmine", "Peach", "Lemon"], strength: 2,
    description: "A light roast that is floral and bright. Best without milk.",
    brew: "15 g to 250 ml water at 95°C, poured over slowly.",
    colour: "#e08a2e", sizes: coffeeSizes(1250),
  },
  {
    slug: "high-ridge", name: "High Ridge", drink: "coffee", kind: "Single origin",
    origin: "Huila, Colombia", notes: ["Red apple", "Caramel", "Orange"], strength: 3,
    description: "Sweet and crisp, with enough body for an everyday filter.",
    brew: "18 g to 300 ml water at 94°C.",
    colour: "#a3372f", sizes: coffeeSizes(1150),
  },
  {
    slug: "cold-front", name: "Cold Front", drink: "coffee", kind: "Cold brew blend",
    origin: "Guatemala and Brazil", notes: ["Cherry", "Cola", "Brown sugar"], strength: 4,
    description: "Blended to stay sweet after a long, cold steep.",
    brew: "80 g to 1 litre of cold water. Steep for 16 hours in the fridge, then strain.",
    colour: "#7a3b52", sizes: coffeeSizes(1050),
  },
  {
    slug: "lights-out", name: "Lights Out", drink: "coffee", kind: "Decaf",
    origin: "Mexico", notes: ["Maple", "Almond", "Malt"], strength: 3,
    description: "Decaffeinated coffee with a full, malty cup for after dinner.",
    brew: "18 g to 300 ml water at 94°C.",
    colour: "#8a6a4a", sizes: coffeeSizes(1050),
  },
  {
    slug: "builders-gold", name: "Builder's Gold", drink: "tea", kind: "Black tea",
    origin: "Assam, India", notes: ["Malt", "Honey", "Toast"], strength: 5,
    description: "A strong breakfast tea made for milk.",
    brew: "3 g to 250 ml of boiling water for 4 minutes.",
    colour: "#b5651d", sizes: teaSizes(700),
  },
  {
    slug: "grey-area", name: "Grey Area", drink: "tea", kind: "Earl Grey",
    origin: "Sri Lanka", notes: ["Bergamot", "Orange peel", "Cedar"], strength: 3,
    description: "Black tea with bergamot, bright enough to drink without milk.",
    brew: "3 g to 250 ml of boiling water for 3 minutes.",
    colour: "#4c6a8a", sizes: teaSizes(800),
  },
  {
    slug: "spring-bank", name: "Spring Bank", drink: "tea", kind: "Green tea",
    origin: "Shizuoka, Japan", notes: ["Fresh pea", "Seaweed", "Melon"], strength: 2,
    description: "A grassy, savoury sencha with a clean finish.",
    brew: "3 g to 200 ml water at 75°C for 1 minute. Good for a second steep.",
    colour: "#4f9a5f", sizes: teaSizes(1000),
  },
  {
    slug: "slow-river", name: "Slow River", drink: "tea", kind: "Oolong",
    origin: "Nantou, Taiwan", notes: ["Orchid", "Butter", "Apricot"], strength: 3,
    description: "Rolled leaves that open over several steeps, each a little different.",
    brew: "5 g to 200 ml water at 90°C for 1 minute. Add 20 seconds for each steep.",
    colour: "#2f7f78", sizes: teaSizes(1300),
  },
  {
    slug: "mint-condition", name: "Mint Condition", drink: "tea", kind: "Herbal",
    origin: "Egypt", notes: ["Peppermint", "Spearmint", "Liquorice"], strength: 1,
    description: "Two mints and a little liquorice root. Naturally caffeine free.",
    brew: "2 g to 250 ml of boiling water for 5 minutes.",
    colour: "#1f8a6b", sizes: teaSizes(650),
  },
  {
    slug: "red-hill", name: "Red Hill", drink: "tea", kind: "Rooibos",
    origin: "Cederberg, South Africa", notes: ["Vanilla", "Honeycomb", "Hay"], strength: 2,
    description: "Smooth and sweet, with or without milk. Naturally caffeine free.",
    brew: "3 g to 250 ml of boiling water for 6 minutes.",
    colour: "#b8443a", sizes: teaSizes(650),
  },
];

export const plans: Plan[] = [
  { id: "solo", name: "Solo", summary: "For one person and a cup or two a day.", contents: "1 bag per delivery", bags: 1, price: 900 },
  { id: "duo", name: "Duo", summary: "Two different bags, so there's always a choice.", contents: "2 bags per delivery", bags: 2, price: 1700 },
  { id: "household", name: "Household", summary: "For a busy kitchen or a small office.", contents: "4 bags per delivery", bags: 4, price: 3200 },
];

export const frequencies = [1, 2, 4] as const;

export const prepOptions: Record<Drink, string[]> = {
  coffee: ["Whole bean", "Cafetière", "Filter", "Espresso"],
  tea: ["Loose leaf", "Tea bags"],
};

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const planById = (id: string) => plans.find((p) => p.id === id);
