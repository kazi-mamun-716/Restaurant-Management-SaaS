'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  CalendarDays,
  UtensilsCrossed,
  Users,
  CalendarRange,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { dashboardStats } from '@/data';
import { orders, orderStatuses } from '@/data/orders';
import { formatCurrency, formatDateTime, getStatusColor } from '@/lib/utils';
import { useAuth } from '@/providers/AuthProvider';
import Link from 'next/link';

const statCards = [
  {
    title: 'Total Revenue',
    value: formatCurrency(dashboardStats.totalRevenue),
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-green-500',
    bg: 'bg-green-500/10',
  },
  {
    title: 'Total Orders',
    value: dashboardStats.totalOrders.toLocaleString(),
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    title: 'Today\'s Revenue',
    value: formatCurrency(dashboardStats.todayRevenue),
    change: '+5.1%',
    trend: 'up',
    icon: TrendingUp,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10',
  },
  {
    title: 'Active Menu Items',
    value: dashboardStats.activeMenuItems,
    change: '0%',
    trend: 'neutral',
    icon: UtensilsCrossed,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
  {
    title: 'Today\'s Orders',
    value: dashboardStats.todayOrders,
    change: '+3',
    trend: 'up',
    icon: CalendarDays,
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10',
  },
  {
    title: 'Pending Reservations',
    value: dashboardStats.pendingReservations,
    change: '+2',
    trend: 'up',
    icon: Users,
    color: 'text-rose-500',
    bg: 'bg-rose-500/10',
  },
];

export default function DashboardPage() {
  const { isAdmin, user } = useAuth();
  const [pageLoading, setPageLoading] = React.useState(true);
  const recentOrders = orders.slice(0, 5);

  // Simulate a brief data load
  React.useEffect(() => {
    const timer = setTimeout(() => setPageLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  // --- Skeleton Components ---

  if (pageLoading) {
    return (
      <div className="space-y-8">
        {/* Header skeleton */}
        <div>
          <div className="h-9 w-44 bg-muted rounded-lg animate-pulse" />
          <div className="h-5 w-72 bg-muted rounded animate-pulse mt-2" />
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="border-0 bg-card">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="h-9 w-9 rounded-xl bg-muted animate-pulse" />
                  <div className="h-5 w-14 bg-muted rounded-full animate-pulse" />
                </div>
                <div className="h-7 w-24 bg-muted rounded animate-pulse mb-2" />
                <div className="h-4 w-20 bg-muted rounded animate-pulse" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row Skeleton */}
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="border-0 bg-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="h-6 w-40 bg-muted rounded animate-pulse" />
                <div className="h-5 w-24 bg-muted rounded-full animate-pulse" />
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end gap-2">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div className="h-3 w-8 bg-muted rounded animate-pulse" />
                      <div
                        className="w-full rounded-lg bg-muted animate-pulse"
                        style={{
                          height: `${[60, 75, 55, 90, 100, 80, 85][i]}%`,
                          maxHeight: '200px',
                          animationDelay: `${i * 80}ms`,
                        }}
                      />
                      <div className="h-3 w-6 bg-muted rounded animate-pulse" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="border-0 bg-card">
              <CardHeader>
                <div className="h-6 w-36 bg-muted rounded animate-pulse" />
              </CardHeader>
              <CardContent className="space-y-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="h-4 w-20 bg-muted rounded animate-pulse" />
                      <div className="h-4 w-6 bg-muted rounded animate-pulse" />
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-muted animate-pulse"
                        style={{
                          width: `${[30, 20, 40, 15, 50, 15][i]}%`,
                          animationDelay: `${i * 60}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Orders Table Skeleton */}
        <Card className="border-0 bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="h-6 w-36 bg-muted rounded animate-pulse" />
            <div className="h-9 w-24 bg-muted rounded-xl animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Time'].map((h) => (
                      <th key={h} className="text-left py-3 px-2">
                        <div className="h-4 w-16 bg-muted rounded animate-pulse" />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="border-b border-border/50">
                      {[0, 1, 2, 3, 4, 5].map((col) => (
                        <td key={col} className="py-3.5 px-2">
                          <div
                            className={`h-4 bg-muted rounded animate-pulse ${
                              col === 0 ? 'w-16' :
                              col === 1 ? 'w-28' :
                              col === 2 ? 'w-12' :
                              col === 3 ? 'w-14' :
                              col === 4 ? 'w-20' :
                              'w-24 hidden md:block'
                            }`}
                            style={{ animationDelay: `${i * 60}ms` }}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          {isAdmin
            ? `Welcome back, ${user?.name || 'Admin'}! Here&apos;s what&apos;s happening at your restaurant today.`
            : `Welcome back, ${user?.name || 'Guest'}!`}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="group"
          >
            <motion.div
              whileHover={{ scale: 1.03, y: -2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
            <Card className="border-0 bg-card hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className={`h-9 w-9 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <Badge variant={stat.trend === 'up' ? 'success' : 'secondary'} className="text-xs">
                    {stat.trend === 'up' ? <TrendingUp className="h-3 w-3 mr-0.5 inline" /> : <TrendingDown className="h-3 w-3 mr-0.5 inline" />}
                    {stat.change}
                  </Badge>
                </div>
                <div className="text-2xl font-bold group-hover:scale-105 transition-transform duration-300 origin-left">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-0.5">{stat.title}</div>
              </CardContent>
            </Card>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="border-0 bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Revenue Overview</CardTitle>
              <Badge variant="secondary">Last 7 days</Badge>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end gap-2">
                {dashboardStats.revenueOverTime.map((day, i) => {
                  const maxRevenue = Math.max(...dashboardStats.revenueOverTime.map(d => d.revenue));
                  const height = (day.revenue / maxRevenue) * 100;
                  return (
                    <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        ${(day.revenue / 100).toFixed(1)}k
                      </span>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="w-full rounded-lg bg-gradient-to-t from-primary to-accent/60 relative group cursor-pointer"
                        style={{ maxHeight: '200px' }}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
                          {formatCurrency(day.revenue)}
                        </div>
                      </motion.div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Order Status Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card className="border-0 bg-card">
            <CardHeader>
              <CardTitle className="text-lg">Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dashboardStats.orderStatusDistribution.map((item) => {
                  const total = dashboardStats.orderStatusDistribution.reduce((a, b) => a + b.count, 0);
                  const percentage = (item.count / total) * 100;
                  const statusConfig = orderStatuses.find(s => s.value === item.status);
                  return (
                    <div key={item.status} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="capitalize text-muted-foreground">{item.status}</span>
                        <span className="font-semibold">{item.count}</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.6, delay: 0.1 }}
                          className={`h-full rounded-full ${
                            item.status === 'delivered' ? 'bg-green-500' :
                            item.status === 'cooking' ? 'bg-orange-500' :
                            item.status === 'pending' ? 'bg-yellow-500' :
                            item.status === 'cancelled' ? 'bg-red-500' :
                            item.status === 'confirmed' ? 'bg-blue-500' :
                            'bg-purple-500'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
      >
        <Card className="border-0 bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Orders</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/orders">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Order ID</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Customer</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground hidden sm:table-cell">Items</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Total</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-2 font-medium text-muted-foreground hidden md:table-cell">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-2 font-medium">{order.id}</td>
                      <td className="py-3 px-2">{order.customerName}</td>
                      <td className="py-3 px-2 hidden sm:table-cell text-muted-foreground">
                        {order.items.length} item{order.items.length > 1 ? 's' : ''}
                      </td>
                      <td className="py-3 px-2 font-medium">{formatCurrency(order.total)}</td>
                      <td className="py-3 px-2">
                        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-muted-foreground hidden md:table-cell">
                        {formatDateTime(order.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
