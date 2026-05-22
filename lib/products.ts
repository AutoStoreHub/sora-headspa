export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  compareAt?: number;
  description: string;
  benefits: string[];
  howToUse: string;
  material: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  cardGradient: [string, string];
  image: string;
  images: string[];
  tag?: string;
  isNew: boolean;
  category: Category;
  reviews: number;
  rating: number;
}

export type Category = "Massager" | "Oil" | "Accessory" | "Bundle";
export type CategoryFilter = "All" | Category;
export type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

export const CATEGORIES: CategoryFilter[] = ["All", "Massager", "Oil", "Accessory", "Bundle"];

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "newest", label: "Newest" },
];

export const PRODUCTS: Product[] = [
  {
    id: "sora-pro-massager",
    name: "SORA Pro Massager",
    tagline: "Heat + vibration. Salon results at home.",
    price: 47,
    compareAt: 65,
    description:
      "The SORA Pro combines dual-mode vibration with 42°C gentle heat to replicate the signature Japanese head spa experience. Four silicone nodes work in circular motions to stimulate blood circulation to the scalp, reduce cortisol-related tension, and encourage hair follicle health. Waterproof to IPX7 — use it in the shower, with oil, or dry.",
    benefits: [
      "Stimulates scalp circulation, supporting hair growth",
      "42°C therapeutic heat loosens tension and opens follicles",
      "Dual-mode vibration: gentle pulse or deep massage",
      "IPX7 waterproof — shower, bath, or dry use",
      "Ultra-soft medical-grade silicone nodes",
      "USB-C rechargeable, 3-hour battery life",
    ],
    howToUse:
      "Apply a few drops of scalp oil or wet hair in the shower. Power on and select your mode. Work in slow circular motions from nape to crown for 5–10 minutes. Use 3–5 times per week for best results.",
    material: "Medical-grade silicone body, ABS housing, USB-C charging",
    colors: [
      { name: "Forest", hex: "#2C4A3E" },
      { name: "Slate", hex: "#3A3A4A" },
      { name: "Cream", hex: "#E8DDD0" },
    ],
    sizes: ["One size"],
    cardGradient: ["#1E3A2F", "#4A8C6F"],
    image: "https://images.pexels.com/photos/6628481/pexels-photo-6628481.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/6628481/pexels-photo-6628481.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/6628688/pexels-photo-6628688.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    tag: "Best seller",
    isNew: false,
    category: "Massager",
    reviews: 1847,
    rating: 4.8,
  },
  {
    id: "sora-scalp-elixir",
    name: "SORA Scalp Elixir",
    tagline: "Nourish from root to tip.",
    price: 34,
    description:
      "A lightweight, fast-absorbing blend of rosemary extract, peppermint oil, castor oil, and biotin designed to work with the SORA massager or alone. Rosemary oil has been shown in independent studies to match 2% minoxidil for hair density improvement after 6 months. Peppermint increases dermal thickness and stimulates follicle activity.",
    benefits: [
      "Rosemary extract clinically linked to improved hair density",
      "Peppermint oil increases scalp blood flow",
      "Castor oil coats and strengthens the hair shaft",
      "Biotin-infused for follicle nutrition",
      "Non-greasy, absorbs in under 60 seconds",
      "Fragrance-free, safe for sensitive scalps",
    ],
    howToUse:
      "Dispense 4–6 drops into the palm. Apply directly to the scalp in sections. Massage in for 2 minutes using fingers or SORA Pro. Leave on overnight or rinse after 30 minutes.",
    material: "Rosemary extract, peppermint oil, castor oil, biotin, jojoba carrier",
    colors: [{ name: "Natural", hex: "#8B5E3C" }],
    sizes: ["30ml", "60ml"],
    cardGradient: ["#3A1E0F", "#8B5E3C"],
    image: "https://images.pexels.com/photos/6914585/pexels-photo-6914585.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/6914585/pexels-photo-6914585.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/4408447/pexels-photo-4408447.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    tag: "New formula",
    isNew: true,
    category: "Oil",
    reviews: 923,
    rating: 4.9,
  },
  {
    id: "sora-jade-comb",
    name: "SORA Jade Comb",
    tagline: "Ancient technique. Modern result.",
    price: 24,
    description:
      "Carved from genuine nephrite jade, this wide-tooth comb uses the traditional gua sha technique adapted for the scalp. Gliding the comb through sections of the scalp stimulates lymphatic drainage, releases fascia tension behind the ears and at the base of the skull, and distributes natural sebum from root to tip. The cool touch of jade adds an extra calming sensation.",
    benefits: [
      "Genuine nephrite jade — naturally cool to touch",
      "Stimulates lymphatic drainage at the scalp",
      "Releases fascia tension at the neck and skull base",
      "Distributes sebum for natural conditioning",
      "Wide teeth — works on all hair types",
      "Sustainable, zero plastic",
    ],
    howToUse:
      "Starting at the base of the skull, glide the comb upward using light, even pressure. Work in sections from nape to crown. Use before the SORA Pro massage for 3–5 minutes to prepare the scalp.",
    material: "Grade-A nephrite jade, hand-carved",
    colors: [{ name: "Jade Green", hex: "#4A7C6B" }],
    sizes: ["One size"],
    cardGradient: ["#1A3028", "#4A7C6B"],
    image: "https://images.pexels.com/photos/6045183/pexels-photo-6045183.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/6045183/pexels-photo-6045183.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/11806208/pexels-photo-11806208.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    isNew: false,
    category: "Accessory",
    reviews: 514,
    rating: 4.7,
  },
  {
    id: "sora-ritual-set",
    name: "SORA Ritual Set",
    tagline: "The complete head spa. At home.",
    price: 89,
    compareAt: 105,
    description:
      "Everything you need to build a head spa ritual at home: the SORA Pro Massager, 60ml Scalp Elixir, and Jade Comb, together in a gift-ready matte black box. Used in sequence — comb, oil, massage — this is the full salon head spa protocol condensed to 15 minutes in your own bathroom.",
    benefits: [
      "Saves $16 versus buying separately",
      "Full head spa protocol in one set",
      "Gift-ready matte black box included",
      "Comb + oil + massager: the complete routine",
      "Works on all hair types and textures",
      "Designed by a certified scalp health specialist",
    ],
    howToUse:
      "Step 1: Use the Jade Comb for 3 minutes to stimulate lymphatic flow. Step 2: Apply 5 drops of Scalp Elixir to roots. Step 3: Use SORA Pro for 8–10 minutes on heat + vibration mode. Repeat 3× per week.",
    material: "Includes: Pro Massager, 60ml Elixir, Jade Comb",
    colors: [{ name: "Default", hex: "#2C4A3E" }],
    sizes: ["One size"],
    cardGradient: ["#111A14", "#2C4A3E"],
    image: "https://images.pexels.com/photos/4889544/pexels-photo-4889544.jpeg?auto=compress&cs=tinysrgb&w=800",
    images: [
      "https://images.pexels.com/photos/4889544/pexels-photo-4889544.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/8015485/pexels-photo-8015485.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    tag: "Save $16",
    isNew: false,
    category: "Bundle",
    reviews: 386,
    rating: 4.9,
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function filterAndSort(
  products: Product[],
  category: CategoryFilter,
  sort: SortOption
): Product[] {
  let result = category === "All" ? products : products.filter((p) => p.category === category);
  switch (sort) {
    case "price-asc":
      return [...result].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...result].sort((a, b) => b.price - a.price);
    case "newest":
      return [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    default:
      return result;
  }
}
