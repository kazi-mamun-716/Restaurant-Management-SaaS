'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ShoppingCart,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  ChevronLeft,
  CreditCard,
  Shield,
  Truck,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/providers/CartProvider';
import { useToast } from '@/components/ui/toast';
import { formatCurrency } from '@/lib/utils';
import { foodItems } from '@/data/foods';

const ORDER_TYPES = [
  { value: 'dine-in', label: 'Dine In' },
  { value: 'pickup', label: 'Pickup' },
  { value: 'delivery', label: 'Delivery' },
];

const TABLE_NUMBERS = [
  { value: '', label: 'No preference' },
  ...Array.from({ length: 20 }, (_, i) => ({
    value: String(i + 1),
    label: `Table ${i + 1}`,
  })),
];

const TAX_RATE = 0.08;

export default function CartPage() {
  const router = useRouter();
  const { items, itemCount, total, updateQuantity, removeItem, clearCart, addItem } = useCart();
  const { addToast } = useToast();
  const [orderType, setOrderType] = React.useState('dine-in');
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    email: '',
    tableNumber: '',
    notes: '',
    deliveryAddress: '',
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = React.useState(false);

  const tax = total * TAX_RATE;
  const grandTotal = total + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOrderTypeChange = (type: string) => {
    setOrderType(type);
    setFormData((prev) => {
      const updates: Record<string, string> = {};
      if (type !== 'dine-in') updates.tableNumber = '';
      if (type !== 'delivery') updates.deliveryAddress = '';
      return { ...prev, ...updates };
    });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setIsSubmitting(true);
    // Simulate order placement
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsOrderPlaced(true);
    clearCart();
    addToast({
      title: 'Order Placed Successfully!',
      description: `Your order has been received, ${formData.name || 'Guest'}. It will be ready in 15-25 minutes.`,
      variant: 'success',
    });
  };

  // Empty cart state
  if (items.length === 0 && !isOrderPlaced) {
    return (
      <main className="min-h-screen pt-28 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center text-center py-20"
          >
            <div className="w-24 h-24 rounded-full bg-secondary/50 flex items-center justify-center mb-6">
              <ShoppingCart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Your cart is empty</h1>
            <p className="text-muted-foreground max-w-md mb-8">
              Looks like you haven&apos;t added anything yet. Browse our menu to find something delicious.
            </p>
            <div className="flex gap-4">
              <Button size="lg" asChild>
                <Link href="/menu">
                  Browse Menu
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  // Order placed success state
  if (isOrderPlaced) {
    return (
      <main className="min-h-screen pt-28 pb-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
              <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">Order Placed! 🎉</h1>
            <p className="text-lg text-muted-foreground mb-2">
              Thank you for your order, {formData.name || 'Guest'}!
            </p>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Your order has been received and is being prepared. We&apos;ll notify you when it&apos;s ready.
            </p>
            <div className="bg-secondary/30 rounded-2xl p-6 mb-8 text-left space-y-3">
              <div className="flex items-center gap-3">
                <Badge variant="info" className="px-3 py-1">
                  {formData.tableNumber ? `Table ${formData.tableNumber}` : orderType === 'pickup' ? 'Pickup' : 'Dine In'}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>🕐 Estimated prep time: 15-25 minutes</p>
                <p>💳 Payment collected at {orderType === 'delivery' ? 'delivery' : 'pickup'}</p>
              </div>
            </div>
            <div className="flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/menu">Order More</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground" asChild>
          <Link href="/menu">
            <ChevronLeft className="h-4 w-4" />
            Continue Ordering
          </Link>
        </Button>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left — Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3 space-y-6"
          >
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Your Order</h1>
              <p className="text-muted-foreground mt-1">
                {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
              </p>
            </div>

            {/* Cart Items */}
            <div className="space-y-1">
              {items.map((item) => (
                <motion.div
                  key={item.foodItemId}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-4 p-4 rounded-2xl hover:bg-secondary/30 transition-colors group"
                >
                  {/* Image */}
                  <div className="relative h-24 w-24 rounded-xl overflow-hidden flex-shrink-0 bg-secondary/30">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/menu/${item.foodItemId}`}
                          className="font-semibold hover:text-primary transition-colors"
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
                          className="flex-shrink-0 h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-sm text-primary font-semibold mt-0.5">{formatCurrency(item.price)}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.foodItemId, item.quantity - 1)}
                          className="flex items-center justify-center h-8 w-8 rounded-lg border border-input hover:bg-secondary transition-all active:scale-90"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-semibold w-8 text-center tabular-nums">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.foodItemId, item.quantity + 1)}
                          className="flex items-center justify-center h-8 w-8 rounded-lg border border-input hover:bg-secondary transition-all active:scale-90"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-semibold tabular-nums">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Notes */}
            <div className="pt-4">
              <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                Special Instructions
              </label>
              <Textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Any allergies, dietary preferences, or special requests..."
                className="resize-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => {
                  clearCart();
                  router.push('/menu');
                  addToast({
                    title: 'Cart Cleared',
                    description: `All ${itemCount} ${itemCount === 1 ? 'item has' : 'items have'} been removed from your cart.`,
                    variant: 'error',
                  });
                }}
                className="gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Clear Cart
              </Button>
            </div>
          </motion.div>

          {/* Right — Checkout Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 lg:sticky lg:top-28"
          >
            <div className="rounded-2xl border border-border/50 bg-card shadow-xl">
              {/* Order Summary Header */}
              <div className="p-6 border-b border-border">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

                {/* Order Type Selector */}
                <div className="mb-4">
                  <div className="flex gap-2">
                    {ORDER_TYPES.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => handleOrderTypeChange(type.value)}
                        className={`flex-1 rounded-xl py-2.5 text-sm font-medium transition-all duration-200 ${
                          orderType === type.value
                            ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                            : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delivery Address */}
                {orderType === 'delivery' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mb-4 space-y-1"
                  >
                    <label className="text-sm font-medium flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                      Delivery Address <span className="text-destructive">*</span>
                    </label>
                    <Input
                      name="deliveryAddress"
                      value={formData.deliveryAddress}
                      onChange={handleInputChange}
                      placeholder="123 Main St, Apt 4B, New York, NY 10001"
                      required={orderType === 'delivery'}
                    />
                  </motion.div>
                )}

                {/* Price Breakdown */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal ({itemCount} items)</span>
                    <span className="tabular-nums">{formatCurrency(total)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Estimated Tax (8%)</span>
                    <span className="tabular-nums">{formatCurrency(tax)}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between text-base font-bold">
                    <span>Total</span>
                    <span className="tabular-nums">{formatCurrency(grandTotal)}</span>
                  </div>
                </div>
              </div>

              {/* Customer Form */}
              <form onSubmit={handlePlaceOrder} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-muted-foreground" />
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                    Phone Number <span className="text-destructive">*</span>
                  </label>
                  <Input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 123-4567"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                    Email (for confirmation)
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                  />
                </div>

                {orderType === 'dine-in' && (
                  <div className="space-y-1">
                    <label className="text-sm font-medium flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                      Table Preference
                    </label>
                    <Select
                      name="tableNumber"
                      value={formData.tableNumber}
                      onChange={handleInputChange}
                      options={TABLE_NUMBERS}
                      placeholder="Select a table"
                    />
                  </div>
                )}

                <Button
                  type="submit"
                  size="xl"
                  className="w-full gap-3 text-base shadow-xl shadow-primary/25"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-5 w-5" />
                      Place Order — {formatCurrency(grandTotal)}
                    </>
                  )}
                </Button>

                {/* Trust Indicators */}
                <div className="flex flex-col items-center gap-2 text-xs text-muted-foreground pt-1">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Shield className="h-3.5 w-3.5" /> Secure
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> 15-25 min
                    </span>
                    <span className="flex items-center gap-1">
                      <Truck className="h-3.5 w-3.5" /> Free pickup
                    </span>
                  </div>
                  <p>Pay at {orderType === 'delivery' ? 'delivery' : 'pickup'} · No card needed now</p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
