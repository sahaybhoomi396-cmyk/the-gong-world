'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, HamperBoxTier } from '@/lib/db';

export type CartItem = {
  product: Product;
  quantity: number;
};

export type HamperCartItem = {
  id: string;
  boxTier: HamperBoxTier;
  selectedItems: Product[];
  giftNote?: string;
  recipientName?: string;
  totalPrice: number;
};

type CartContextType = {
  cart: CartItem[];
  hampers: HamperCartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  addHamperToCart: (hamper: HamperCartItem) => void;
  removeHamperFromCart: (hamperId: string) => void;
  clearCart: () => void;
  totalAmount: number;
  totalItems: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hampers, setHampers] = useState<HamperCartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('gong_world_cart');
      const savedHampers = localStorage.getItem('gong_world_hampers');
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedHampers) setHampers(JSON.parse(savedHampers));
    } catch {
      // fallback
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gong_world_cart', JSON.stringify(cart));
      localStorage.setItem('gong_world_hampers', JSON.stringify(hampers));
    } catch {
      // fallback
    }
  }, [cart, hampers]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsOpen(true);
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const addHamperToCart = (hamper: HamperCartItem) => {
    setHampers((prev) => [...prev, hamper]);
    setIsOpen(true);
  };

  const removeHamperFromCart = (hamperId: string) => {
    setHampers((prev) => prev.filter((h) => h.id !== hamperId));
  };

  const clearCart = () => {
    setCart([]);
    setHampers([]);
  };

  const productsTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const hampersTotal = hampers.reduce((sum, h) => sum + h.totalPrice, 0);
  const totalAmount = productsTotal + hampersTotal;

  const totalProductItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalItems = totalProductItems + hampers.length;

  return (
    <CartContext.Provider
      value={{
        cart,
        hampers,
        isOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        addHamperToCart,
        removeHamperFromCart,
        clearCart,
        totalAmount,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
