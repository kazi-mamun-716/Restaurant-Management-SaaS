'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, LogIn, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=85)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
      </div>

      <div className="relative z-10 w-full max-w-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <Link href="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/25">
              <span className="text-xl font-bold text-white">R</span>
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-white">No Registration Needed</h1>
          <p className="text-white/60 mt-2">This is a demo restaurant management system</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="glass rounded-2xl p-8 text-center space-y-6">
            {/* Icon */}
            <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">
                Just sign in with any email
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                There&apos;s no need to create an account. Simply go to the sign in page and
                use <strong className="text-foreground">any email</strong> with{' '}
                <strong className="text-foreground">any password</strong> to access the site.
              </p>
            </div>

            {/* How it works */}
            <div className="rounded-xl bg-secondary/30 p-4 space-y-3 text-left">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="h-3.5 w-3.5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Your email is your name</p>
                  <p className="text-xs text-muted-foreground">
                    Sign in with <code className="text-primary bg-primary/5 px-1 rounded">yourname@email.com</code> and your display name will be set automatically.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Lock className="h-3.5 w-3.5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">Any password works</p>
                  <p className="text-xs text-muted-foreground">
                    Use any password to log in. Your account is created automatically on first sign in.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button size="lg" className="w-full gap-2 shadow-lg shadow-primary/25" asChild>
              <Link href="/login">
                <LogIn className="h-5 w-5" />
                Go to Sign In
              </Link>
            </Button>

            {/* Admin note */}
            <p className="text-xs text-muted-foreground">
              For admin access, use <span className="font-medium text-foreground">admin@email.com</span> with password <span className="font-medium text-foreground">pass123</span>
            </p>
          </div>
        </motion.div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-white/50 hover:text-white/80 transition-colors"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
