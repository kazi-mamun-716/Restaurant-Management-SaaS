'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  CalendarDays,
  UtensilsCrossed,
  Users,
  ArrowRight,
  Clock,
  User,
  Star,
  ChevronRight,
  Package,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { dashboardStats, reservations } from '@/data';
import { orders, orderStatuses } from '@/data/orders';
import { formatCurrency, formatDateTime, formatDate, getStatusColor } from '@/lib/utils';
import { useAuth } from '@/providers/AuthProvider';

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
    title: "Today's Revenue",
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
    title: "Today's Orders",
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

function AdminDashboard() {
  const { user } = useAuth();
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, {user?.name || 'Admin'}! Here&apos;s what&apos;s happening at your restaurant today.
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

function UserDashboard() {
  const { user } = useAuth();
  const userName = user?.name || '';

  // Filter orders that belong to this user (by name)
  const userOrders = orders.filter((o) =>
    o.customerName.toLowerCase().includes(userName.toLowerCase()) ||
    o.customerEmail?.toLowerCase() === user?.email?.toLowerCase()
  );
  const recentUserOrders = userOrders.slice(0, 4);

  // Filter reservations for this user
  const userReservations = reservations.filter((r) =>
    r.name.toLowerCase().includes(userName.toLowerCase()) ||
    r.email?.toLowerCase() === user?.email?.toLowerCase()
  );
  const upcomingReservations = userReservations.filter(
    (r) => r.status === 'pending' || r.status === 'confirmed'
  );
  const recentUserReservations = upcomingReservations.slice(0, 3);

  // Stats
  const totalSpent = userOrders.reduce((sum, o) => sum + o.total, 0);
  const activeOrders = userOrders.filter(
    (o) => o.status === 'pending' || o.status === 'confirmed' || o.status === 'cooking' || o.status === 'ready'
  ).length;
  const completedOrders = userOrders.filter((o) => o.status === 'delivered').length;

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, {userName || 'Guest'}! Here&apos;s your dining overview.
        </p>
      </div>

      {/* User Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className="border-0 bg-card overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/10" />
          <CardContent className="relative -mt-12 px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold text-white shadow-lg border-4 border-card">
                {userName?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="pb-1 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl font-bold">{userName || 'Guest'}</h2>
                  <Badge variant="secondary" className="capitalize">
                    <User className="h-3 w-3 mr-1" />
                    Member
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
              <Button size="sm" variant="outline" className="gap-1.5" asChild>
                <Link href="/dashboard/profile">
                  <User className="h-4 w-4" />
                  View Profile
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Orders', value: userOrders.length, icon: Package, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Active Orders', value: activeOrders, icon: Clock, color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { label: 'Completed', value: completedOrders, icon: Star, color: 'text-green-500', bg: 'bg-green-500/10' },
          { label: 'Total Spent', value: formatCurrency(totalSpent), icon: DollarSign, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className="border-0 bg-card">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className={`h-9 w-9 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-0.5">{stat.label}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="border-0 bg-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-primary" />
                My Recent Orders
              </CardTitle>
              {userOrders.length > 0 && (
                <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground" asChild>
                  <Link href="/dashboard/orders">
                    View All <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {recentUserOrders.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="h-10 w-10 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground mb-4">No orders yet</p>
                  <Button size="sm" asChild>
                    <Link href="/menu">Browse Menu</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentUserOrders.map((order, i) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/30 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-xs font-bold text-primary">{order.items.length}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{order.id}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
                            <span>·</span>
                            <span>{formatCurrency(order.total)}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`shrink-0 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Reservations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card className="border-0 bg-card">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-primary" />
                Upcoming Reservations
              </CardTitle>
              {userReservations.length > 0 && (
                <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground" asChild>
                  <Link href="/dashboard/my-reservations">
                    View All <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {recentUserReservations.length === 0 ? (
                <div className="text-center py-8">
                  <CalendarDays className="h-10 w-10 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground mb-4">No upcoming reservations</p>
                  <Button size="sm" asChild>
                    <Link href="/reservation">Book a Table</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentUserReservations.map((res, i) => (
                    <motion.div
                      key={res.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/30 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Users className="h-4 w-4 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium">
                            {new Date(res.date).toLocaleDateString('en-US', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{res.time}</span>
                            <span>·</span>
                            <span>{res.guests} guest{res.guests > 1 ? 's' : ''}</span>
                            {res.tableNumber && <><span>·</span><span>Table #{res.tableNumber}</span></>}
                          </div>
                        </div>
                      </div>
                      <span className={`shrink-0 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${getStatusColor(res.status)}`}>
                        {res.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <Card className="border-0 bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-3">
              <Button variant="outline" className="h-auto py-4 gap-3 justify-start" asChild>
                <Link href="/menu">
                  <UtensilsCrossed className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <div className="text-sm font-semibold">Browse Menu</div>
                    <div className="text-xs text-muted-foreground">Explore our dishes</div>
                  </div>
                  <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
                </Link>
              </Button>
              <Button variant="outline" className="h-auto py-4 gap-3 justify-start" asChild>
                <Link href="/reservation">
                  <CalendarDays className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <div className="text-sm font-semibold">Book a Table</div>
                    <div className="text-xs text-muted-foreground">Reserve your spot</div>
                  </div>
                  <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
                </Link>
              </Button>
              <Button variant="outline" className="h-auto py-4 gap-3 justify-start" asChild>
                <Link href="/cart">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <div className="text-sm font-semibold">View Cart</div>
                    <div className="text-xs text-muted-foreground">Review your items</div>
                  </div>
                  <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

export default function DashboardPage() {
  const { isAdmin } = useAuth();
  const [pageLoading, setPageLoading] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setPageLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (pageLoading) {
    return (
      <div className="space-y-8">
        <div>
          <div className="h-9 w-44 bg-muted rounded-lg animate-pulse" />
          <div className="h-5 w-72 bg-muted rounded animate-pulse mt-2" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="border-0 bg-card">
              <CardContent className="p-5">
                <div className="h-9 w-9 rounded-xl bg-muted animate-pulse mb-3" />
                <div className="h-7 w-24 bg-muted rounded animate-pulse mb-2" />
                <div className="h-4 w-20 bg-muted rounded animate-pulse" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return isAdmin ? <AdminDashboard /> : <UserDashboard />;
}
