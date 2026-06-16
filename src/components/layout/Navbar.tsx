'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ShoppingCart, User, LogIn, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/AuthProvider';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/reservation', label: 'Reservation' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading, isAuthenticated } = useAuth();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isDashboard = pathname.startsWith('/dashboard');

  if (isDashboard) return null;

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/80 dark:bg-black/80 backdrop-blur-xl shadow-lg shadow-black/5'
            : 'bg-transparent'
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-shadow">
                <span className="text-lg font-bold text-white">R</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold tracking-tight">
                  <span className="text-primary">Savory</span>
                  <span className="text-foreground">Bites</span>
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200',
                    pathname === link.href
                      ? 'text-primary'
                      : 'text-foreground/70 hover:text-foreground hover:bg-secondary/50'
                  )}
                >
                  {pathname === link.href && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-primary/5 rounded-xl"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <Button variant="ghost" size="icon" className="relative" asChild>
                  <Link href="/dashboard">
                    <User className="h-5 w-5" />
                  </Link>
                </Button>
              ) : (
                <Button variant="ghost" size="sm" className="hidden sm:inline-flex gap-1.5" asChild>
                  <Link href="/login">
                    <LogIn className="h-4 w-4" />
                    Sign In
                  </Link>
                </Button>
              )}
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                  0
                </span>
              </Button>
              <a
                href="tel:+15551234567"
                className="hidden md:inline-flex items-center gap-2 rounded-xl border border-input bg-background/50 px-4 py-2 text-sm font-medium hover:bg-secondary/50 transition-all duration-200"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span>(555) 123-4567</span>
              </a>
              <Button
                size="sm"
                className="hidden sm:inline-flex shadow-lg shadow-primary/25"
                asChild
              >
                <Link href="/reservation">Book a Table</Link>
              </Button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden rounded-xl p-2 hover:bg-secondary/50 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-40 lg:hidden"
          >
            <div className="mx-4 rounded-2xl border bg-card/95 backdrop-blur-xl shadow-2xl p-4">
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all',
                      pathname === link.href
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground/70 hover:bg-secondary/50 hover:text-foreground'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-3 flex flex-col gap-2 pt-3 border-t">
                  {isAuthenticated ? (
                    <>
                      <Button size="sm" variant="outline" asChild>
                        <Link href="/dashboard">
                          <LayoutDashboard className="h-4 w-4 mr-1.5" />
                          Dashboard
                        </Link>
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => signOut({ callbackUrl: '/' })}>
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <Button size="sm" variant="outline" asChild>
                      <Link href="/login">
                        <LogIn className="h-4 w-4 mr-1.5" />
                        Sign In
                      </Link>
                    </Button>
                  )}
                  <Button size="sm" asChild>
                    <Link href="/reservation">Book a Table</Link>
                  </Button>
                  <a
                    href="tel:+15551234567"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-input px-4 py-2.5 text-sm font-medium"
                  >
                    <Phone className="h-4 w-4" />
                    (555) 123-4567
                  </a>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
