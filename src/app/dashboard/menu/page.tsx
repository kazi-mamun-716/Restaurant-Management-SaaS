'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Edit2, Trash2, Star, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Modal } from '@/components/ui/modal';
import { useToast } from '@/components/ui/toast';
import { foodItems as initialItems, foodCategories } from '@/data/foods';
import { formatCurrency } from '@/lib/utils';
import { FoodItem, FoodCategory } from '@/types';

const categoryList = foodCategories.filter(c => c.id !== 'all');

export default function MenuManagementPage() {
  const { addToast } = useToast();
  const [items, setItems] = React.useState(initialItems);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [categoryFilter, setCategoryFilter] = React.useState<string>('all');
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState<FoodItem | null>(null);
  const [deleteConfirm, setDeleteConfirm] = React.useState<string | null>(null);

  // Form state
  const [formData, setFormData] = React.useState({
    name: '',
    price: '',
    originalPrice: '',
    category: 'burger' as FoodCategory,
    description: '',
    image: '',
    rating: '4.5',
    isAvailable: true,
    isFeatured: false,
    isSpecialOffer: false,
    discountPercentage: '',
  });

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      originalPrice: '',
      category: 'burger',
      description: '',
      image: '',
      rating: '4.5',
      isAvailable: true,
      isFeatured: false,
      isSpecialOffer: false,
      discountPercentage: '',
    });
    setEditingItem(null);
  };

  const openEdit = (item: FoodItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      price: item.price.toString(),
      originalPrice: item.originalPrice?.toString() || '',
      category: item.category,
      description: item.description,
      image: item.image,
      rating: item.rating.toString(),
      isAvailable: item.isAvailable,
      isFeatured: item.isFeatured || false,
      isSpecialOffer: item.isSpecialOffer || false,
      discountPercentage: item.discountPercentage?.toString() || '',
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.price) {
      addToast({ title: 'Validation Error', description: 'Name and price are required.', variant: 'error' });
      return;
    }

    const newItem: FoodItem = {
      id: editingItem?.id || `item-${Date.now()}`,
      name: formData.name,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
      category: formData.category,
      description: formData.description,
      image: formData.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
      rating: parseFloat(formData.rating),
      isAvailable: formData.isAvailable,
      isFeatured: formData.isFeatured,
      isSpecialOffer: formData.isSpecialOffer,
      discountPercentage: formData.discountPercentage ? parseInt(formData.discountPercentage) : undefined,
      createdAt: editingItem?.createdAt || new Date().toISOString().split('T')[0],
    };

    if (editingItem) {
      setItems((prev) => prev.map((item) => (item.id === editingItem.id ? newItem : item)));
      addToast({ title: 'Item Updated', description: `${newItem.name} has been updated.`, variant: 'success' });
    } else {
      setItems((prev) => [newItem, ...prev]);
      addToast({ title: 'Item Added', description: `${newItem.name} has been added to the menu.`, variant: 'success' });
    }

    setIsModalOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    addToast({ title: 'Item Deleted', description: 'Menu item has been removed.', variant: 'info' });
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Menu Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage your restaurant&apos;s food items and categories.
          </p>
        </div>
        <Button
          onClick={() => { resetForm(); setIsModalOpen(true); }}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Add New Item
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-0 bg-card">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {['all', ...categoryList.map((c) => c.id)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    categoryFilter === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'
                  }`}
                >
                  {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Menu Items Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.02 }}
            >
              <Card className="border-0 bg-card overflow-hidden group">
                <div className="relative h-40 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-2 left-2 flex gap-1.5">
                    {item.isFeatured && <Badge variant="secondary" className="bg-yellow-500/90 text-white border-0 text-xs">Featured</Badge>}
                    {item.isSpecialOffer && <Badge variant="destructive" className="text-xs">Sale</Badge>}
                  </div>
                  <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                    <Button size="sm" variant="secondary" className="h-8 w-8 p-0" onClick={() => openEdit(item)}>
                      <Edit2 className="h-3.5 w-3.5" />
                    </Button>
                    <Button size="sm" variant="destructive" className="h-8 w-8 p-0" onClick={() => setDeleteConfirm(item.id)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <Badge variant="outline" className="capitalize text-[10px] px-1.5 py-0">
                          {item.category}
                        </Badge>
                        {!item.isAvailable && (
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">Hidden</Badge>
                        )}
                      </div>
                      <h3 className="text-sm font-semibold truncate mt-1">{item.name}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{item.description}</p>
                    </div>
                    <div className="text-right shrink-0 ml-2">
                      <div className="text-sm font-bold text-primary">{formatCurrency(item.price)}</div>
                      {item.originalPrice && (
                        <div className="text-[10px] text-muted-foreground line-through">{formatCurrency(item.originalPrice)}</div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-border/50">
                    <div className="flex items-center gap-0.5">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium">{item.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">ID: {item.id}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); resetForm(); }}
        title={editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Name *</label>
              <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Item name" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Price *</label>
              <Input type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} placeholder="0.00" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Original Price</label>
              <Input type="number" step="0.01" value={formData.originalPrice} onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })} placeholder="0.00" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value as FoodCategory })}
                className="flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm"
              >
                {categoryList.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Discount %</label>
              <Input type="number" value={formData.discountPercentage} onChange={(e) => setFormData({ ...formData, discountPercentage: e.target.value })} placeholder="0" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Description</label>
              <Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Item description" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Image URL</label>
              <Input value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." />
            </div>
          </div>

          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={formData.isAvailable} onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })} />
              Available
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={formData.isFeatured} onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })} />
              Featured
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={formData.isSpecialOffer} onChange={(e) => setFormData({ ...formData, isSpecialOffer: e.target.checked })} />
              Special Offer
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => { setIsModalOpen(false); resetForm(); }}>Cancel</Button>
            <Button onClick={handleSave}>{editingItem ? 'Update' : 'Add'} Item</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Menu Item"
        description="Are you sure you want to delete this item? This action cannot be undone."
      >
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
          <Button variant="destructive" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
