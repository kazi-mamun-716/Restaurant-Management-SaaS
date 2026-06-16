'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, ChefHat, Heart, Shield, Sparkles, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ContactCTA } from '@/components/sections/ContactCTA';

const values = [
  {
    icon: ChefHat,
    title: 'Culinary Excellence',
    description: 'Our team of award-winning chefs brings creativity and precision to every dish.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every plate is prepared with genuine care and attention to detail.',
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'We source only the finest ingredients and maintain the highest standards.',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    description: 'Constantly evolving our menu with creative and seasonal offerings.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We believe in creating a welcoming space for everyone to enjoy.',
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized by top food critics and industry publications.',
  },
];

const teamMembers = [
  {
    name: 'Marco Rossi',
    role: 'Executive Chef & Founder',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&q=80',
    bio: 'Michelin-star trained chef with 20 years of culinary experience across Europe and America.',
  },
  {
    name: 'Sophie Laurent',
    role: 'Head Pastry Chef',
    image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=300&q=80',
    bio: 'French pastry chef who brings elegance and artistry to our dessert menu.',
  },
  {
    name: 'James Chen',
    role: 'Sous Chef',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&q=80',
    bio: 'Specialist in Asian fusion cuisine with a passion for bold flavors.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="relative py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=85)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm bg-white/10 text-white border-white/20 backdrop-blur-sm">
              About Us
            </Badge>
            <h1 className="text-5xl sm:text-6xl font-bold text-white tracking-tight">
              Our Story
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-white/70">
              A journey of passion, flavor, and commitment that spans over two decades
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass rounded-3xl p-8 sm:p-12 mb-16"
        >
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                From a Small Dream to
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  a Culinary Landmark
                </span>
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  SavoryBites was born in 2000 from a simple vision: to create a place where 
                  exceptional food meets genuine hospitality. What started as a 20-seat bistro 
                  has blossomed into one of the city&apos;s most celebrated dining destinations.
                </p>
                <p>
                  Our journey has been defined by an unwavering commitment to quality. We work 
                  directly with local farmers, fishermen, and artisans to source the finest 
                  seasonal ingredients. Every dish that leaves our kitchen is a testament to 
                  our dedication to culinary excellence.
                </p>
                <p>
                  Today, we continue to honor our roots while embracing innovation, creating 
                  memorable dining experiences that keep our guests coming back time and again.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=600&q=80)' }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm">
            Our Values
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight mb-6">
            What Drives Us
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="border-0 bg-card hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <value.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm">
              Our Team
            </Badge>
            <h2 className="text-4xl font-bold tracking-tight">
              Meet the Culinary Artists
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The passionate people behind every memorable meal
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="border-0 bg-card hover:shadow-lg transition-all duration-300 overflow-hidden group">
                  <div className="aspect-[4/5] overflow-hidden">
                    <div
                      className="h-full w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                      style={{ backgroundImage: `url(${member.image})` }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold">{member.name}</h3>
                    <p className="text-sm text-primary font-medium">{member.role}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-16">
          {[
            { value: '25+', label: 'Years of Excellence' },
            { value: '200+', label: 'Menu Items' },
            { value: '50K+', label: 'Happy Customers' },
            { value: '15+', label: 'Industry Awards' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-card border"
            >
              <div className="text-3xl sm:text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <ContactCTA />
    </main>
  );
}
