// Food Categories
export type FoodCategory = 'burger' | 'pizza' | 'drinks' | 'desserts' | 'pasta' | 'salads' | 'appetizers' | 'seafood' | 'breakfast';

// Food Item
export interface FoodItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: FoodCategory;
  description: string;
  image: string;
  rating: number;
  isFeatured?: boolean;
  isSpecialOffer?: boolean;
  discountPercentage?: number;
  isAvailable: boolean;
  createdAt: string;
}

// Order Status
export type OrderStatus = 'pending' | 'confirmed' | 'cooking' | 'ready' | 'delivered' | 'cancelled';

// Order Item
export interface OrderItem {
  foodItemId: string;
  name: string;
  quantity: number;
  price: number;
}

// Order
export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  tableNumber?: number;
  deliveryAddress?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Reservation
export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  tableNumber?: number;
  notes?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

// Testimonial
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  content: string;
  rating: number;
}

// Time Slot
export interface TimeSlot {
  time: string;
  available: boolean;
}

// Dashboard Stats
export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  todayOrders: number;
  todayRevenue: number;
  pendingReservations: number;
  activeMenuItems: number;
  orderStatusDistribution: { status: OrderStatus; count: number }[];
  revenueOverTime: { date: string; revenue: number }[];
  categoryDistribution: { category: FoodCategory; count: number }[];
}

// Contact Form
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// Reservation Form
export interface ReservationFormData {
  name: string;
  phone: string;
  email?: string;
  date: Date;
  time: string;
  guests: number;
  notes?: string;
}
