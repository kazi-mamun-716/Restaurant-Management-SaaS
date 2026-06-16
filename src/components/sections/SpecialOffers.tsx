'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Tag } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { foodItems } from '@/data/foods';
import { formatCurrency } from '@/lib/utils';

export function SpecialOffers() {
  const offers = foodItems.filter((item) => item.isSpecialOffer);

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm">
            <Tag className="mr-1.5 h-3.5 w-3.5" />
            Limited Time Offers
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Special Deals
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Don&apos;t miss out on these amazing deals. Treat yourself to something special today!
          </p>
        </motion.div>

        {/* Offers Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {offers.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border-0 bg-gradient-to-br from-card to-card/50 hover:shadow-xl transition-all duration-500">
                <div className="flex flex-col sm:flex-row">
                  {/* Image */}
                  <div className="relative h-48 sm:h-auto sm:w-48 shrink-0 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
                    
                    {/* Discount Badge */}
                    <div className="absolute top-3 left-3 sm:hidden">
                      <Badge variant="destructive" className="text-sm px-3 py-1">
                        -{item.discountPercentage}% OFF
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="flex-1 p-6">
                    <div className="hidden sm:block mb-3">
                      <Badge variant="destructive" className="text-sm px-3 py-1">
                        -{item.discountPercentage}% OFF
                      </Badge>
                    </div>

                    <h3 className="text-xl font-semibold mb-1.5">{item.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-primary">
                          {formatCurrency(item.price)}
                        </span>
                        {item.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            {formatCurrency(item.originalPrice)}
                          </span>
                        )}
                      </div>
                      <Button size="sm" className="gap-1" asChild>
                        <Link href="/menu">
                          Order Now
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Timer CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Offers valid for a limited time only. Order now!</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
