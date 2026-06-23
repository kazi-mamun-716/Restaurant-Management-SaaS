'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronDown, CheckCircle, XCircle, Clock, ChefHat, Plus, Minus, Trash2, MapPin, Pencil, Save, X } from 'lucide-react';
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

const STORAGE_KEY = 'kmrbytes_orders';

function loadOrders(): Order[] {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const merged = [...stored, ...initialOrders];
    const seen = new Set<string>();
    return merged.filter((o) => {
      if (seen.has(o.id)) return false;
      seen.add(o.id);
      return true;
    });
  } catch {
    return initialOrders;
  }
}

function saveOrders(orders: Order[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {}
}

export default function OrdersPage() {
  const { addToast } = useToast();
  const [orders, setOrders] = React.useState<Order[]>(initialOrders);

  React.useEffect(() => {
    setOrders(loadOrders());
  }, []);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);
  const [deleteConfirm, setDeleteConfirm] = React.useState<string | null>(null);
  const [editingAddress, setEditingAddress] = React.useState(false);
  const [addressDraft, setAddressDraft] = React.useState('');

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail?.toLowerCase().includes(searchQuery.toLowerCase()) || false ||
      order.deliveryAddress?.toLowerCase().includes(searchQuery.toLowerCase()) || false;
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) => {
      const next = prev.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus, updatedAt: new Date().toISOString() }
          : order
      );
      saveOrders(next);
      return next;
    });
    addToast({
      title: 'Status Updated',
      description: `Order ${orderId} has been updated.`,
      variant: 'success',
    });
    setSelectedOrder(null);
  };

  const updateItemQuantity = (orderId: string, itemIndex: number, delta: number) => {
    setOrders((prev) => {
      const next = prev.map((order) => {
        if (order.id !== orderId) return order;

        const newItems = order.items.map((item, i) => {
          if (i !== itemIndex) return item;
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        });

        const newTotal = newItems.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );

        return {
          ...order,
          items: newItems,
          total: newTotal,
          updatedAt: new Date().toISOString(),
        };
      });
      saveOrders(next);
      return next;
    });

    const item = selectedOrder?.items[itemIndex];
    if (item) {
      const newQty = item.quantity + delta;
      addToast({
        title: 'Quantity Updated',
        description: `${item.name} quantity changed to ${Math.max(1, newQty)}`,
        variant: 'success',
      });
    }
  };

  const deleteOrder = (orderId: string) => {
    const deletedOrder = orders.find((o) => o.id === orderId);
    setOrders((prev) => {
      const next = prev.filter((order) => order.id !== orderId);
      saveOrders(next);
      return next;
    });
    addToast({
      title: 'Order Deleted',
      description: `Order ${orderId} has been deleted.`,
      variant: 'info',
      action: deletedOrder
        ? {
            label: 'Undo',
            onClick: () => {
              setOrders((prev) => {
                if (prev.some((o) => o.id === deletedOrder.id)) return prev;
                const next = [...prev, deletedOrder].sort(
                  (a, b) =>
                    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                );
                saveOrders(next);
                return next;
              });
              addToast({
                title: 'Order Restored',
                description: `Order ${deletedOrder.id} has been restored.`,
                variant: 'success',
              });
            },
          }
        : undefined,
    });
    setDeleteConfirm(null);
    setSelectedOrder(null);
  };

  const updateDeliveryAddress = () => {
    if (!selectedOrder) return;
    setOrders((prev) => {
      const next = prev.map((order) =>
        order.id === selectedOrder.id
          ? { ...order, deliveryAddress: addressDraft.trim() || undefined, updatedAt: new Date().toISOString() }
          : order
      );
      saveOrders(next);
      return next;
    });
    addToast({
      title: 'Address Updated',
      description: 'Delivery address has been updated.',
      variant: 'success',
    });
    setEditingAddress(false);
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
                onClick={() => { setSelectedOrder(order); setEditingAddress(false); setAddressDraft(''); }}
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
        onClose={() => { setSelectedOrder(null); setEditingAddress(false); }}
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
                {selectedOrder.items.map((item, i) => {
                  const canEdit = !['delivered', 'cancelled'].includes(selectedOrder.status);
                  return (
                    <div key={i} className="flex items-center justify-between gap-2 text-sm">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <span className="truncate">{item.name}</span>
                        {canEdit && (
                          <div className="flex items-center gap-0.5 shrink-0">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateItemQuantity(selectedOrder.id, i, -1);
                              }}
                              disabled={item.quantity <= 1}
                              className="h-6 w-6 rounded-md border border-border flex items-center justify-center hover:bg-accent transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateItemQuantity(selectedOrder.id, i, 1);
                              }}
                              className="h-6 w-6 rounded-md border border-border flex items-center justify-center hover:bg-accent transition-colors"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                        {!canEdit && (
                          <span className="text-muted-foreground">{item.quantity}×</span>
                        )}
                      </div>
                      <span className="font-medium shrink-0">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  );
                })}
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
                {/* Delivery Address */}
                <div className="pt-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-foreground/70 uppercase tracking-wider">
                      Delivery Address
                    </span>
                    {!editingAddress && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setAddressDraft(selectedOrder.deliveryAddress || '');
                          setEditingAddress(true);
                        }}
                        className="h-6 w-6 rounded-md border border-border flex items-center justify-center hover:bg-accent transition-colors shrink-0"
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                  {editingAddress ? (
                    <div className="mt-1.5 space-y-2">
                      <textarea
                        value={addressDraft}
                        onChange={(e) => setAddressDraft(e.target.value)}
                        rows={2}
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs text-foreground resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        placeholder="Enter delivery address..."
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={updateDeliveryAddress}
                          className="gap-1 h-7 text-xs"
                        >
                          <Save className="h-3 w-3" />
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingAddress(false)}
                          className="gap-1 h-7 text-xs"
                        >
                          <X className="h-3 w-3" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className={selectedOrder.deliveryAddress ? 'mt-0.5 flex items-start gap-1.5' : 'mt-0.5 italic'}>
                      <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-muted-foreground" />
                      {selectedOrder.deliveryAddress || 'No address set'}
                    </p>
                  )}
                </div>
                {selectedOrder.notes && <p className="pt-1">📝 {selectedOrder.notes}</p>}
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

            {/* Delete - only for terminal statuses */}
            {['delivered', 'cancelled'].includes(selectedOrder.status) && (
              <>
                <Separator />
                <div className="pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDeleteConfirm(selectedOrder.id)}
                    className="gap-1.5 text-destructive border-destructive/30 hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete Order
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Order"
        description="Are you sure you want to delete this order? This action cannot be undone."
      >
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => deleteConfirm && deleteOrder(deleteConfirm)}
            className="gap-1.5"
          >
            <Trash2 className="h-4 w-4" />
            Delete Order
          </Button>
        </div>
      </Modal>
    </div>
  );
}
