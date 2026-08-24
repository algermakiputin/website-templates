"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
  useCallback,
} from "react";
import type {
  CartItem,
  CartState,
  CartAction,
  WishlistItem,
} from "@/types/commerce";

// ── Cart reducer ─────────────────────────────────────────────────────────

function variantKey(item: CartItem): string {
  return `${item.productId}::${JSON.stringify(item.selectedVariants ?? {})}`;
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const key = variantKey(action.payload);
      const existing = state.items.findIndex(
        (i) => variantKey(i) === key
      );
      if (existing >= 0) {
        const items = [...state.items];
        items[existing] = {
          ...items[existing],
          quantity: items[existing].quantity + action.payload.quantity,
        };
        return { items };
      }
      return { items: [...state.items, action.payload] };
    }
    case "REMOVE_ITEM": {
      return {
        items: state.items.filter(
          (i) =>
            !(
              i.productId === action.payload.productId &&
              (action.payload.variantKey === undefined ||
                variantKey(i) === action.payload.variantKey)
            )
        ),
      };
    }
    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        return {
          items: state.items.filter(
            (i) =>
              !(
                i.productId === action.payload.productId &&
                (action.payload.variantKey === undefined ||
                  variantKey(i) === action.payload.variantKey)
              )
          ),
        };
      }
      return {
        items: state.items.map((i) => {
          if (
            i.productId === action.payload.productId &&
            (action.payload.variantKey === undefined ||
              variantKey(i) === action.payload.variantKey)
          ) {
            return { ...i, quantity: action.payload.quantity };
          }
          return i;
        }),
      };
    }
    case "CLEAR_CART":
      return { items: [] };
    default:
      return state;
  }
}

// ── Context types ─────────────────────────────────────────────────────────

interface CommerceContextValue {
  // Cart
  cart: CartState;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, vKey?: string) => void;
  updateQuantity: (productId: string, quantity: number, vKey?: string) => void;
  clearCart: () => void;
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  // Wishlist
  wishlist: WishlistItem[];
  wishlistCount: number;
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  // Announce
  announcement: string;
}

const CommerceContext = createContext<CommerceContextValue | null>(null);

// ── Provider ──────────────────────────────────────────────────────────────

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function CommerceProvider({ children }: { children: React.ReactNode }) {
  const [cart, dispatch] = useReducer(
    cartReducer,
    { items: [] } as CartState,
    (initial) => loadFromStorage<CartState>("martiva_cart", initial)
  );
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() =>
    loadFromStorage<WishlistItem[]>("martiva_wishlist", [])
  );
  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // Persist cart
  useEffect(() => {
    localStorage.setItem("martiva_cart", JSON.stringify(cart));
  }, [cart]);

  // Persist wishlist
  useEffect(() => {
    localStorage.setItem("martiva_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const announce = useCallback((msg: string) => {
    setAnnouncement(msg);
    setTimeout(() => setAnnouncement(""), 3000);
  }, []);

  const addToCart = useCallback(
    (item: CartItem) => {
      dispatch({ type: "ADD_ITEM", payload: item });
      announce(`${item.name} added to cart`);
    },
    [announce]
  );

  const removeFromCart = useCallback((productId: string, vKey?: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { productId, variantKey: vKey } });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, vKey?: string) => {
      dispatch({
        type: "UPDATE_QUANTITY",
        payload: { productId, quantity, variantKey: vKey },
      });
    },
    []
  );

  const clearCart = useCallback(() => dispatch({ type: "CLEAR_CART" }), []);

  const addToWishlist = useCallback(
    (item: WishlistItem) => {
      setWishlist((prev) => {
        if (prev.some((w) => w.productId === item.productId)) return prev;
        announce(`${item.name} saved to wishlist`);
        return [...prev, item];
      });
    },
    [announce]
  );

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist((prev) => prev.filter((w) => w.productId !== productId));
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.some((w) => w.productId === productId),
    [wishlist]
  );

  const cartCount = cart.items.reduce((s, i) => s + i.quantity, 0);
  const cartSubtotal = cart.items.reduce(
    (s, i) => s + i.price * i.quantity,
    0
  );

  return (
    <CommerceContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartDrawerOpen,
        openCartDrawer: () => setCartDrawerOpen(true),
        closeCartDrawer: () => setCartDrawerOpen(false),
        wishlist,
        wishlistCount: wishlist.length,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        announcement,
      }}
    >
      {children}
      {/* Live region for screen reader announcements */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>
    </CommerceContext.Provider>
  );
}

export function useCommerce(): CommerceContextValue {
  const ctx = useContext(CommerceContext);
  if (!ctx) throw new Error("useCommerce must be used inside CommerceProvider");
  return ctx;
}
