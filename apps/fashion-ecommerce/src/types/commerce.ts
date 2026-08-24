export type ProductAudience = "women" | "men" | "unisex";
export type ProductCategory = "clothing" | "footwear" | "bags" | "accessories";
export type ProductBadge = "new" | "sale" | "bestseller";
export type InventoryStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  audience: ProductAudience;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  sizes: string[];
  colors: ProductColor[];
  tags: string[];
  badge?: ProductBadge;
  inventory: InventoryStatus;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { productId: string; size: string; color: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; size: string; color: string; quantity: number } }
  | { type: "CLEAR_CART" };

export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
}
