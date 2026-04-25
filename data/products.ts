// ─────────────────────────────────────────────
//  Static mock data — swap for real API later
// ─────────────────────────────────────────────

export type ProductVariant = {
  size?: string;
  color?: string;
  colorHex?: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  subCategory: string;
  description: string;
  image: string;          // primary image (shown by default)
  hoverImage: string;     // swapped in on card hover
  variants: ProductVariant[];
  badge?: string;         // e.g. "NEW", "SALE", "BESTSELLER"
  featured?: boolean;
};

export const products: Product[] = [
  // ── WOMEN ──────────────────────────────────
  {
    id: "w-001",
    name: "Merino Wrap Coat",
    price: 345,
    category: "Women",
    subCategory: "Outerwear",
    description:
      "Crafted in fine-gauge merino wool, this wrap coat drapes effortlessly with a belted silhouette perfect for every season transition.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80",
    variants: [
      { size: "XS", color: "Camel", colorHex: "#C19A6B" },
      { size: "S", color: "Camel", colorHex: "#C19A6B" },
      { size: "M", color: "Camel", colorHex: "#C19A6B" },
      { size: "M", color: "Charcoal", colorHex: "#36454F" },
      { size: "L", color: "Charcoal", colorHex: "#36454F" },
    ],
    badge: "NEW",
    featured: true,
  },
  {
    id: "w-002",
    name: "Silk Column Dress",
    price: 220,
    originalPrice: 310,
    category: "Women",
    subCategory: "Dresses",
    description:
      "A fluid silk-blend column dress with a barely-there slip silhouette. Effortless from desk to dinner.",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
    variants: [
      { size: "XS", color: "Ivory", colorHex: "#FFFFF0" },
      { size: "S", color: "Ivory", colorHex: "#FFFFF0" },
      { size: "M", color: "Black", colorHex: "#1a1a1a" },
      { size: "L", color: "Black", colorHex: "#1a1a1a" },
    ],
    badge: "SALE",
    featured: true,
  },
  {
    id: "w-003",
    name: "Linen Wide-Leg Trouser",
    price: 145,
    category: "Women",
    subCategory: "Trousers",
    description:
      "High-waisted wide-leg trousers in stonewashed linen. Relaxed elegance for warm days.",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4a69db?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    variants: [
      { size: "XS", color: "Sand", colorHex: "#C2B280" },
      { size: "S", color: "Sand", colorHex: "#C2B280" },
      { size: "M", color: "Sand", colorHex: "#C2B280" },
      { size: "L", color: "White", colorHex: "#FAFAFA" },
    ],
    featured: true,
  },
  {
    id: "w-004",
    name: "Cashmere Turtleneck",
    price: 195,
    category: "Women",
    subCategory: "Knitwear",
    description:
      "Two-ply cashmere turtleneck knit with a relaxed, oversized fit. A wardrobe cornerstone.",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
    variants: [
      { size: "S", color: "Oatmeal", colorHex: "#D4C5A9" },
      { size: "M", color: "Oatmeal", colorHex: "#D4C5A9" },
      { size: "L", color: "Black", colorHex: "#1a1a1a" },
    ],
    badge: "BESTSELLER",
  },

  // ── MEN ────────────────────────────────────
  {
    id: "m-001",
    name: "Structured Wool Blazer",
    price: 295,
    category: "Men",
    subCategory: "Tailoring",
    description:
      "Single-breasted blazer in Italian wool-blend twill. Notched lapels, welt pockets, half-canvas construction.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1542893832-90c42426e5d1?w=800&q=80",
    variants: [
      { size: "S", color: "Navy", colorHex: "#1B2A4A" },
      { size: "M", color: "Navy", colorHex: "#1B2A4A" },
      { size: "L", color: "Charcoal", colorHex: "#36454F" },
      { size: "XL", color: "Charcoal", colorHex: "#36454F" },
    ],
    badge: "NEW",
    featured: true,
  },
  {
    id: "m-002",
    name: "Oxford Button-Down",
    price: 95,
    category: "Men",
    subCategory: "Shirts",
    description:
      "Classic Oxford cloth button-down in a relaxed fit. A timeless foundation piece.",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=800&q=80",
    variants: [
      { size: "S", color: "White", colorHex: "#FAFAFA" },
      { size: "M", color: "White", colorHex: "#FAFAFA" },
      { size: "L", color: "Blue", colorHex: "#6B93C4" },
      { size: "XL", color: "Blue", colorHex: "#6B93C4" },
    ],
    featured: true,
  },
  {
    id: "m-003",
    name: "Slim Chino Trouser",
    price: 125,
    originalPrice: 165,
    category: "Men",
    subCategory: "Trousers",
    description:
      "Slim-fit chinos in stretch-cotton twill. Clean lines, minimal detailing.",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&q=80",
    variants: [
      { size: "30", color: "Khaki", colorHex: "#C3A882" },
      { size: "32", color: "Khaki", colorHex: "#C3A882" },
      { size: "34", color: "Navy", colorHex: "#1B2A4A" },
      { size: "36", color: "Navy", colorHex: "#1B2A4A" },
    ],
    badge: "SALE",
  },
  {
    id: "m-004",
    name: "Merino V-Neck Sweater",
    price: 155,
    category: "Men",
    subCategory: "Knitwear",
    description:
      "Lightweight merino v-neck in a refined gauge. Versatile enough for layering or standalone wear.",
    image:
      "https://images.unsplash.com/photo-1614252234498-f5c6f04e7d85?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=800&q=80",
    variants: [
      { size: "S", color: "Forest", colorHex: "#355E3B" },
      { size: "M", color: "Forest", colorHex: "#355E3B" },
      { size: "L", color: "Burgundy", colorHex: "#722F37" },
      { size: "XL", color: "Burgundy", colorHex: "#722F37" },
    ],
    badge: "BESTSELLER",
  },

  // ── ACCESSORIES ────────────────────────────
  {
    id: "a-001",
    name: "Leather Tote Bag",
    price: 265,
    category: "Accessories",
    subCategory: "Bags",
    description:
      "Full-grain vegetable-tanned leather tote with interior suede lining and brass hardware.",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80",
    variants: [
      { color: "Tan", colorHex: "#C19A6B" },
      { color: "Black", colorHex: "#1a1a1a" },
    ],
    badge: "NEW",
    featured: true,
  },
  {
    id: "a-002",
    name: "Cashmere Scarf",
    price: 85,
    category: "Accessories",
    subCategory: "Scarves",
    description:
      "Fine-gauge cashmere scarf, naturally dyed. Generous dimensions, soft drape.",
    image:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80",
    variants: [
      { color: "Oatmeal", colorHex: "#D4C5A9" },
      { color: "Slate", colorHex: "#708090" },
      { color: "Rust", colorHex: "#B7410E" },
    ],
  },
  {
    id: "a-003",
    name: "Leather Chelsea Boot",
    price: 310,
    category: "Accessories",
    subCategory: "Footwear",
    description:
      "Sleek Chelsea boots in full-grain calf leather. Elastic gussets, leather sole with rubber heel tap.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80",
    variants: [
      { size: "38", color: "Black", colorHex: "#1a1a1a" },
      { size: "39", color: "Black", colorHex: "#1a1a1a" },
      { size: "40", color: "Tan", colorHex: "#C19A6B" },
      { size: "41", color: "Tan", colorHex: "#C19A6B" },
      { size: "42", color: "Black", colorHex: "#1a1a1a" },
    ],
    badge: "NEW",
    featured: true,
  },
];

export const categories = [
  {
    label: "Women",
    href: "/products?category=Women",
    sub: ["Outerwear", "Dresses", "Trousers", "Knitwear"],
  },
  {
    label: "Men",
    href: "/products?category=Men",
    sub: ["Tailoring", "Shirts", "Trousers", "Knitwear"],
  },
  {
    label: "Accessories",
    href: "/products?category=Accessories",
    sub: ["Bags", "Scarves", "Footwear"],
  },
  {
    label: "New Arrivals",
    href: "/products?badge=NEW",
    sub: [],
  },
  {
    label: "Sale",
    href: "/products?badge=SALE",
    sub: [],
  },
];

export const storeLocations = [
  {
    id: 1,
    name: "MAISON Flagship — New York",
    address: "680 Fifth Avenue, New York, NY 10019",
    phone: "+1 (212) 555-0182",
    hours: "Mon–Sat 10am–8pm · Sun 11am–7pm",
    lat: 40.7614,
    lng: -73.9776,
  },
  {
    id: 2,
    name: "MAISON — Los Angeles",
    address: "309 N Rodeo Drive, Beverly Hills, CA 90210",
    phone: "+1 (310) 555-0234",
    hours: "Mon–Sat 10am–7pm · Sun 12pm–6pm",
    lat: 34.0696,
    lng: -118.3997,
  },
  {
    id: 3,
    name: "MAISON — London",
    address: "45 Sloane Street, London SW1X 9LP",
    phone: "+44 20 7946 0847",
    hours: "Mon–Sat 10am–7pm · Sun 12pm–6pm",
    lat: 51.4944,
    lng: -0.1615,
  },
  {
    id: 4,
    name: "MAISON — Sydney",
    address: "188 Pitt Street, Sydney NSW 2000",
    phone: "+61 2 8005 7412",
    hours: "Mon–Sat 9:30am–6pm · Sun 11am–5pm",
    lat: -33.8688,
    lng: 151.2093,
  },
];
