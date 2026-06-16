import { Reservation, Testimonial } from '@/types';

export { foodItems } from './foods';

export const reservations: Reservation[] = [
  {
    id: 'RES-001',
    name: 'John Smith',
    phone: '+1 (555) 123-4567',
    email: 'john@example.com',
    date: '2025-06-20',
    time: '19:00',
    guests: 4,
    tableNumber: 8,
    status: 'confirmed',
    createdAt: '2025-06-16T10:00:00Z',
  },
  {
    id: 'RES-002',
    name: 'Sarah Johnson',
    phone: '+1 (555) 987-6543',
    date: '2025-06-21',
    time: '20:30',
    guests: 2,
    status: 'pending',
    createdAt: '2025-06-16T11:30:00Z',
  },
  {
    id: 'RES-003',
    name: 'Michael Chen',
    phone: '+1 (555) 234-5678',
    email: 'michael@example.com',
    date: '2025-06-22',
    time: '18:00',
    guests: 6,
    tableNumber: 4,
    status: 'confirmed',
    createdAt: '2025-06-15T14:00:00Z',
  },
  {
    id: 'RES-004',
    name: 'Emily Davis',
    phone: '+1 (555) 345-6789',
    date: '2025-06-19',
    time: '19:30',
    guests: 3,
    status: 'completed',
    createdAt: '2025-06-15T09:00:00Z',
  },
  {
    id: 'RES-005',
    name: 'David Wilson',
    phone: '+1 (555) 456-7890',
    date: '2025-06-23',
    time: '21:00',
    guests: 8,
    notes: 'Anniversary dinner - prefer quiet corner table',
    status: 'pending',
    createdAt: '2025-06-16T12:00:00Z',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Jennifer Adams',
    role: 'Food Blogger',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    content: 'Absolutely divine! The Truffle Carbonara is the best I have ever had outside of Italy. The ambiance and service match the incredible food perfectly.',
    rating: 5,
  },
  {
    id: 'test-2',
    name: 'Marcus Williams',
    role: 'Regular Customer',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    content: 'Been coming here for years and they never disappoint. The Bacon BBQ Burger is my go-to, and the Mango Smoothie is the perfect complement.',
    rating: 5,
  },
  {
    id: 'test-3',
    name: 'Sophia Martinez',
    role: 'Food Critic',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    content: 'Every dish tells a story. The attention to detail in both presentation and flavor is remarkable. This is fine dining without the pretension.',
    rating: 5,
  },
  {
    id: 'test-4',
    name: 'James Thompson',
    role: 'Event Planner',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    content: 'We hosted our corporate dinner here and received nothing but compliments. The staff went above and beyond to accommodate our group of 30.',
    rating: 4,
  },
];

export const timeSlots = [
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00',
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00',
  '20:30', '21:00', '21:30',
].map((time) => ({
  time,
  available: !['17:00', '12:30'].includes(time),
}));

export const dashboardStats = {
  totalOrders: 1256,
  totalRevenue: 48750.00,
  todayOrders: 48,
  todayRevenue: 1845.50,
  pendingReservations: 12,
  activeMenuItems: 24,
  orderStatusDistribution: [
    { status: 'pending' as const, count: 8 },
    { status: 'confirmed' as const, count: 5 },
    { status: 'cooking' as const, count: 12 },
    { status: 'ready' as const, count: 4 },
    { status: 'delivered' as const, count: 15 },
    { status: 'cancelled' as const, count: 4 },
  ],
  revenueOverTime: [
    { date: '2025-06-10', revenue: 1240 },
    { date: '2025-06-11', revenue: 1580 },
    { date: '2025-06-12', revenue: 1120 },
    { date: '2025-06-13', revenue: 1890 },
    { date: '2025-06-14', revenue: 2150 },
    { date: '2025-06-15', revenue: 1720 },
    { date: '2025-06-16', revenue: 1845 },
  ],
  categoryDistribution: [
    { category: 'burger' as const, count: 320 },
    { category: 'pizza' as const, count: 280 },
    { category: 'pasta' as const, count: 180 },
    { category: 'drinks' as const, count: 420 },
    { category: 'desserts' as const, count: 210 },
    { category: 'salads' as const, count: 150 },
    { category: 'appetizers' as const, count: 190 },
    { category: 'seafood' as const, count: 160 },
    { category: 'breakfast' as const, count: 130 },
  ],
};
