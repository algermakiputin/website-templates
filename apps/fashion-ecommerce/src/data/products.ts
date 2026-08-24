import { Product } from "@/types/commerce";

export const products: Product[] = [
  // WOMEN - CLOTHING
  {
    id: "w-co-001",
    slug: "structured-cotton-overshirt",
    name: "Structured Cotton Overshirt",
    category: "clothing",
    audience: "women",
    description:
      "A relaxed overshirt cut from a crisp cotton-poplin. Slightly oversized with a boxy silhouette, drop shoulders, and a subtle chest pocket. Pairs effortlessly over a tank or worn open as a light layer.",
    price: 2990,
    images: ["/images/products/cotton-overshirt-1.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory", hex: "#F5F0E8" },
      { name: "Slate Blue", hex: "#6B8CAE" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    tags: ["new", "tops", "cotton", "layering"],
    badge: "new",
    inventory: "in_stock",
  },
  {
    id: "w-co-002",
    slug: "relaxed-linen-blazer",
    name: "Relaxed Linen Blazer",
    category: "clothing",
    audience: "women",
    description:
      "A deconstructed blazer in a medium-weight linen-blend. Unlined for breathability, with patch pockets and a single-button closure. The relaxed cut works as outerwear or a polished layer.",
    price: 5490,
    originalPrice: 6990,
    images: ["/images/products/linen-blazer-1.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sand", hex: "#C8B89A" },
      { name: "Chalk White", hex: "#F0EDE8" },
    ],
    tags: ["sale", "blazer", "linen", "workwear"],
    badge: "sale",
    inventory: "low_stock",
  },
  {
    id: "w-co-003",
    slug: "ribbed-everyday-tank",
    name: "Ribbed Everyday Tank",
    category: "clothing",
    audience: "women",
    description:
      "A fine-rib knit tank made from a soft cotton-Tencel blend. The fitted cut and subtle sheen make it a versatile layering piece or a polished standalone top.",
    price: 1490,
    images: ["/images/products/ribbed-tank-1.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Cream", hex: "#F2EDE4" },
      { name: "Charcoal", hex: "#3C3C3C" },
      { name: "Soft Rose", hex: "#D4A5A0" },
    ],
    tags: ["bestseller", "tops", "knit", "versatile"],
    badge: "bestseller",
    inventory: "in_stock",
  },
  {
    id: "w-co-004",
    slug: "wide-leg-tailored-trousers",
    name: "Wide-Leg Tailored Trousers",
    category: "clothing",
    audience: "women",
    description:
      "High-rise trousers with a sweeping wide leg and crisp creased front. Made from a flowing viscose-blend fabric that drapes beautifully. Elasticated back waistband for ease of wear.",
    price: 3990,
    images: ["/images/products/wide-leg-pants-1.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Stone", hex: "#C2B5A0" },
      { name: "Ink Black", hex: "#1C1C1C" },
    ],
    tags: ["new", "trousers", "wide-leg", "tailored"],
    badge: "new",
    inventory: "in_stock",
  },
  {
    id: "w-co-005",
    slug: "fluid-midi-slip-dress",
    name: "Fluid Midi Slip Dress",
    category: "clothing",
    audience: "women",
    description:
      "A bias-cut slip dress in a smooth matte-satin fabric. Adjustable spaghetti straps, a V-neckline, and a midi length that grazes the calf. Can be styled alone or over a fitted long-sleeve.",
    price: 3490,
    images: ["/images/products/slip-dress-1.jpg"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Oyster", hex: "#E8DDD0" },
      { name: "Midnight", hex: "#1A1A2E" },
      { name: "Terracotta", hex: "#C17B5A" },
    ],
    tags: ["dresses", "satin", "minimal"],
    inventory: "in_stock",
  },
  {
    id: "w-co-006",
    slug: "pleat-front-midi-skirt",
    name: "Pleat-Front Midi Skirt",
    category: "clothing",
    audience: "women",
    description:
      "A structured midi skirt with deep front pleats and a clean, A-line silhouette. Made from a medium-weight woven fabric with a hidden side zip. The precise pleating gives it an editorial edge.",
    price: 2990,
    originalPrice: 3490,
    images: ["/images/products/midi-skirt-1.jpg"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ecru", hex: "#EEE8DA" },
      { name: "Forest", hex: "#3D5A47" },
    ],
    tags: ["sale", "skirts", "pleated"],
    badge: "sale",
    inventory: "in_stock",
  },

  // MEN - CLOTHING
  {
    id: "m-co-001",
    slug: "cropped-utility-jacket",
    name: "Cropped Utility Jacket",
    category: "clothing",
    audience: "men",
    description:
      "A cropped field jacket with utility-inspired detailing: four bellowed pockets, a stand collar, and a relaxed fit. Made from a durable cotton-canvas with a subtle waxed finish for light weather resistance.",
    price: 5990,
    images: ["/images/products/utility-jacket-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Olive", hex: "#6B6B3A" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    tags: ["new", "outerwear", "utility", "canvas"],
    badge: "new",
    inventory: "in_stock",
  },
  {
    id: "m-co-002",
    slug: "relaxed-pleated-trousers",
    name: "Relaxed Pleated Trousers",
    category: "clothing",
    audience: "men",
    description:
      "A refined take on the everyday trouser with two front pleats and a tapered leg. Made from a medium-weight woven fabric with belt loops and a classic five-button fly. Tucked in or out, they hold their shape.",
    price: 3990,
    images: ["/images/products/pleated-trousers-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Camel", hex: "#C19A6B" },
      { name: "Charcoal", hex: "#3D3D3D" },
      { name: "Ecru", hex: "#F0EAD6" },
    ],
    tags: ["bestseller", "trousers", "pleated", "tailored"],
    badge: "bestseller",
    inventory: "in_stock",
  },
  {
    id: "m-co-003",
    slug: "cotton-henley-shirt",
    name: "Cotton Henley Shirt",
    category: "clothing",
    audience: "men",
    description:
      "A classic Henley in a midweight brushed cotton jersey. Three-button placket, ribbed collar and cuffs, and a slightly relaxed body. A building-block piece that improves with every wash.",
    price: 1990,
    images: ["/images/products/henley-shirt-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Oatmeal", hex: "#D8CCBE" },
      { name: "Navy", hex: "#1C2B4A" },
      { name: "Bark", hex: "#5C4A3A" },
    ],
    tags: ["tops", "cotton", "casual"],
    inventory: "in_stock",
  },
  {
    id: "m-co-004",
    slug: "structured-wool-overcoat",
    name: "Structured Wool Overcoat",
    category: "clothing",
    audience: "men",
    description:
      "A single-breasted overcoat made from a 60% wool blend. Clean lapels, welt pockets, and a full lining. Cut with a modern, slightly narrowed silhouette that sits at the knee.",
    price: 9990,
    originalPrice: 12990,
    images: ["/images/products/wool-coat-1.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", hex: "#3D3D3D" },
      { name: "Camel", hex: "#C19A6B" },
    ],
    tags: ["sale", "outerwear", "wool", "coat"],
    badge: "sale",
    inventory: "low_stock",
  },

  // FOOTWEAR
  {
    id: "f-001",
    slug: "minimal-court-sneaker",
    name: "Minimal Court Sneaker",
    category: "footwear",
    audience: "unisex",
    description:
      "A clean court silhouette in a full-grain leather upper with a gum rubber sole. Unlined for a slim profile, with tonal stitching and a cushioned leather insole.",
    price: 4490,
    images: ["/images/products/court-sneaker-1.jpg"],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    colors: [
      { name: "White", hex: "#F5F5F5" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    tags: ["new", "sneakers", "leather", "unisex"],
    badge: "new",
    inventory: "in_stock",
  },
  {
    id: "f-002",
    slug: "square-toe-leather-loafer",
    name: "Square-Toe Leather Loafer",
    category: "footwear",
    audience: "unisex",
    description:
      "A modern loafer with a square toe and a low block heel. Made from a smooth calf leather with a leather-lined interior and a flexible rubber outsole. The kind of shoe you wear until it wears out.",
    price: 5990,
    images: ["/images/products/leather-loafer-1.jpg"],
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43"],
    colors: [
      { name: "Tan", hex: "#A0785A" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    tags: ["bestseller", "loafers", "leather"],
    badge: "bestseller",
    inventory: "in_stock",
  },

  // BAGS
  {
    id: "b-001",
    slug: "studio-leather-tote",
    name: "Studio Leather Tote",
    category: "bags",
    audience: "unisex",
    description:
      "A structured top-handle tote made from a full-grain vegetable-tanned leather. Unlined interior to show the natural leather, with a simple snap clasp and an optional shoulder strap.",
    price: 8990,
    images: ["/images/products/studio-tote-1.jpg"],
    sizes: [],
    colors: [
      { name: "Natural Tan", hex: "#C4966A" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    tags: ["new", "tote", "leather", "work"],
    badge: "new",
    inventory: "in_stock",
  },
  {
    id: "b-002",
    slug: "waxed-canvas-backpack",
    name: "Waxed Canvas Backpack",
    category: "bags",
    audience: "unisex",
    description:
      "A roll-top backpack in a heavy-duty waxed canvas with vegetable-tanned leather trims. Waterproof main compartment, exterior slip pocket, and padded laptop sleeve. Built to last.",
    price: 6990,
    originalPrice: 7990,
    images: ["/images/products/canvas-backpack-1.jpg"],
    sizes: [],
    colors: [
      { name: "Waxed Olive", hex: "#5A6040" },
      { name: "Waxed Black", hex: "#2A2A2A" },
    ],
    tags: ["sale", "backpack", "canvas", "functional"],
    badge: "sale",
    inventory: "in_stock",
  },
  {
    id: "b-003",
    slug: "everyday-canvas-tote",
    name: "Everyday Canvas Tote",
    category: "bags",
    audience: "unisex",
    description:
      "A no-fuss tote in a 12oz natural canvas. Simple twin handles, an interior zip pocket, and a generous capacity. The canvas develops character with use.",
    price: 1990,
    images: ["/images/products/canvas-tote-1.jpg"],
    sizes: [],
    colors: [
      { name: "Natural", hex: "#D9CCBA" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    tags: ["bestseller", "tote", "canvas", "everyday"],
    badge: "bestseller",
    inventory: "in_stock",
  },

  // ACCESSORIES
  {
    id: "a-001",
    slug: "wide-brim-bucket-hat",
    name: "Wide-Brim Bucket Hat",
    category: "accessories",
    audience: "unisex",
    description:
      "A casual bucket hat with a slightly wider brim than standard. Made from a 100% cotton twill with an interior moisture-wicking band. Packable for travel.",
    price: 1490,
    images: ["/images/products/bucket-hat-1.jpg"],
    sizes: ["One Size"],
    colors: [
      { name: "Ecru", hex: "#EEE8DA" },
      { name: "Black", hex: "#1A1A1A" },
      { name: "Sage", hex: "#8A9E8A" },
    ],
    tags: ["new", "hats", "cotton", "unisex"],
    badge: "new",
    inventory: "in_stock",
  },
];

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const getRelatedProducts = (product: Product, limit = 4): Product[] =>
  products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.audience === product.audience)
    )
    .slice(0, limit);

export const getProductsByTag = (tag: string): Product[] =>
  products.filter((p) => p.tags.includes(tag) || p.badge === tag);

export const newArrivals = products.filter((p) => p.badge === "new");
export const bestSellers = products.filter((p) => p.badge === "bestseller");
export const essentials = products.filter(
  (p) => !p.badge || p.category === "clothing"
);
