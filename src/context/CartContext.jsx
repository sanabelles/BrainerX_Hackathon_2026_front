import { createContext, useContext, useState, useMemo } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // Each line: { productId, qty }
  const [lines, setLines] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [promoCode, setPromoCode] = useState(null);

  function addToCart(productId, qty = 1) {
    setLines(prev => {
      const existing = prev.find(l => l.productId === productId);
      if (existing) {
        return prev.map(l => l.productId === productId ? { ...l, qty: l.qty + qty } : l);
      }
      return [...prev, { productId, qty }];
    });
  }

  function updateQty(productId, qty) {
    if (qty <= 0) return removeFromCart(productId);
    setLines(prev => prev.map(l => l.productId === productId ? { ...l, qty } : l));
  }

  function removeFromCart(productId) {
    setLines(prev => prev.filter(l => l.productId !== productId));
  }

  function clearCart() {
    setLines([]);
    setPromoCode(null);
  }

  function toggleWishlist(productId) {
    setWishlist(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  }

  const cartCount = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);

  const value = {
    lines, addToCart, updateQty, removeFromCart, clearCart, cartCount,
    wishlist, toggleWishlist,
    promoCode, setPromoCode,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
