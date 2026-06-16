'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, UtensilsCrossed } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { dashboardStats } from '@/data';
import { formatCurrency } from '@/lib/utils';

// Mock analytics data
const analyticsData = {
  topSellingItems: [
    { name: 'Classic Smash Burger', sold: 342, revenue: 5126.58 },
    { name: 'Pepperoni Supreme', sold: 298, revenue: 5959.02 },
    { name: 'Truffle Carbonara', sold: 256, revenue: 4861.44 },
    { name: 'Margherita Pizza', sold: 234, revenue: 3975.66 },
    { name: 'Tiramisu', sold: 210, revenue: 1887.90 },
    { name: 'Bacon BBQ Burger', sold: 198, revenue: 3562.02 },
    { name: 'Chocolate Lava Cake', sold: 187, revenue: 1868.13 },
    { name: 'Pan-Seared Salmon', sold: 165, revenue: 4453.35 },
  ],
  peakHours: [
    { hour: '12:00', orders: 45 },
    { hour: '13:00', orders: 52 },
    { hour: '14:00', orders: 28 },
    { hour: '18:00', orders: 38 },
    { hour: '19:00', orders: 62 },
    { hour: '20:00', orders: 55 },
    { hour: '21:00', orders: 32 },
  ],
  customerMetrics: {
    totalCustomers: 8750,
    newCustomers: 342,
    returningRate: 68,
    averageOrderValue: 38.50,
    averagePartySize: 2.8,
  },
  categoryPerformance: dashboardStats.categoryDistribution.map((cat) => ({
    ...cat,
    revenue: cat.count * (Math.random() * 10 + 8),
    growth: Math.floor(Math.random() * 30 - 5),
  })),
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Insights and performance metrics for your restaurant.
        </p>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="menu">Menu Performance</TabsTrigger>
          <TabsTrigger value="customers">Customers</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Avg. Order Value', value: formatCurrency(analyticsData.customerMetrics.averageOrderValue), change: '+5.2%', trend: 'up', icon: DollarSign },
                { label: 'Top Category', value: 'Drinks', change: '+12%', trend: 'up', icon: UtensilsCrossed },
                { label: 'Avg. Party Size', value: analyticsData.customerMetrics.averagePartySize.toString(), change: '+0.3', trend: 'up', icon: Users },
                { label: 'Peak Hour Orders', value: '62', change: '+8%', trend: 'up', icon: ShoppingCart },
              ].map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Card className="border-0 bg-card">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center">
                          <metric.icon className="h-5 w-5 text-primary" />
                        </div>
                        <Badge variant={metric.trend === 'up' ? 'success' : 'warning'} className="text-xs">
                          {metric.trend === 'up' ? <TrendingUp className="h-3 w-3 mr-0.5 inline" /> : <TrendingDown className="h-3 w-3 mr-0.5 inline" />}
                          {metric.change}
                        </Badge>
                      </div>
                      <div className="text-2xl font-bold">{metric.value}</div>
                      <div className="text-sm text-muted-foreground mt-0.5">{metric.label}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Peak Hours Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <Card className="border-0 bg-card">
                <CardHeader>
                  <CardTitle className="text-lg">Peak Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 flex items-end gap-3">
                    {analyticsData.peakHours.map((item, i) => {
                      const maxOrders = Math.max(...analyticsData.peakHours.map(h => h.orders));
                      const height = (item.orders / maxOrders) * 100;
                      return (
                        <div key={item.hour} className="flex-1 flex flex-col items-center gap-2">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                            className="w-full rounded-lg bg-gradient-to-t from-primary to-accent/60 relative group cursor-pointer"
                            style={{ maxHeight: '160px' }}
                          >
                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
                              {item.orders} orders
                            </div>
                          </motion.div>
                          <span className="text-xs text-muted-foreground">{item.hour}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>

        {/* Menu Performance Tab */}
        <TabsContent value="menu">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="border-0 bg-card">
              <CardHeader>
                <CardTitle className="text-lg">Top Selling Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 pr-4 font-medium text-muted-foreground">#</th>
                        <th className="text-left py-3 pr-4 font-medium text-muted-foreground">Item</th>
                        <th className="text-right py-3 pr-4 font-medium text-muted-foreground">Units Sold</th>
                        <th className="text-right py-3 font-medium text-muted-foreground">Revenue</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analyticsData.topSellingItems.map((item, i) => {
                        const maxSold = analyticsData.topSellingItems[0].sold;
                        const barWidth = (item.sold / maxSold) * 100;
                        return (
                          <tr key={item.name} className="border-b border-border/50">
                            <td className="py-3 pr-4 text-muted-foreground">{i + 1}</td>
                            <td className="py-3 pr-4">
                              <div className="flex items-center gap-3">
                                <span className="font-medium">{item.name}</span>
                              </div>
                            </td>
                            <td className="py-3 pr-4">
                              <div className="flex items-center justify-end gap-3">
                                <span className="font-medium">{item.sold}</span>
                                <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-primary"
                                    style={{ width: `${barWidth}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td className="py-3 text-right font-medium">{formatCurrency(item.revenue)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Category Performance */}
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {analyticsData.categoryPerformance.map((cat, i) => (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                >
                  <Card className="border-0 bg-card">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="capitalize">{cat.category}</Badge>
                        <Badge variant={cat.growth >= 0 ? 'success' : 'warning'} className="text-xs">
                          {cat.growth >= 0 ? '+' : ''}{cat.growth}%
                        </Badge>
                      </div>
                      <div className="text-2xl font-bold">{formatCurrency(cat.revenue)}</div>
                      <div className="text-sm text-muted-foreground">{cat.count} orders</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </TabsContent>

        {/* Customers Tab */}
        <TabsContent value="customers">
          <div className="grid gap-6 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-0 bg-card">
                <CardHeader>
                  <CardTitle className="text-lg">Customer Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground">Total Customers</div>
                      <div className="text-3xl font-bold">{analyticsData.customerMetrics.totalCustomers.toLocaleString()}</div>
                    </div>
                    <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Users className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">New Customers (30d)</div>
                      <div className="text-xl font-bold">{analyticsData.customerMetrics.newCustomers}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Returning Rate</div>
                      <div className="text-xl font-bold">{analyticsData.customerMetrics.returningRate}%</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Avg. Order Value</div>
                      <div className="text-xl font-bold">{formatCurrency(analyticsData.customerMetrics.averageOrderValue)}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Avg. Party Size</div>
                      <div className="text-xl font-bold">{analyticsData.customerMetrics.averagePartySize}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <Card className="border-0 bg-card">
                <CardHeader>
                  <CardTitle className="text-lg">Customer Insights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: 'Peak Dining Time', value: '7:00 PM - 8:00 PM', desc: 'Most customers dine during this window' },
                    { label: 'Popular Day', value: 'Saturday', desc: 'Highest foot traffic day of the week' },
                    { label: 'Favorite Category', value: 'Drinks', desc: 'Most ordered category by customers' },
                    { label: 'Avg. Visit Duration', value: '1h 15min', desc: 'Average time spent per visit' },
                    { label: 'Online Orders', value: '35%', desc: 'Percentage of orders placed online' },
                  ].map((insight, i) => (
                    <div key={insight.label} className="p-4 rounded-xl bg-muted/30">
                      <div className="text-xs text-muted-foreground">{insight.label}</div>
                      <div className="font-semibold mt-0.5">{insight.value}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{insight.desc}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
