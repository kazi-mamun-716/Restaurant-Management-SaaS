'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ShoppingCart, User, LogIn, LayoutDashboard, LogOut, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/providers/AuthProvider';
import { useCart } from '@/providers/CartProvider';
import { CartSheet } from '@/components/cart/CartSheet';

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
  const { user, isLoading, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false);
  const userMenuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
                <span className={cn(
                  'text-xl font-bold tracking-tight transition-colors duration-300',
                  isScrolled ? 'text-foreground' : 'text-white'
                )}>
                  kmrbytes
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
                      ? isScrolled ? 'text-primary' : 'text-white'
                      : isScrolled
                        ? 'text-foreground/70 hover:text-foreground hover:bg-secondary/50'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                  )}
                >
                  {pathname === link.href && (
                    <motion.div
                      layoutId="nav-active"
                      className={cn(
                        'absolute inset-0 rounded-xl',
                        isScrolled ? 'bg-primary/5' : 'bg-white/10'
                      )}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {isLoading ? (
                <div className={cn('h-9 w-9 rounded-xl animate-pulse', isScrolled ? 'bg-secondary/50' : 'bg-white/20')} />
              ) : isAuthenticated ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className={cn(
                      'flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                      isScrolled
                        ? 'hover:bg-secondary/50'
                        : 'text-white hover:bg-white/10'
                    )}
                  >
                    <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-xs font-bold text-white">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </span>
                    </div>
                    <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', isUserMenuOpen ? 'rotate-180' : '', isScrolled ? 'text-muted-foreground' : 'text-white/70')} />
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.96 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="absolute right-0 top-full mt-1.5 w-56 rounded-2xl border bg-card/95 backdrop-blur-xl shadow-2xl p-1.5"
                      >
                        {/* User info */}
                        <div className="px-3 py-2.5 border-b border-border mb-1">
                          <div className="text-sm font-semibold truncate">{user?.name}</div>
                          <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
                        </div>

                        {/* Dashboard */}
                        <Link
                          href="/dashboard"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary/50 hover:text-foreground transition-colors"
                        >
                          <LayoutDashboard className="h-4 w-4" />
                          Dashboard
                        </Link>

                        {/* Sign Out */}
                        <button
                          onClick={async () => {
                            setIsUserMenuOpen(false);
                            await logout();
                            router.push('/');
                          }}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                        >
                          <LogOut className="h-4 w-4" />
                          Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'hidden sm:inline-flex gap-1.5',
                    !isScrolled && 'text-white hover:text-white hover:bg-white/10'
                  )}
                  asChild
                >
                  <Link href="/login">
                    <LogIn className="h-4 w-4" />
                    Sign In
                  </Link>
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className={cn('relative', !isScrolled && 'text-white hover:bg-white/10')}
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center px-1">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </Button>
              <a
                href="tel:+15551234567"
                className={cn(
                  'hidden md:inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200',
                  isScrolled
                    ? 'border-input bg-background/50 hover:bg-secondary/50'
                    : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                )}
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
                className={cn(
                  'lg:hidden rounded-xl p-2 transition-colors',
                  isScrolled ? 'hover:bg-secondary/50' : 'text-white hover:bg-white/10'
                )}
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
                  {isLoading ? (
                    <div className="h-10 rounded-xl bg-secondary/50 animate-pulse" />
                  ) : isAuthenticated ? (
                    <>
                      <Button size="sm" variant="outline" asChild>
                        <Link href="/dashboard">
                          <LayoutDashboard className="h-4 w-4 mr-1.5" />
                          Dashboard
                        </Link>
                      </Button>                          <Button size="sm" variant="ghost" onClick={async () => { await logout(); router.push('/'); }}>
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
      {/* Cart Sheet */}
      <CartSheet isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
