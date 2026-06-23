'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingCart,
  UtensilsCrossed,
  CalendarDays,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  Menu,
  X,
  UserCircle,
  CalendarRange,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/providers/AuthProvider';

export function DashboardSidebar() {
  const pathname = usePathname();
  const { isAdmin, isLoading, logout } = useAuth();

  const adminNavItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/orders', label: 'Orders', icon: ShoppingCart },
    { href: '/dashboard/menu', label: 'Menu', icon: UtensilsCrossed },
    { href: '/dashboard/reservations', label: 'Reservations', icon: CalendarDays },
    { href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
  ];

  const userNavItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/my-reservations', label: 'My Reservations', icon: CalendarRange },
    { href: '/dashboard/profile', label: 'Profile', icon: UserCircle },
  ];

  const navItems = isAdmin ? adminNavItems : userNavItems;
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Skeleton sidebar
  const skeletonSidebar = (
    <aside
      key="skeleton"
      className="fixed lg:sticky top-0 left-0 z-40 h-screen w-[260px] bg-card border-r border-border"
      aria-hidden="true"
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center h-16 px-4 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-muted animate-pulse" />
            <div className="h-4 w-20 bg-muted rounded animate-pulse" />
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-2 min-h-[350px]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2.5">
              <div className="h-5 w-5 rounded-lg bg-muted animate-pulse" />
              <div className="h-3.5 flex-1 bg-muted rounded animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
            </div>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2.5">
            <div className="h-5 w-5 rounded-lg bg-muted animate-pulse" />
            <div className="h-3.5 w-24 bg-muted rounded animate-pulse" />
          </div>
        </div>
      </div>
    </aside>
  );

  // Real sidebar content
  const realSidebar = (
    <aside
      key="content"
      className={cn(
        'fixed lg:sticky top-0 left-0 z-40 h-screen bg-card border-r border-border transition-all duration-300',
        collapsed ? 'w-[72px]' : 'w-[260px]',
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className={cn(
          'flex items-center h-16 px-4 border-b border-border',
          collapsed ? 'justify-center' : 'justify-between'
        )}>
          {!collapsed && (
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-sm font-bold text-white">R</span>
              </div>
              <span className="text-sm font-bold">
                <span className="text-primary">{isAdmin ? 'Admin' : 'Dashboard'}</span>
              </span>
            </Link>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex h-8 w-8 rounded-lg items-center justify-center hover:bg-muted transition-colors"
          >
            <ChevronLeft className={cn('h-4 w-4 transition-transform', collapsed && 'rotate-180')} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item, index) => {
            const isActive = pathname === item.href || 
              (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: 'easeOut',
                }}
              >
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 relative',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground',
                    collapsed && 'justify-center px-2'
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 bg-primary/10 rounded-xl"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <motion.span
                    className="relative z-10 shrink-0"
                    whileHover={{ rotate: 15 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                  >
                    <item.icon className="h-5 w-5" />
                  </motion.span>
                  {!collapsed && <span className="relative z-10">{item.label}</span>}
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-border space-y-1">
          <button
            onClick={async () => {
              await logout();
              window.location.href = '/';
            }}
            className={cn(
              'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all',
              collapsed && 'justify-center px-2'
            )}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
          <Link
            href="/"
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all',
              collapsed && 'justify-center px-2'
            )}
          >
            <span className="h-5 w-5 shrink-0 flex items-center justify-center text-xs">🏠</span>
            {!collapsed && <span>Back to Site</span>}
          </Link>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 h-10 w-10 rounded-xl bg-card border shadow-lg flex items-center justify-center"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Animated sidebar transition */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="skeleton-wrapper"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98, filter: 'blur(2px)' }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {skeletonSidebar}
          </motion.div>
        ) : (
          <motion.div
            key="content-wrapper"
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(2px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {realSidebar}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
