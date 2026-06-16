'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="mx-auto max-w-md px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-8xl font-bold text-primary/20 mb-4">404</div>
          <div className="text-6xl mb-6">🍽️</div>
          <h1 className="text-3xl font-bold mb-3">Page Not Found</h1>
          <p className="text-muted-foreground mb-8">
            Oops! It seems you&apos;ve wandered off the menu. Let us guide you back to something delicious.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" asChild>
              <Link href="/">
                <Home className="mr-2 h-5 w-5" />
                Back to Home
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/menu">
                <ArrowLeft className="mr-2 h-5 w-5" />
                View Menu
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
