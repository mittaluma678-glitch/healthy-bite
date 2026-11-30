import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';

const CartContext = createContext();

const INITIAL_CART = [
  {
    id: "chilla",
    name: "Sprouted Moong & Paneer Chilla (2 pcs)",
    subtitle: "2 pcs • Mint chutney included",
    price: 139,
    quantity: 1,
    image: PRODUCTS.find(p => p.id === "chilla")?.image || "",
    isVeg: true,
    portion: "Standard (2 pcs)",
    dips: ["Classic Mint-Coriander Chutney"]
  },
  {
    id: "quinoa-bowl",
    name: "Zesty Quinoa & Roasted Chickpea Bowl",
    subtitle: "350g • Tahini dressing included",
    price: 189,
    quantity: 1,
    image: PRODUCTS.find(p => p.id === "quinoa-bowl")?.image || "",
    isVeg: true,
    portion: "Standard Bowl (350g)",
    dips: ["Creamy Lemon Tahini Dressing"]
  },
  {
    id: "berry-smoothie",
    name: "Wild Berry & Chia Seed Cold-Pressed Smoothie",
    subtitle: "300ml • Almond milk base",
    price: 129,
    quantity: 1,
    image: PRODUCTS.find(p => p.id === "berry-smoothie")?.image || "",
    isVeg: true,
    portion: "Glass Bottle (300ml)",
    dips: []
  }
];

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('healthybite_cart');
      return saved ? JSON.parse(saved) : INITIAL_CART;
    } catch (e) {
      return INITIAL_CART;
    }
  });

  const [promoCode, setPromoCode] = useState("HEALTHY25");
  const [promoApplied, setPromoApplied] = useState(true);
  const [deliveryAddress, setDeliveryAddress] = useState({
    title: "Campus Hub",
    line1: "Room 304, Kaveri Hostel",
    line2: "Christ University Main Campus, Bengaluru",
    alt: "Desk 4B, WeWork Koramangala"
  });
  const [deliveryNote, setDeliveryNote] = useState("Leave at hostel gate, Call on arrival");

  useEffect(() => {
    try {
      localStorage.setItem('healthybite_cart', JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  }, [items]);

  const addToCart = (product, qty = 1, options = {}) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id && item.portion === (options.portion || "Standard (2 pcs)"));
      const extraPortionCost = options.extraPortionCost || 0;
      const extraDipsCost = options.extraDipsCost || 0;
      const unitPrice = product.price + extraPortionCost + extraDipsCost;

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + qty
        };
        return next;
      } else {
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            subtitle: product.subtitle || `${product.prepTime} • Fresh prep`,
            price: unitPrice,
            quantity: qty,
            image: product.image,
            isVeg: product.isVeg,
            portion: options.portion || "Standard",
            dips: options.dips || []
          }
        ];
      }
    });
  };

  const updateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      removeFromCart(id);
      return;
    }
    setItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQty } : item));
  };

  const incrementQuantity = (id) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decrementQuantity = (id) => {
    setItems(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing && existing.quantity <= 1) {
        return prev.filter(item => item.id !== id);
      }
      return prev.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item);
    });
  };

  const removeFromCart = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
  };

  const getItemQuantity = (id) => {
    const item = items.find(i => i.id === id);
    return item ? item.quantity : 0;
  };

  // Financial calculations
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  // 25% discount if HEALTHY25 applied
  const discountAmount = promoApplied ? Math.round(subtotal * 0.25) : 0;
  
  // Delivery is free over ₹350 or ₹25 flat for campus express
  const deliveryFee = subtotal > 350 || subtotal === 0 ? 0 : 25;
  const packagingFee = items.length > 0 ? 15 : 0;
  const taxes = items.length > 0 ? Math.round((subtotal - discountAmount) * 0.05) : 0;
  
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee + packagingFee + taxes);

  const applyPromo = (code) => {
    if (code.trim().toUpperCase() === "HEALTHY25") {
      setPromoCode("HEALTHY25");
      setPromoApplied(true);
      return { success: true, message: "Code HEALTHY25 applied! 25% discount unlocked." };
    } else if (code.trim().toUpperCase() === "CAMPUS99") {
      setPromoCode("CAMPUS99");
      setPromoApplied(true);
      return { success: true, message: "Student Campus pass applied!" };
    }
    return { success: false, message: "Invalid coupon code. Try HEALTHY25" };
  };

  const removePromo = () => {
    setPromoApplied(false);
    setPromoCode("");
  };

  return (
    <CartContext.Provider value={{
      items,
      totalItemsCount,
      subtotal,
      discountAmount,
      deliveryFee,
      packagingFee,
      taxes,
      grandTotal,
      promoCode,
      promoApplied,
      applyPromo,
      removePromo,
      deliveryAddress,
      setDeliveryAddress,
      deliveryNote,
      setDeliveryNote,
      addToCart,
      updateQuantity,
      incrementQuantity,
      decrementQuantity,
      removeFromCart,
      clearCart,
      getItemQuantity
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
