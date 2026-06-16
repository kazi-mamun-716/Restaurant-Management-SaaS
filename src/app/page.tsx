'use client';

import React from 'react';
import { Hero } from '@/components/sections/Hero';
import { FeaturedFoods } from '@/components/sections/FeaturedFoods';
import { Categories } from '@/components/sections/Categories';
import { SpecialOffers } from '@/components/sections/SpecialOffers';
import { RestaurantStory } from '@/components/sections/RestaurantStory';
import { Testimonials } from '@/components/sections/Testimonials';
import { ContactCTA } from '@/components/sections/ContactCTA';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedFoods />
      <Categories />
      <SpecialOffers />
      <RestaurantStory />
      <Testimonials />
      <ContactCTA />
    </main>
  );
}
