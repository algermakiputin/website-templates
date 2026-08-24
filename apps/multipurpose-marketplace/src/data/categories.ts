import type { Category } from "@/types/commerce";

export const categories: Category[] = [
  {
    id: "electronics",
    slug: "electronics",
    name: "Electronics",
    description:
      "Laptops, monitors, peripherals, and smart gadgets for work and play.",
    icon: "Cpu",
  },
  {
    id: "home-living",
    slug: "home-living",
    name: "Home & Living",
    description:
      "Furniture, lighting, kitchen essentials, and storage solutions for every room.",
    icon: "Home",
  },
  {
    id: "health-beauty",
    slug: "health-beauty",
    name: "Health & Beauty",
    description:
      "Skincare, grooming, vitamins, and wellness products for your daily routine.",
    icon: "Heart",
  },
  {
    id: "fashion",
    slug: "fashion",
    name: "Fashion",
    description:
      "Everyday essentials, accessories, and footwear for men and women.",
    icon: "Shirt",
  },
  {
    id: "sports-outdoors",
    slug: "sports-outdoors",
    name: "Sports & Outdoors",
    description:
      "Gear and equipment for fitness, trail, and outdoor adventures.",
    icon: "Activity",
  },
  {
    id: "accessories",
    slug: "accessories",
    name: "Accessories",
    description:
      "Bags, wallets, watches, and finishing touches for every look.",
    icon: "Watch",
  },
  {
    id: "kids-family",
    slug: "kids-family",
    name: "Kids & Family",
    description:
      "Toys, school supplies, and family essentials for growing households.",
    icon: "Baby",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
