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
  trunkItems: Product[];
  selectedTrunkSlug: string;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  addHamperToCart: (hamper: HamperCartItem) => void;
  removeHamperFromCart: (hamperId: string) => void;
  addToTrunk: (product: Product) => void;
  removeFromTrunk: (productId: number) => void;
  toggleTrunkItem: (product: Product) => void;
  isInTrunk: (productId: number) => boolean;
  setSelectedTrunkSlug: (slug: string) => void;
  clearTrunkDraft: () => void;
  clearCart: () => void;
  totalAmount: number;
  totalItems: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hampers, setHampers] = useState<HamperCartItem[]>([]);
  const [trunkItems, setTrunkItems] = useState<Product[]>([]);
  const [selectedTrunkSlug, setSelectedTrunkSlug] = useState<string>('the-atelier-chest');
  const [isOpen, setIsOpen] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('gong_world_cart');
      const savedHampers = localStorage.getItem('gong_world_hampers');
      const savedTrunkItems = localStorage.getItem('gong_world_trunk_draft');
      const savedTrunkSlug = localStorage.getItem('gong_world_trunk_slug');
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedHampers) setHampers(JSON.parse(savedHampers));
      if (savedTrunkItems) setTrunkItems(JSON.parse(savedTrunkItems));
      if (savedTrunkSlug) setSelectedTrunkSlug(savedTrunkSlug);
    } catch {
      // fallback
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gong_world_cart', JSON.stringify(cart));
      localStorage.setItem('gong_world_hampers', JSON.stringify(hampers));
      localStorage.setItem('gong_world_trunk_draft', JSON.stringify(trunkItems));
      localStorage.setItem('gong_world_trunk_slug', selectedTrunkSlug);
    } catch {
      // fallback
    }
  }, [cart, hampers, trunkItems, selectedTrunkSlug]);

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

  const addToTrunk = (product: Product) => {
    setTrunkItems((prev) => (prev.some((p) => p.id === product.id) ? prev : [...prev, product]));
  };

  const removeFromTrunk = (productId: number) => {
    setTrunkItems((prev) => prev.filter((p) => p.id !== productId));
  };

  const toggleTrunkItem = (product: Product) => {
    setTrunkItems((prev) =>
      prev.some((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [...prev, product]
    );
  };

  const isInTrunk = (productId: number) => trunkItems.some((p) => p.id === productId);

  const clearTrunkDraft = () => {
    setTrunkItems([]);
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
        trunkItems,
        selectedTrunkSlug,
        isOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        addHamperToCart,
        removeHamperFromCart,
        addToTrunk,
        removeFromTrunk,
        toggleTrunkItem,
        isInTrunk,
        setSelectedTrunkSlug,
        clearTrunkDraft,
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
