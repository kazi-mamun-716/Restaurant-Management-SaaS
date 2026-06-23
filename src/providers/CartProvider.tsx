'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { FoodItem } from '@/types';

export interface CartItem {
  foodItemId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  total: number;
  addItem: (item: FoodItem, quantity?: number) => void;
  removeItem: (foodItemId: string) => void;
  updateQuantity: (foodItemId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (foodItemId: string) => boolean;
  getItemQuantity: (foodItemId: string) => number;
}

const CartContext = createContext<CartContextType | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const addItem = useCallback((item: FoodItem, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.foodItemId === item.id);
      if (existing) {
        return prev.map((i) =>
          i.foodItemId === item.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [
        ...prev,
        {
          foodItemId: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((foodItemId: string) => {
    setItems((prev) => prev.filter((i) => i.foodItemId !== foodItemId));
  }, []);

  const updateQuantity = useCallback((foodItemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.foodItemId !== foodItemId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.foodItemId === foodItemId ? { ...i, quantity } : i
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const isInCart = useCallback(
    (foodItemId: string) => items.some((i) => i.foodItemId === foodItemId),
    [items]
  );

  const getItemQuantity = useCallback(
    (foodItemId: string) => items.find((i) => i.foodItemId === foodItemId)?.quantity ?? 0,
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        total,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isInCart,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
