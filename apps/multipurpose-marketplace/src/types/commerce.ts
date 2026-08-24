export type ProductBadge = "new" | "sale" | "featured" | "bestseller";
export type InventoryStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface ProductVariant {
  type: "color" | "size" | "storage";
  options: string[];
}

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  images: ProductImage[];
  tags: string[];
  rating: number;
  reviewCount: number;
  inventory: InventoryStatus;
  variants?: ProductVariant[];
  badge?: ProductBadge;
  isFeatured?: boolean;
  isNew?: boolean;
  specifications?: Record<string, string>;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  productCount?: number;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: ProductImage;
  quantity: number;
  selectedVariants?: Record<string, string>;
}

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { productId: string; variantKey?: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; quantity: number; variantKey?: string } }
  | { type: "CLEAR_CART" };

export interface WishlistItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: ProductImage;
  category: string;
  rating: number;
  reviewCount: number;
}

export type SortOption =
  | "featured"
  | "newest"
  | "price_asc"
  | "price_desc"
  | "rating";

export interface FilterState {
  search: string;
  category: string;
  subcategory: string;
  availability: string;
  priceRange: [number, number] | null;
  minRating: number;
  sort: SortOption;
}
