import type { Product } from "@/types/commerce";

export const products: Product[] = [
  // ── Electronics ─────────────────────────────────────────────────────────
  {
    id: "arc-mini-mouse",
    slug: "arc-mini-wireless-mouse",
    name: "Arc Mini Wireless Mouse",
    shortDescription: "Compact 2.4 GHz mouse with silent click and 18-month battery life.",
    fullDescription:
      "The Arc Mini is designed for productivity on the go. Its symmetrical compact body fits naturally in either hand, the 2.4 GHz wireless connection is plug-and-play via nano USB receiver, and the silent-click mechanism keeps offices quiet. DPI adjusts between 800 and 1600 in three steps. Two AA batteries last up to 18 months with normal use.",
    category: "electronics",
    subcategory: "peripherals",
    price: 890,
    originalPrice: 1250,
    images: [
      { src: "/images/products/arc-mini-mouse.jpg", alt: "Arc Mini Wireless Mouse — top view", width: 800, height: 800 },
    ],
    tags: ["mouse", "wireless", "peripherals", "office"],
    rating: 4.5,
    reviewCount: 312,
    inventory: "in_stock",
    badge: "sale",
    variants: [{ type: "color", options: ["Slate", "Chalk White"] }],
    specifications: {
      "Connectivity": "2.4 GHz Wireless",
      "DPI Range": "800 / 1200 / 1600",
      "Battery": "2× AA (up to 18 months)",
      "Weight": "72 g",
      "Compatibility": "Windows, macOS, Linux",
    },
  },
  {
    id: "nova-27-monitor",
    slug: "nova-27-qhd-monitor",
    name: "Nova 27-inch QHD Monitor",
    shortDescription: "2560×1440 IPS panel with 100 Hz refresh and USB-C 65 W power delivery.",
    fullDescription:
      "The Nova 27 QHD brings a sharp, color-accurate workspace within reach. Its IPS panel covers 99% of sRGB with a Delta E <2, and the 100 Hz refresh makes scrolling and light gaming noticeably smoother. USB-C with 65 W power delivery charges a laptop while carrying video, and the adjustable stand tilts, swivels, and raises to ergonomic heights.",
    category: "electronics",
    subcategory: "monitors",
    price: 17990,
    originalPrice: 21500,
    images: [
      { src: "/images/products/nova-27-monitor.jpg", alt: "Nova 27-inch QHD Monitor front view", width: 800, height: 600 },
    ],
    tags: ["monitor", "qhd", "usb-c", "ips", "work from home"],
    rating: 4.7,
    reviewCount: 189,
    inventory: "in_stock",
    badge: "sale",
    isFeatured: true,
    specifications: {
      "Panel": "27″ IPS",
      "Resolution": "2560 × 1440 (QHD)",
      "Refresh Rate": "100 Hz",
      "Ports": "1× USB-C (65 W), 2× HDMI 1.4, 1× DisplayPort 1.2",
      "Brightness": "350 cd/m²",
    },
  },
  {
    id: "pulse-headphones",
    slug: "pulse-noise-cancelling-headphones",
    name: "Pulse ANC Headphones",
    shortDescription: "40 dB active noise cancelling, 32-hour playtime, foldable design.",
    fullDescription:
      "Pulse delivers deep, articulate sound with digital active noise cancellation that attenuates up to 40 dB of ambient sound. The 40 mm drivers are tuned for a balanced frequency response. A full charge via USB-C takes 90 minutes and lasts 32 hours ANC-on. The ear cups fold flat for carry-on packing, and the detachable cable works when the battery runs out.",
    category: "electronics",
    subcategory: "audio",
    price: 4290,
    originalPrice: 5800,
    images: [
      { src: "/images/products/pulse-headphones.jpg", alt: "Pulse ANC Headphones — over-ear view", width: 800, height: 800 },
    ],
    tags: ["headphones", "anc", "audio", "wireless"],
    rating: 4.6,
    reviewCount: 541,
    inventory: "in_stock",
    badge: "bestseller",
    variants: [{ type: "color", options: ["Midnight Black", "Sand"] }],
    isFeatured: true,
    specifications: {
      "Driver": "40 mm dynamic",
      "ANC": "Up to 40 dB",
      "Playtime": "32 h (ANC on), 40 h (ANC off)",
      "Charging": "USB-C, 90 min full",
      "Weight": "248 g",
    },
  },
  {
    id: "flexbook-stand",
    slug: "flexbook-14-laptop-stand",
    name: "FlexBook 14 Laptop Stand",
    shortDescription: "Adjustable aluminium stand for laptops up to 16 inches.",
    fullDescription:
      "FlexBook 14 raises your screen to eye level, reducing neck strain during long sessions. Six height presets between 10 cm and 25 cm suit standing desks and standard tables. The solid aluminium top plate conducts heat away from the laptop base, and non-slip silicone pads grip both the desk and the device.",
    category: "electronics",
    subcategory: "accessories",
    price: 1190,
    images: [
      { src: "/images/products/flexbook-stand.jpg", alt: "FlexBook 14 aluminium laptop stand", width: 800, height: 640 },
    ],
    tags: ["laptop stand", "ergonomic", "aluminium", "office"],
    rating: 4.4,
    reviewCount: 97,
    inventory: "in_stock",
    badge: "new",
    isNew: true,
    specifications: {
      "Material": "Aluminium alloy",
      "Height": "10–25 cm (6 presets)",
      "Max Load": "10 kg",
      "Compatibility": "11–16-inch laptops",
    },
  },
  {
    id: "chord-keyboard",
    slug: "chord-75-mechanical-keyboard",
    name: "Chord 75% Mechanical Keyboard",
    shortDescription: "Hot-swap TKL layout with PBT keycaps and per-key RGB backlighting.",
    fullDescription:
      "Chord delivers a premium typing experience in a compact footprint. The south-facing PCB accepts any 3 or 5-pin MX-compatible switch, and the gasket-mounted plate softens the keystroke sound. PBT double-shot keycaps resist shine, and 16.8 million color per-key RGB illuminates your setup without being distracting. A USB-C braided cable is included.",
    category: "electronics",
    subcategory: "peripherals",
    price: 5490,
    originalPrice: 6890,
    images: [
      { src: "/images/products/chord-keyboard.jpg", alt: "Chord 75% mechanical keyboard top view", width: 800, height: 500 },
    ],
    tags: ["keyboard", "mechanical", "rgb", "peripherals"],
    rating: 4.8,
    reviewCount: 228,
    inventory: "in_stock",
    badge: "sale",
    variants: [
      { type: "color", options: ["Space Gray", "Cream White"] },
    ],
    specifications: {
      "Layout": "75% (84 keys)",
      "Switch mount": "Hot-swap, MX-compatible",
      "Backlighting": "Per-key RGB",
      "Keycaps": "PBT double-shot",
      "Connection": "USB-C",
    },
  },

  // ── Home & Living ────────────────────────────────────────────────────────
  {
    id: "halo-desk-lamp",
    slug: "halo-portable-desk-lamp",
    name: "Halo Portable Desk Lamp",
    shortDescription: "USB-C rechargeable lamp with 4 colour temperatures and touch dimmer.",
    fullDescription:
      "Halo's slim profile fits on any desk without dominating it. The built-in 2600 mAh battery powers up to 8 hours of mid-brightness reading before needing a USB-C recharge. Tap through four colour temperatures from 2700 K warm white to 6500 K daylight, and hold to dim from 10% to 100%. The magnetic base keeps it in place and can attach to a whiteboard or fridge.",
    category: "home-living",
    subcategory: "lighting",
    price: 1490,
    originalPrice: 1990,
    images: [
      { src: "/images/products/halo-desk-lamp.jpg", alt: "Halo Portable Desk Lamp in warm white mode", width: 800, height: 1000 },
    ],
    tags: ["lamp", "desk", "portable", "rechargeable", "lighting"],
    rating: 4.6,
    reviewCount: 164,
    inventory: "in_stock",
    badge: "sale",
    variants: [{ type: "color", options: ["White", "Matte Black"] }],
    isFeatured: true,
    specifications: {
      "Colour Temperature": "2700 K / 3500 K / 5000 K / 6500 K",
      "Battery": "2600 mAh (up to 8 h)",
      "Charging": "USB-C",
      "Brightness": "10%–100% continuous",
    },
  },
  {
    id: "stoneware-dining-set",
    slug: "stoneware-dining-set-4-piece",
    name: "Stoneware Dining Set — 4 piece",
    shortDescription: "Reactive-glaze stoneware set: dinner plate, salad plate, bowl, mug.",
    fullDescription:
      "Each piece is wheel-thrown in a reactive glaze that produces unique tonal variation — no two sets look exactly alike. Food-safe, microwave-safe, and dishwasher-safe. The durable stoneware resists chips at the rim even with everyday use. Arrives gift-boxed and makes an ideal housewarming set.",
    category: "home-living",
    subcategory: "kitchen",
    price: 2190,
    images: [
      { src: "/images/products/stoneware-dining-set.jpg", alt: "4-piece stoneware dining set in sage glaze", width: 800, height: 640 },
    ],
    tags: ["dining", "stoneware", "kitchen", "tableware"],
    rating: 4.8,
    reviewCount: 76,
    inventory: "in_stock",
    badge: "new",
    isNew: true,
    variants: [{ type: "color", options: ["Sage", "Stone", "Clay"] }],
    specifications: {
      "Material": "Reactive-glaze stoneware",
      "Pieces": "4 (dinner plate, salad plate, bowl, mug)",
      "Dishwasher": "Safe",
      "Microwave": "Safe",
    },
  },
  {
    id: "compact-air-circulator",
    slug: "compact-air-circulator",
    name: "Compact Air Circulator",
    shortDescription: "5-speed DC motor fan with 90° oscillation and whisper-quiet night mode.",
    fullDescription:
      "The Compact Air Circulator uses a brushless DC motor to move a focused column of air across the room at a fraction of the energy cost of traditional fans. Five speeds cover sleeping to high-intensity cooling. Night mode caps speed at two and dims the LED indicators. The 90° left-right oscillation head fills the whole room.",
    category: "home-living",
    subcategory: "appliances",
    price: 3490,
    originalPrice: 4200,
    images: [
      { src: "/images/products/air-circulator.jpg", alt: "Compact Air Circulator in white", width: 800, height: 900 },
    ],
    tags: ["fan", "electric fan", "air circulator", "cooling"],
    rating: 4.4,
    reviewCount: 203,
    inventory: "in_stock",
    badge: "sale",
    isFeatured: true,
    specifications: {
      "Motor": "Brushless DC",
      "Speeds": "5",
      "Oscillation": "90°",
      "Noise (Night mode)": "≤28 dB",
      "Power": "35 W",
    },
  },
  {
    id: "woven-storage-basket",
    slug: "woven-storage-basket",
    name: "Woven Seagrass Storage Basket",
    shortDescription: "Handwoven seagrass basket with cotton rope handles — 3 sizes.",
    fullDescription:
      "Woven from natural seagrass by artisans in Quezon Province, this basket stores blankets, magazines, toys, or anything that needs a home. The cotton rope handles are reinforced at the attachment point for safe lifting when full. Each basket varies slightly in tone and weave pattern — a mark of genuine handcraft.",
    category: "home-living",
    subcategory: "storage",
    price: 890,
    images: [
      { src: "/images/products/woven-basket.jpg", alt: "Woven seagrass storage basket with rope handles", width: 800, height: 800 },
    ],
    tags: ["basket", "storage", "handmade", "seagrass", "home decor"],
    rating: 4.7,
    reviewCount: 118,
    inventory: "in_stock",
    variants: [{ type: "size", options: ["Small", "Medium", "Large"] }],
    specifications: {
      "Material": "Seagrass, cotton rope handles",
      "Origin": "Quezon Province, PH",
      "Sizes (H×Ø)": "S 20×25 cm · M 30×35 cm · L 40×45 cm",
    },
  },

  // ── Health & Beauty ──────────────────────────────────────────────────────
  {
    id: "daily-mineral-sunscreen",
    slug: "daily-mineral-sunscreen-spf50",
    name: "Daily Mineral Sunscreen SPF 50",
    shortDescription: "Lightweight water-resistant mineral sunscreen, fragrance-free, 50 ml.",
    fullDescription:
      "Formulated with non-nano zinc oxide and titanium dioxide for broad-spectrum UVA/UVB protection. The lightweight fluid absorbs quickly and leaves no white cast on medium and deeper skin tones. Water-resistant for up to 80 minutes. Suitable for sensitive skin; no fragrance, no parabens, no oxybenzone. Dermatologist-tested and reef-safe.",
    category: "health-beauty",
    subcategory: "skincare",
    price: 690,
    images: [
      { src: "/images/products/mineral-sunscreen.jpg", alt: "Daily Mineral Sunscreen SPF 50 tube", width: 800, height: 1000 },
    ],
    tags: ["sunscreen", "spf50", "skincare", "mineral", "reef-safe"],
    rating: 4.9,
    reviewCount: 447,
    inventory: "in_stock",
    badge: "bestseller",
    isFeatured: true,
    specifications: {
      "SPF": "50 PA++++",
      "Volume": "50 ml",
      "Water Resistance": "80 min",
      "Key Actives": "Zinc Oxide, Titanium Dioxide",
      "Free From": "Fragrance, parabens, oxybenzone",
    },
  },
  {
    id: "hydrating-body-cleanser",
    slug: "hydrating-body-cleanser",
    name: "Hydrating Body Cleanser 400 ml",
    shortDescription: "Gentle sulfate-free body wash with ceramides and aloe vera.",
    fullDescription:
      "This cleanser is built around a ceramide complex that replenishes the skin barrier while cleansing. Aloe vera provides soothing moisture and the sulfate-free formula is kind to sensitive and dry skin types. The thick, lathering gel rinses clean without a residue. Available unscented or in a light citrus version.",
    category: "health-beauty",
    subcategory: "body-care",
    price: 395,
    images: [
      { src: "/images/products/body-cleanser.jpg", alt: "Hydrating Body Cleanser 400 ml pump bottle", width: 800, height: 1000 },
    ],
    tags: ["body wash", "skincare", "ceramide", "sensitive skin"],
    rating: 4.5,
    reviewCount: 289,
    inventory: "in_stock",
    variants: [{ type: "size", options: ["Unscented", "Citrus"] }],
    specifications: {
      "Volume": "400 ml",
      "Key Ingredients": "Ceramide NP, Aloe Vera, Panthenol",
      "Sulfate-free": "Yes",
      "Skin Type": "All, especially dry and sensitive",
    },
  },
  {
    id: "precision-grooming-kit",
    slug: "precision-grooming-kit",
    name: "Precision Grooming Kit 7-in-1",
    shortDescription: "Waterproof trimmer with 7 attachments for face, body, and detail work.",
    fullDescription:
      "The Precision grooming kit replaces your collection of single-purpose trimmers. Seven interchangeable heads cover beard, mustache, nose, ear, body, and facial detail trimming. A ceramic blade maintains sharpness for up to 36 months without oil. IPX7 waterproof for shower use and easy rinse cleaning. The lithium battery charges fully in 60 minutes and runs 120 minutes.",
    category: "health-beauty",
    subcategory: "grooming",
    price: 1890,
    originalPrice: 2490,
    images: [
      { src: "/images/products/grooming-kit.jpg", alt: "Precision Grooming Kit with attachments laid out", width: 800, height: 800 },
    ],
    tags: ["grooming", "trimmer", "men", "beard", "waterproof"],
    rating: 4.6,
    reviewCount: 183,
    inventory: "in_stock",
    badge: "sale",
    specifications: {
      "Attachments": "7",
      "Waterproof": "IPX7",
      "Battery": "Li-ion, 120 min runtime",
      "Charge time": "60 min",
      "Blade material": "Ceramic",
    },
  },

  // ── Fashion ──────────────────────────────────────────────────────────────
  {
    id: "essential-cotton-overshirt",
    slug: "essential-cotton-overshirt",
    name: "Essential Cotton Overshirt",
    shortDescription: "Medium-weight cotton twill overshirt with chest pocket and relaxed fit.",
    fullDescription:
      "Cut from a 280 gsm cotton twill that softens with every wash, this overshirt works as a light jacket on cool days and an unbuttoned layer over a tee when it warms up. The chest pocket closes with a single button, and reinforced side seams keep the relaxed fit from looking shapeless. Machine washable at 30°.",
    category: "fashion",
    subcategory: "tops",
    price: 1490,
    images: [
      { src: "/images/products/cotton-overshirt.jpg", alt: "Essential Cotton Overshirt in olive", width: 800, height: 1000 },
    ],
    tags: ["shirt", "overshirt", "cotton", "casual", "men"],
    rating: 4.4,
    reviewCount: 92,
    inventory: "in_stock",
    badge: "new",
    isNew: true,
    variants: [
      { type: "color", options: ["Olive", "Navy", "Ecru"] },
      { type: "size", options: ["S", "M", "L", "XL", "XXL"] },
    ],
    specifications: {
      "Fabric": "100% Cotton twill, 280 gsm",
      "Fit": "Relaxed",
      "Care": "Machine wash 30°, hang dry",
    },
  },
  {
    id: "everyday-canvas-sneakers",
    slug: "everyday-canvas-sneakers",
    name: "Everyday Canvas Sneakers",
    shortDescription: "Low-top canvas sneaker with vulcanized sole and cushioned insole.",
    fullDescription:
      "Clean silhouette, honest construction. The upper is 100% canvas on a vulcanized rubber sole for durability and a flexible natural roll. The removable OrthoLite insole provides all-day cushioning without adding bulk. A rubber toe cap protects the front without shouting about it. Available in multiple colourways.",
    category: "fashion",
    subcategory: "footwear",
    price: 1290,
    originalPrice: 1690,
    images: [
      { src: "/images/products/canvas-sneakers.jpg", alt: "Everyday Canvas Sneakers in white", width: 800, height: 640 },
    ],
    tags: ["sneakers", "shoes", "canvas", "casual"],
    rating: 4.3,
    reviewCount: 215,
    inventory: "in_stock",
    badge: "sale",
    variants: [
      { type: "color", options: ["White", "Black", "Tan"] },
      { type: "size", options: ["37", "38", "39", "40", "41", "42", "43", "44"] },
    ],
    specifications: {
      "Upper": "100% Canvas",
      "Sole": "Vulcanized rubber",
      "Insole": "Removable OrthoLite",
    },
  },
  {
    id: "commuter-tote",
    slug: "structured-commuter-tote",
    name: "Structured Commuter Tote",
    shortDescription: "Waxed canvas tote with padded laptop sleeve (fits 15.6-inch) and magnetic closure.",
    fullDescription:
      "Built for the daily commute without compromising on looks. The waxed cotton canvas exterior repels light rain and develops a patina with use. Inside, a padded sleeve comfortably fits laptops up to 15.6 inches, and two open pockets organize your essentials. The leather grab handles and adjustable cotton strap offer two carry options.",
    category: "fashion",
    subcategory: "bags",
    price: 2890,
    images: [
      { src: "/images/products/commuter-tote.jpg", alt: "Structured Commuter Tote in dark olive", width: 800, height: 900 },
    ],
    tags: ["bag", "tote", "commuter", "laptop bag", "canvas"],
    rating: 4.7,
    reviewCount: 134,
    inventory: "in_stock",
    badge: "featured",
    isFeatured: true,
    variants: [{ type: "color", options: ["Dark Olive", "Black", "Tan"] }],
    specifications: {
      "Exterior": "Waxed cotton canvas",
      "Laptop capacity": "Up to 15.6-inch",
      "Closure": "Magnetic snap",
      "Carry options": "Handles + adjustable strap",
    },
  },

  // ── Sports & Outdoors ────────────────────────────────────────────────────
  {
    id: "insulated-trail-bottle",
    slug: "insulated-trail-bottle-750ml",
    name: "Insulated Trail Bottle 750 ml",
    shortDescription: "Double-wall vacuum bottle keeps drinks cold 24 h or hot 12 h.",
    fullDescription:
      "Made from 18/8 food-grade stainless steel with a double-wall vacuum insulation. The wide mouth accepts ice cubes and a straw lid (included). The powder coat finish is scratch-resistant and provides a secure grip in wet hands. BPA-free lid seals with a quarter-turn. Fits most 750 ml cages on bikes and backpacks.",
    category: "sports-outdoors",
    subcategory: "hydration",
    price: 890,
    originalPrice: 1190,
    images: [
      { src: "/images/products/trail-bottle.jpg", alt: "Insulated Trail Bottle 750 ml in forest green", width: 800, height: 1100 },
    ],
    tags: ["water bottle", "insulated", "sports", "trail", "hydration"],
    rating: 4.8,
    reviewCount: 376,
    inventory: "in_stock",
    badge: "bestseller",
    variants: [{ type: "color", options: ["Forest Green", "Slate Blue", "Black"] }],
    specifications: {
      "Capacity": "750 ml",
      "Material": "18/8 Stainless Steel",
      "Cold retention": "24 h",
      "Hot retention": "12 h",
      "BPA-free": "Yes",
    },
  },
  {
    id: "training-bag",
    slug: "lightweight-training-bag",
    name: "Lightweight Training Bag 35L",
    shortDescription: "35L gym bag with ventilated shoe compartment and padded laptop pocket.",
    fullDescription:
      "The 35-litre main compartment handles a full change of clothes plus gear for a gym session or short hike. A dedicated ventilated shoe pocket at the base keeps footwear separate. The padded 15-inch laptop sleeve doubles as a clean-clothes compartment. 600D polyester resists light rain; YKK zippers on all main openings.",
    category: "sports-outdoors",
    subcategory: "bags",
    price: 2490,
    images: [
      { src: "/images/products/training-bag.jpg", alt: "Lightweight Training Bag 35L in navy", width: 800, height: 800 },
    ],
    tags: ["gym bag", "sports bag", "training", "duffel"],
    rating: 4.5,
    reviewCount: 98,
    inventory: "in_stock",
    badge: "new",
    isNew: true,
    variants: [{ type: "color", options: ["Navy", "Charcoal", "Olive"] }],
    specifications: {
      "Capacity": "35 L",
      "Material": "600D polyester",
      "Laptop pocket": "Up to 15 inch",
      "Shoe compartment": "Ventilated",
    },
  },
  {
    id: "resistance-set",
    slug: "compact-resistance-set",
    name: "Compact Resistance Band Set",
    shortDescription: "5 resistance levels, 2 looped bands, door anchor and exercise guide.",
    fullDescription:
      "Train anywhere with this set of five fabric-coated resistance bands in light, medium, heavy, extra-heavy, and monster resistance. Two closed-loop hip bands and three open-bands cover upper and lower body exercises. The metal-ring door anchor adds rowing and pull-down variations. A folded exercise card included in the mesh carry bag covers 20 exercises.",
    category: "sports-outdoors",
    subcategory: "equipment",
    price: 1190,
    images: [
      { src: "/images/products/resistance-set.jpg", alt: "Compact Resistance Band Set laid out with door anchor", width: 800, height: 640 },
    ],
    tags: ["resistance bands", "fitness", "home gym", "training"],
    rating: 4.4,
    reviewCount: 261,
    inventory: "in_stock",
    specifications: {
      "Bands": "5 levels + 2 loop bands",
      "Material": "Latex with fabric sleeve",
      "Accessories": "Door anchor, exercise guide, mesh bag",
    },
  },

  // ── Accessories ──────────────────────────────────────────────────────────
  {
    id: "canvas-bifold-wallet",
    slug: "canvas-bifold-wallet",
    name: "Canvas Bifold Wallet",
    shortDescription: "Slim canvas wallet with RFID-blocking layer and 6 card slots.",
    fullDescription:
      "A wallet that handles the essentials without the bulk. Six card slots hold your day-to-day cards with easy access, an ID window provides instant visibility, and a full-width bill pocket handles banknotes flat. The RFID-blocking inner lining protects contactless cards. Heavy-duty canvas exterior resists water and daily wear.",
    category: "accessories",
    subcategory: "wallets",
    price: 690,
    images: [
      { src: "/images/products/canvas-wallet.jpg", alt: "Canvas Bifold Wallet in tan", width: 800, height: 640 },
    ],
    tags: ["wallet", "rfid", "canvas", "accessories"],
    rating: 4.3,
    reviewCount: 72,
    inventory: "in_stock",
    variants: [{ type: "color", options: ["Tan", "Black", "Navy"] }],
    specifications: {
      "Cards": "6 slots + 1 ID window",
      "RFID": "Yes",
      "Material": "Canvas exterior, nylon lining",
    },
  },
  {
    id: "field-watch",
    slug: "field-watch-36mm",
    name: "Field Watch 36 mm",
    shortDescription: "Japanese quartz movement, sapphire-coated mineral glass, 5 ATM water resistance.",
    fullDescription:
      "A modern interpretation of the classic field watch. The 36 mm brushed stainless case is sized for comfortable all-day wear. The Japanese Miyota quartz movement is accurate to ±15 sec/year. A sapphire-coated mineral glass crystal resists scratches, and 5 ATM water resistance handles rain and handwashing without stress. The quick-release strap swaps in 30 seconds.",
    category: "accessories",
    subcategory: "watches",
    price: 4890,
    originalPrice: 5990,
    images: [
      { src: "/images/products/field-watch.jpg", alt: "Field Watch 36 mm on olive strap", width: 800, height: 800 },
    ],
    tags: ["watch", "field watch", "quartz", "accessories"],
    rating: 4.6,
    reviewCount: 57,
    inventory: "in_stock",
    badge: "sale",
    isFeatured: true,
    variants: [{ type: "color", options: ["Cream dial / Olive strap", "Black dial / Black strap"] }],
    specifications: {
      "Case": "36 mm brushed stainless steel",
      "Movement": "Miyota Japanese quartz",
      "Crystal": "Sapphire-coated mineral",
      "Water resistance": "5 ATM",
      "Strap": "Quick-release, 20 mm",
    },
  },

  // ── Kids & Family ────────────────────────────────────────────────────────
  {
    id: "wooden-activity-blocks",
    slug: "wooden-activity-blocks",
    name: "Wooden Activity Blocks — 24 piece",
    shortDescription: "Natural rubberwood blocks in shapes, letters and numbers for ages 1–5.",
    fullDescription:
      "Twenty-four chunky blocks in six geometric shapes cover the classic stacking and sorting fundamentals. One face on each block features a letter or number, so the set grows with children as letter recognition develops. Natural rubberwood finish; water-based, non-toxic paint meets EN 71 toy safety standards. Arrives in a canvas drawstring bag.",
    category: "kids-family",
    subcategory: "toys",
    price: 1290,
    images: [
      { src: "/images/products/wooden-blocks.jpg", alt: "24-piece wooden activity blocks in natural finish", width: 800, height: 800 },
    ],
    tags: ["toys", "kids", "blocks", "wooden", "educational"],
    rating: 4.9,
    reviewCount: 142,
    inventory: "in_stock",
    badge: "bestseller",
    specifications: {
      "Pieces": "24",
      "Material": "Rubberwood, water-based paint",
      "Age": "12 months +",
      "Safety": "EN 71",
    },
  },
  {
    id: "adjustable-study-lamp",
    slug: "adjustable-kids-study-lamp",
    name: "Adjustable Kids Study Lamp",
    shortDescription: "Eye-care LED lamp with auto-dimming and focus/study modes for kids' desks.",
    fullDescription:
      "Designed around children's developing eyes. The LED panel uses flicker-free technology with a CRI >95 to render colours accurately without straining eyes. Four modes cover study, reading, relaxation, and night light. The arm extends, rotates, and tilts to keep the work area evenly lit without harsh shadows. Auto-dim activates after 30 minutes as a reminder to rest.",
    category: "kids-family",
    subcategory: "lighting",
    price: 1890,
    originalPrice: 2490,
    images: [
      { src: "/images/products/kids-study-lamp.jpg", alt: "Adjustable Kids Study Lamp on a desk", width: 800, height: 1000 },
    ],
    tags: ["lamp", "kids", "study lamp", "led", "eye care"],
    rating: 4.7,
    reviewCount: 88,
    inventory: "in_stock",
    badge: "sale",
    variants: [{ type: "color", options: ["White", "Yellow"] }],
    specifications: {
      "Technology": "Flicker-free LED, CRI >95",
      "Modes": "4 (study, read, relax, night)",
      "Auto-dim": "After 30 min",
      "Power": "USB-C, 12 W",
    },
  },
  {
    id: "everyday-lunch-kit",
    slug: "everyday-school-lunch-kit",
    name: "Everyday School Lunch Kit",
    shortDescription: "Leak-proof bento box, insulated pouch and stainless drink bottle — set of 3.",
    fullDescription:
      "Everything for a packed lunch in one matched set. The three-compartment bento box has a silicone sealing ring on each tier to prevent leaks in a bag. The insulated pouch keeps the box at temperature for four hours. The 400 ml stainless drink bottle has a loop lid and fits standard-sized bag pockets. All items are BPA-free and dishwasher-safe.",
    category: "kids-family",
    subcategory: "lunchware",
    price: 1590,
    images: [
      { src: "/images/products/lunch-kit.jpg", alt: "School Lunch Kit: bento box, pouch, and drink bottle", width: 800, height: 700 },
    ],
    tags: ["lunch box", "bento", "kids", "school", "family"],
    rating: 4.6,
    reviewCount: 109,
    inventory: "in_stock",
    badge: "new",
    isNew: true,
    variants: [{ type: "color", options: ["Teal", "Lilac", "Charcoal"] }],
    specifications: {
      "Box compartments": "3 (leak-proof)",
      "Bottle capacity": "400 ml",
      "Insulation": "4 h (pouch)",
      "BPA-free": "Yes",
      "Dishwasher": "Safe",
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew || p.badge === "new");
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
