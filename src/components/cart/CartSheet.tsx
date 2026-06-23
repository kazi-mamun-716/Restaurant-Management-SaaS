'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingCart, ArrowRight, ShoppingBag, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/providers/CartProvider';
import { useToast } from '@/components/ui/toast';
import { formatCurrency } from '@/lib/utils';
import { foodItems } from '@/data/foods';

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const backdropVariants = {
  hidden: { opacity: 0, transition: { duration: 0.3 } },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

const sheetVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring' as const, damping: 30, stiffness: 300 },
  },
  exit: {
    x: '100%',
    transition: { type: 'spring' as const, damping: 30, stiffness: 300 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, duration: 0.3 },
  }),
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } },
};

export function CartSheet({ isOpen, onClose }: CartSheetProps) {
  const { items, itemCount, total, updateQuantity, removeItem, clearCart, addItem } = useCart();
  const { addToast } = useToast();

  // Lock body scroll when cart is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            key="cart-sheet"
            variants={sheetVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-sheet-title"
            className="fixed right-0 top-0 z-[70] h-full w-full max-w-md bg-background shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingCart className="h-5 w-5 text-foreground" />
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center px-1">
                      {itemCount > 99 ? '99+' : itemCount}
                    </span>
                  )}
                </div>
                <div>
                  <h2 id="cart-sheet-title" className="text-lg font-semibold">Your Cart</h2>
                  <p className="text-xs text-muted-foreground">
                    {itemCount === 0
                      ? 'Your cart is empty'
                      : `${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex items-center justify-center h-9 w-9 rounded-xl hover:bg-secondary transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                    <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">Your cart is empty</h3>
                  <p className="text-sm text-muted-foreground max-w-[220px] mb-6">
                    Looks like you haven&apos;t added anything to your cart yet.
                  </p>
                  <Button onClick={onClose} asChild>
                    <Link href="/menu">
                      Browse Menu
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {items.map((item, index) => (
                    <motion.div
                      key={item.foodItemId}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      custom={index}
                      className="flex gap-4 py-4 border-b border-border/50 last:border-b-0 group"
                    >
                      {/* Item Image */}
                      <div className="relative h-20 w-20 rounded-xl overflow-hidden flex-shrink-0 bg-secondary/30">
                        <div
                          className="absolute inset-0 bg-cover bg-center"
                          style={{ backgroundImage: `url(${item.image})` }}
                        />
                      </div>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/menu/${item.foodItemId}`}
                            onClick={onClose}
                            className="text-sm font-semibold hover:text-primary transition-colors line-clamp-1"
                          >
                            {item.name}
                          </Link>
                          <button
                            onClick={() => {
                              const removedQty = item.quantity;
                              removeItem(item.foodItemId);
                              addToast({
                                title: 'Item Removed',
                                description: `${item.name} has been removed from your cart.`,
                                variant: 'error',
                                action: {
                                  label: 'Undo',
                                  onClick: () => {
                                    const original = foodItems.find((f) => f.id === item.foodItemId);
                                    if (original) addItem(original, removedQty);
                                  },
                                },
                              });
                            }}
                            className="flex-shrink-0 h-7 w-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="text-sm font-semibold text-primary mt-1">
                          {formatCurrency(item.price)}
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => updateQuantity(item.foodItemId, item.quantity - 1)}
                              className="flex items-center justify-center h-7 w-7 rounded-lg border border-input hover:bg-secondary transition-all active:scale-90"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-sm font-semibold w-6 text-center tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.foodItemId, item.quantity + 1)}
                              className="flex items-center justify-center h-7 w-7 rounded-lg border border-input hover:bg-secondary transition-all active:scale-90"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="border-t border-border px-6 py-5 space-y-4 bg-background"
              >
                {/* Subtotal */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Subtotal</span>
                  <span className="text-lg font-bold tabular-nums">{formatCurrency(total)}</span>
                </div>

                {/* Estimated Tax + Note */}
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Estimated tax &amp; fees</span>
                  <span>Calculated at checkout</span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button size="lg" className="flex-1 gap-2 shadow-lg shadow-primary/25" asChild>
                    <Link href="/cart" onClick={onClose}>
                      <CreditCard className="h-4 w-4" />
                      Checkout
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="flex-1 gap-2" asChild>
                    <Link href="/menu" onClick={onClose}>
                      <ArrowRight className="h-4 w-4" />
                      Add More
                    </Link>
                  </Button>
                </div>

                {/* Checkout CTA */}
                <p className="text-center text-xs text-muted-foreground">
                  🛡️ Secure checkout · Free pickup or delivery
                </p>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
