"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const KEY = "aero_cart_v1";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, loaded]);

  const add = (product, ukuran, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.produkId === product.id && it.ukuran === ukuran);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [
        ...prev,
        {
          produkId: product.id,
          nama: product.nama,
          harga: product.harga,
          image: product.image,
          ukuran,
          qty,
          stok: product.stok,
        },
      ];
    });
  };

  const updateQty = (produkId, ukuran, qty) => {
    setItems((prev) =>
      prev.map((it) => (it.produkId === produkId && it.ukuran === ukuran ? { ...it, qty: Math.max(1, qty) } : it))
    );
  };

  const remove = (produkId, ukuran) => {
    setItems((prev) => prev.filter((it) => !(it.produkId === produkId && it.ukuran === ukuran)));
  };

  const clear = () => setItems([]);

  const total = useMemo(() => items.reduce((s, it) => s + it.harga * it.qty, 0), [items]);
  const count = useMemo(() => items.reduce((s, it) => s + it.qty, 0), [items]);

  return (
    <CartContext.Provider value={{ items, add, updateQty, remove, clear, total, count, loaded }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
