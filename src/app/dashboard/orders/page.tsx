'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronDown, CheckCircle, XCircle, Clock, ChefHat } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Modal } from '@/components/ui/modal';
import { useToast } from '@/components/ui/toast';
import { orders as initialOrders, orderStatuses } from '@/data/orders';
import { formatCurrency, formatDateTime, getStatusColor } from '@/lib/utils';
import { Order, OrderStatus } from '@/types';

const statusActions: { from: OrderStatus[]; to: OrderStatus; label: string; icon: typeof ChefHat }[] = [
  { from: ['pending'], to: 'confirmed', label: 'Confirm Order', icon: CheckCircle },
  { from: ['confirmed'], to: 'cooking', label: 'Start Cooking', icon: ChefHat },
  { from: ['cooking'], to: 'ready', label: 'Mark Ready', icon: Clock },
  { from: ['ready'], to: 'delivered', label: 'Mark Delivered', icon: CheckCircle },
  { from: ['pending', 'confirmed'], to: 'cancelled', label: 'Cancel Order', icon: XCircle },
];

export default function OrdersPage() {
  const { addToast } = useToast();
  const [orders, setOrders] = React.useState(initialOrders);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus, updatedAt: new Date().toISOString() }
          : order
      )
    );
    addToast({
      title: 'Status Updated',
      description: `Order ${orderId} has been updated.`,
      variant: 'success',
    });
    setSelectedOrder(null);
  };

  const getAvailableActions = (order: Order) => {
    return statusActions.filter((action) => action.from.includes(order.status));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
        <p className="text-muted-foreground mt-1">
          Manage and track all incoming orders.
        </p>
      </div>

      {/* Filters */}
      <Card className="border-0 bg-card">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
              {['all', ...orderStatuses.map((s) => s.value)].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    statusFilter === status
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'
                  }`}
                >
                  {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
            >
              <Card className="border-0 bg-card hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedOrder(order)}
              >
                <CardContent className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="hidden sm:flex h-12 w-12 rounded-xl bg-primary/10 items-center justify-center shrink-0">
                        <span className="text-sm font-bold text-primary">{order.id.slice(-3)}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold">{order.id}</span>
                          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          {order.customerName}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {order.items.length} item{order.items.length > 1 ? 's' : ''} · {formatCurrency(order.total)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 sm:text-right">
                      <div className="text-xs text-muted-foreground">
                        {formatDateTime(order.createdAt)}
                      </div>
                      <Button variant="ghost" size="icon">
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredOrders.length === 0 && (
          <div className="text-center py-16">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-lg font-semibold mb-2">No orders found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder?.id}
        description={`Customer: ${selectedOrder?.customerName}`}
        className="max-w-lg"
      >
        {selectedOrder && (
          <div className="space-y-4">
            {/* Order Items */}
            <div>
              <h4 className="text-sm font-semibold mb-2">Order Items</h4>
              <div className="space-y-2">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span>{item.quantity}x {item.name}</span>
                    <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <Separator className="my-3" />
              <div className="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span>{formatCurrency(selectedOrder.total)}</span>
              </div>
            </div>

            {/* Customer Info */}
            <div>
              <h4 className="text-sm font-semibold mb-2">Customer</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>📞 {selectedOrder.customerPhone}</p>
                {selectedOrder.customerEmail && <p>✉️ {selectedOrder.customerEmail}</p>}
                {selectedOrder.tableNumber && <p>🪑 Table #{selectedOrder.tableNumber}</p>}
                {selectedOrder.notes && <p>📝 {selectedOrder.notes}</p>}
              </div>
            </div>

            <Separator />

            {/* Status Actions */}
            <div>
              <h4 className="text-sm font-semibold mb-3">Update Status</h4>
              <div className="flex flex-wrap gap-2">
                {getAvailableActions(selectedOrder).map((action) => (
                  <Button
                    key={action.to}
                    size="sm"
                    variant={action.to === 'cancelled' ? 'destructive' : 'default'}
                    onClick={() => updateOrderStatus(selectedOrder.id, action.to)}
                    className="gap-1.5"
                  >
                    <action.icon className="h-4 w-4" />
                    {action.label}
                  </Button>
                ))}
                {getAvailableActions(selectedOrder).length === 0 && (
                  <p className="text-sm text-muted-foreground">No further actions available.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
