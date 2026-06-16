'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function ContactCTA() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=85)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/85" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div className="absolute inset-0" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm bg-white/10 text-white border-white/20 backdrop-blur-sm">
            Get In Touch
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Ready for an
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
              Unforgettable Meal?
            </span>
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-lg text-white/70">
            Whether it&apos;s a romantic dinner, family celebration, or business lunch, 
            we&apos;re here to make it special.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="xl"
            className="bg-primary hover:bg-primary/90 text-white shadow-2xl shadow-primary/30 gap-2 group"
            asChild
          >
            <Link href="/reservation">
              Book a Table
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>

          <a
            href="https://wa.me/15551234567"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="xl"
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 hover:text-white gap-2 backdrop-blur-sm"
            >
              <MessageCircle className="h-5 w-5" />
              Order via WhatsApp
            </Button>
          </a>

          <a href="tel:+15551234567">
            <Button
              size="xl"
              variant="ghost"
              className="text-white/70 hover:text-white hover:bg-white/10 gap-2"
            >
              <Phone className="h-5 w-5" />
              Call Us
            </Button>
          </a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-white/50"
        >
          <span>✦ No booking fee</span>
          <span>✦ Free cancellation</span>
          <span>✦ Special dietary needs accommodated</span>
        </motion.div>
      </div>
    </section>
  );
}
