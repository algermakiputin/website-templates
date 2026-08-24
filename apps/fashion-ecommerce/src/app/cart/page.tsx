import type { Metadata } from "next";
import CartPageClient from "./CartPageClient";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Your Bag — ${siteConfig.name}`,
  description: "Review the items in your NORTH / LOOM shopping bag.",
};

export default function CartPage() {
  return <CartPageClient />;
}
