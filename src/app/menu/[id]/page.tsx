'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, ShoppingCart, Check, ChevronLeft, Share2, Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { foodItems } from '@/data/foods';
import { formatCurrency } from '@/lib/utils';
import { useCart } from '@/providers/CartProvider';
import { useToast } from '@/components/ui/toast';
import { notFound } from 'next/navigation';

export default function DishPage() {
  const params = useParams();
  const id = params.id as string;
  const item = foodItems.find((f) => f.id === id);
  const { addItem, getItemQuantity, updateQuantity } = useCart();
  const { addToast } = useToast();
  const [quantity, setQuantity] = React.useState(1);
  const [isAdded, setIsAdded] = React.useState(false);

  if (!item || !item.isAvailable) {
    notFound();
  }

  const inCartQty = getItemQuantity(item.id);
  const isInCart = inCartQty > 0;
  const totalPrice = item.price * quantity;

  const handleAddToCart = () => {
    addItem(item, quantity);
    setQuantity(1);
    setIsAdded(true);
    addToast({
      title: 'Added to Cart',
      description: `${quantity}× ${item.name} added to your cart.`,
      variant: 'success',
    });
    setTimeout(() => setIsAdded(false), 2000);
  };

  const relatedItems = foodItems
    .filter((f) => f.category === item.category && f.id !== item.id && f.isAvailable)
    .slice(0, 3);

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Back Navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8">
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground" asChild>
          <Link href="/menu">
            <ChevronLeft className="h-4 w-4" />
            Back to Menu
          </Link>
        </Button>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="aspect-[4/3] relative">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Floating Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <Badge className="bg-white/90 text-foreground backdrop-blur-sm shadow-lg px-3 py-1.5">
                <Star className="mr-1.5 h-4 w-4 fill-yellow-400 text-yellow-400" />
                {item.rating}
              </Badge>
              {item.discountPercentage && (
                <Badge variant="destructive" className="shadow-lg px-3 py-1.5">
                  -{item.discountPercentage}% Off
                </Badge>
              )}
            </div>

            <div className="absolute top-4 right-4">
              <Button
                size="icon"
                variant="secondary"
                className="bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white rounded-full h-10 w-10"
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Category */}
            <Badge variant="outline" className="capitalize text-sm px-3 py-1">
              {item.category}
            </Badge>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              {item.name}
            </h1>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed">
              {item.description}
            </p>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-primary">
                {formatCurrency(item.price)}
              </span>
              {item.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  {formatCurrency(item.originalPrice)}
                </span>
              )}
              {item.discountPercentage && (
                <Badge variant="destructive" className="text-sm">
                  Save {item.discountPercentage}%
                </Badge>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-border" />

            {/* Key Info */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-secondary/50 rounded-xl p-4 text-center">
                <Star className="h-5 w-5 text-yellow-400 mx-auto mb-1 fill-yellow-400" />
                <div className="text-lg font-semibold">{item.rating}</div>
                <div className="text-xs text-muted-foreground">Rating</div>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4 text-center">
                <ShoppingCart className="h-5 w-5 text-primary mx-auto mb-1" />
                <div className="text-lg font-semibold">In Stock</div>
                <div className="text-xs text-muted-foreground">Availability</div>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4 text-center col-span-2 sm:col-span-1">
                <Clock className="h-5 w-5 text-primary mx-auto mb-1" />
                <div className="text-lg font-semibold">15-25 min</div>
                <div className="text-xs text-muted-foreground">Prep Time</div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="bg-secondary/30 rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Quantity
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="flex items-center justify-center h-10 w-10 rounded-xl border border-input bg-background hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <motion.span
                    key={quantity}
                    initial={{ scale: 1.2, opacity: 0.5 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-2xl font-bold w-10 text-center tabular-nums"
                  >
                    {quantity}
                  </motion.span>
                  <button
                    onClick={() => setQuantity(Math.min(99, quantity + 1))}
                    disabled={quantity >= 99}
                    className="flex items-center justify-center h-10 w-10 rounded-xl border border-input bg-background hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* In-cart indicator */}
              {isInCart && (
                <div className="mt-3 flex items-center justify-between pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">Already in cart</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, inCartQty - 1)}
                      className="flex items-center justify-center h-7 w-7 rounded-lg border border-input hover:bg-secondary transition-all"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-sm font-semibold w-6 text-center">{inCartQty}</span>
                    <button
                      onClick={() => updateQuantity(item.id, inCartQty + 1)}
                      className="flex items-center justify-center h-7 w-7 rounded-lg border border-input hover:bg-secondary transition-all"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => updateQuantity(item.id, 0)}
                      className="flex items-center justify-center h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10 transition-all ml-1"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Add to Cart Button */}
            <AnimatePresence mode="wait">
              {isAdded ? (
                <motion.div
                  key="added"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <Button
                    size="xl"
                    className="w-full gap-3 text-lg shadow-xl shadow-green-500/25 bg-green-600 hover:bg-green-700 border-0"
                    disabled
                  >
                    <Check className="h-5 w-5" />
                    Added to Cart!
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="add"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <Button
                    size="xl"
                    onClick={handleAddToCart}
                    className="w-full gap-3 text-lg shadow-xl shadow-primary/25 group"
                  >
                    <ShoppingCart className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    Add to Cart — {formatCurrency(totalPrice)}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-green-500" />
                Fresh Ingredients
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-green-500" />
                Chef Prepared
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-green-500" />
                Quality Guaranteed
              </span>
            </div>
          </motion.div>
        </div>

        {/* Related Items */}
        {relatedItems.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">
              More from <span className="text-primary capitalize">{item.category}</span>
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedItems.map((related) => (
                <Link key={related.id} href={`/menu/${related.id}`}>
                  <div className="group rounded-2xl overflow-hidden border border-border/50 bg-card hover:shadow-xl hover:border-primary/20 transition-all duration-300">
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                        style={{ backgroundImage: `url(${related.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <Badge variant="secondary" className="bg-white/90 text-foreground backdrop-blur-sm">
                          <Star className="mr-1 h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {related.rating}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-1">{related.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">{related.description}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">{formatCurrency(related.price)}</span>
                        <span className="text-xs text-muted-foreground">View Dish →</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </main>
  );
}
