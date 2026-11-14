import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

const lineKey = (item) => `${item.id}__${item.color}__${item.size}`;

export const CartProvider = ({ children }) => {
  const [lines, setLines] = useState([]);

  const addItem = (item, qty = 1) => {
    setLines((prev) => {
      const key = lineKey(item);
      const existing = prev.find((l) => lineKey(l) === key);
      if (existing) {
        return prev.map((l) =>
          lineKey(l) === key ? { ...l, qty: l.qty + qty } : l
        );
      }
      return [...prev, { ...item, qty }];
    });
  };

  const removeItem = (item) => {
    setLines((prev) => prev.filter((l) => lineKey(l) !== lineKey(item)));
  };

  const updateQty = (item, qty) => {
    setLines((prev) =>
      prev.map((l) => (lineKey(l) === lineKey(item) ? { ...l, qty: Math.max(1, qty) } : l))
    );
  };

  const clearCart = () => setLines([]);

  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.price * l.qty, 0),
    [lines]
  );

  const value = { lines, addItem, removeItem, updateQty, clearCart, count, subtotal };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
