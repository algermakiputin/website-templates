import { JournalPost } from "@/types/commerce";

export const siteConfig = {
  name: "NORTH / LOOM",
  tagline: "Everyday pieces, considered.",
  description:
    "NORTH / LOOM is a Filipino fashion label offering considered everyday clothing, footwear, bags, and accessories. Designed for durability, comfort, and quiet style.",
  url: "https://northloom.ph",
  locale: "en-PH",
  currency: "PHP",
  freeShippingThreshold: 3500,
  social: {
    instagram: "#",
    facebook: "#",
    tiktok: "#",
  },
  contact: {
    email: "hello@northloom.ph",
    support: "/about#contact",
  },
};

export const categoryLinks = [
  { label: "Women", href: "/shop?audience=women" },
  { label: "Men", href: "/shop?audience=men" },
  { label: "Clothing", href: "/shop?category=clothing" },
  { label: "Footwear", href: "/shop?category=footwear" },
  { label: "Bags", href: "/shop?category=bags" },
  { label: "Accessories", href: "/shop?category=accessories" },
];

export const navLinks = [
  { label: "New", href: "/shop?badge=new" },
  { label: "Women", href: "/shop?audience=women" },
  { label: "Men", href: "/shop?audience=men" },
  { label: "Accessories", href: "/shop?category=accessories" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
];

export const journalPosts: JournalPost[] = [
  {
    slug: "smaller-better-wardrobe",
    title: "Building a smaller, better wardrobe",
    excerpt:
      "On choosing fewer things that work harder — and why the most considered wardrobe is rarely the largest one.",
    image: "/images/journal/wardrobe-edit.jpg",
    date: "2026-07-18",
    readTime: "4 min read",
  },
  {
    slug: "five-ways-relaxed-tailoring",
    title: "Five ways to style relaxed tailoring",
    excerpt:
      "Relaxed tailoring is easy to get right when you understand the proportions. These five combinations cover most situations.",
    image: "/images/journal/tailoring.jpg",
    date: "2026-07-04",
    readTime: "5 min read",
  },
  {
    slug: "everyday-bag-guide",
    title: "The everyday bag guide",
    excerpt:
      "What to look for in a bag you'll carry every day — construction, capacity, and the details that make the difference over time.",
    image: "/images/journal/everyday-bag.jpg",
    date: "2026-06-20",
    readTime: "6 min read",
  },
];

export const footerLinks = {
  information: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/about#careers" },
    { label: "Press", href: "/about#press" },
    { label: "Store Locator", href: "/about#stores" },
  ],
  customerCare: [
    { label: "Returns & Exchanges", href: "/returns" },
    { label: "Shipping Info", href: "/shipping" },
    { label: "Size Guide", href: "/size-guide" },
    { label: "Contact Us", href: "/about#contact" },
  ],
};
