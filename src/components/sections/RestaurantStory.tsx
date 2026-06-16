'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Award, ChefHat, Sparkles, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: ChefHat,
    title: 'Expert Chefs',
    description: 'Michelin-star trained chefs crafting culinary masterpieces',
  },
  {
    icon: Award,
    title: 'Premium Ingredients',
    description: 'Locally sourced, organic, and sustainably farmed produce',
  },
  {
    icon: Sparkles,
    title: 'Unique Recipes',
    description: 'Signature dishes you won\'t find anywhere else',
  },
  {
    icon: Users,
    title: 'Family Atmosphere',
    description: 'Warm, inviting space perfect for any occasion',
  },
];

export function RestaurantStory() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=85)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-card border p-6 shadow-xl max-w-[220px]">
              <div className="text-3xl font-bold text-primary">25+</div>
              <div className="text-sm text-muted-foreground mt-1">Years of Culinary Excellence</div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm">
              Our Story
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              A Passion for
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Exceptional Food
              </span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Founded in 2000, SavoryBites began as a small family-owned bistro with a simple philosophy: 
              serve unforgettable food made with love. What started as a dream has grown into one of the 
              city&apos;s most beloved dining destinations.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Every dish we serve tells a story of tradition, innovation, and an unwavering commitment 
              to quality. From farm-fresh ingredients to our carefully curated wine list, every detail 
              matters.
            </p>

            {/* Features Grid */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="shrink-0 h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">{feature.title}</div>
                    <div className="text-sm text-muted-foreground mt-0.5">
                      {feature.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
