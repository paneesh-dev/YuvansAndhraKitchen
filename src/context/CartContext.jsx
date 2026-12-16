import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';

const STORAGE_KEY = 'yuvan_andhra_cart_v1';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return parsed.map((item) => {
        const latest = PRODUCTS.find((p) => p.id === item.id || p.slug === item.slug);
        return latest ? { ...item, prices: latest.prices, image: latest.image } : item;
      });
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartBounceKey, setCartBounceKey] = useState(0);
  const [toastItem, setToastItem] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [items]);

  const addToCart = (product, weight = '250g', quantity = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.weight === weight
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          teluguName: product.teluguName,
          category: product.category,
          isVeg: product.isVeg,
          image: product.image,
          prices: product.prices,
          weight,
          quantity,
        },
      ];
    });

    setCartBounceKey((k) => k + 1);
    setToastItem({
      name: product.name,
      weight,
      quantity,
      image: product.image,
      timestamp: Date.now(),
    });
  };

  useEffect(() => {
    if (!toastItem) return;
    const timer = setTimeout(() => setToastItem(null), 2800);
    return () => clearTimeout(timer);
  }, [toastItem]);

  const removeFromCart = (productId, weight) => {
    setItems((prev) =>
      prev.filter((item) => !(item.id === productId && item.weight === weight))
    );
  };

  const updateQuantity = (productId, weight, delta) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === productId && item.weight === weight) {
            return { ...item, quantity: Math.max(0, item.quantity + delta) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const updateWeight = (productId, oldWeight, newWeight) => {
    if (oldWeight === newWeight) return;
    setItems((prev) => {
      const current = prev.find(
        (item) => item.id === productId && item.weight === oldWeight
      );
      if (!current) return prev;

      const duplicate = prev.find(
        (item) => item.id === productId && item.weight === newWeight
      );

      if (duplicate) {
        return prev
          .filter((item) => !(item.id === productId && item.weight === oldWeight))
          .map((item) =>
            item.id === productId && item.weight === newWeight
              ? { ...item, quantity: item.quantity + current.quantity }
              : item
          );
      }

      return prev.map((item) =>
        item.id === productId && item.weight === oldWeight
          ? { ...item, weight: newWeight }
          : item
      );
    });
  };

  const clearCart = () => setItems([]);

  const summary = useMemo(() => {
    let totalItems = 0;
    let subtotal = 0;
    let hasUnpricedItems = false;

    items.forEach((item) => {
      totalItems += item.quantity;
      const unitPrice = item.prices?.[item.weight];
      if (unitPrice !== null && unitPrice !== undefined && !Number.isNaN(Number(unitPrice))) {
        subtotal += Number(unitPrice) * item.quantity;
      } else {
        hasUnpricedItems = true;
      }
    });

    return { totalItems, subtotal, hasUnpricedItems };
  }, [items]);

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateWeight,
    clearCart,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    isSearchOpen,
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    cartBounceKey,
    toastItem,
    dismissToast: () => setToastItem(null),
    ...summary,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
