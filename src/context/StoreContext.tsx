import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, SareeColorVariant, SareeProduct, WishlistItem } from "../types/saree";
import { SAREES } from "../data/sarees";

const VALID_PRODUCT_IDS = new Set(SAREES.map((s) => s.id));

const CART_STORAGE_KEY = "js_peacock_cart_v1";
const WISHLIST_STORAGE_KEY = "js_peacock_wishlist_v1";

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: WishlistItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  addToCart: (product: SareeProduct, color: SareeColorVariant, quantity?: number) => void;
  removeFromCart: (cartKey: string) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  clearCart: () => void;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (product: SareeProduct, preferredColorId?: string) => void;
  removeFromWishlist: (productId: string) => void;
  toast: ToastMessage | null;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, []).filter((item) =>
      VALID_PRODUCT_IDS.has(item.productId)
    )
  );
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() =>
    readStorage<WishlistItem[]>(WISHLIST_STORAGE_KEY, []).filter((item) =>
      VALID_PRODUCT_IDS.has(item.productId)
    )
  );
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  const addToCart = useCallback(
    (product: SareeProduct, color: SareeColorVariant, quantity = 1) => {
      const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
      // Composite key ensures the same saree design in two different colors stays as separate cart items
      const cartKey = `${product.id}__${color.id}`;
      setCart((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartKey === cartKey);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.min(20, updated[existingIndex].quantity + safeQty),
          };
          return updated;
        }
        const nextItem: CartItem = {
          cartKey,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          categoryLabel: product.categoryLabel,
          colorId: color.id,
          colorName: color.name,
          swatchHex: color.swatchHex,
          imageSrc: color.imageSrc,
          baseImageSrc: product.baseImageSrc,
          recolor: color.recolor,
          price: product.price,
          quantity: safeQty,
        };
        return [...prev, nextItem];
      });
      showToast(`Added ${product.name} (${color.name}) to cart`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const updateQuantity = useCallback((cartKey: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
      return;
    }
    const safeQty = Math.min(20, Math.floor(quantity));
    setCart((prev) =>
      prev.map((item) => (item.cartKey === cartKey ? { ...item, quantity: safeQty } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.some((item) => item.productId === productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (product: SareeProduct, preferredColorId?: string) => {
      setWishlist((prev) => {
        const exists = prev.some((item) => item.productId === product.id);
        if (exists) {
          showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((item) => item.productId !== product.id);
        }
        showToast(`Saved ${product.name} to wishlist`);
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            categoryLabel: product.categoryLabel,
            price: product.price,
            defaultColorId: preferredColorId ?? product.colors[0].id,
          },
        ];
      });
    },
    [showToast]
  );

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      isCartDrawerOpen,
      openCartDrawer: () => setIsCartDrawerOpen(true),
      closeCartDrawer: () => setIsCartDrawerOpen(false),
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isInWishlist,
      toggleWishlist,
      removeFromWishlist,
      toast,
      dismissToast: () => setToast(null),
    }),
    [
      cart,
      wishlist,
      cartCount,
      cartSubtotal,
      isCartDrawerOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isInWishlist,
      toggleWishlist,
      removeFromWishlist,
      toast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside a StoreProvider");
  }
  return ctx;
}
