'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarDays,
  Clock,
  Users,
  XCircle,
  CheckCircle,
  AlertCircle,
  Search,
  RefreshCw,
  MapPin,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { useToast } from '@/components/ui/toast';
import { formatDateTime, getStatusColor } from '@/lib/utils';
import { useAuth } from '@/providers/AuthProvider';
import Link from 'next/link';
import { reservations as localReservations } from '@/data';

interface Reservation {
  _id: string;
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

export default function MyReservationsPage() {
  const { addToast } = useToast();
  const { user } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [cancelConfirm, setCancelConfirm] = useState<string | null>(null);

  const fetchReservations = useCallback(() => {
    const stored = JSON.parse(localStorage.getItem('kmrbytes_reservations') || '[]');
    const merged = [...stored, ...(localReservations as any)];
    const seen = new Set<string>();
    const unique = merged.filter((r: any) => {
      const id = r.id || r._id;
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });

    // Filter to only show the logged-in user's reservations
    const userName = user?.name?.toLowerCase() || '';
    const userEmail = user?.email?.toLowerCase() || '';
    const userReservations = unique.filter((r: any) => {
      if (userName && r.name?.toLowerCase() === userName) return true;
      if (userEmail && r.email?.toLowerCase() === userEmail) return true;
      return false;
    });

    setReservations(userReservations);
    setIsLoading(false);
  }, [user]);

  useEffect(() => {
    fetchReservations();
  }, [fetchReservations]);

  const handleCancel = (id: string) => {
    setReservations((prev) => {
      const next = prev.map((r) =>
        r._id === id ? { ...r, status: 'cancelled' as const } : r
      );
      // Persist cancellation to localStorage
      const stored = JSON.parse(localStorage.getItem('kmrbytes_reservations') || '[]');
      const updatedStorage = stored.map((r: any) => {
        const rid = r.id || r._id;
        if (rid === id) return { ...r, status: 'cancelled' };
        return r;
      });
      localStorage.setItem('kmrbytes_reservations', JSON.stringify(updatedStorage));
      return next;
    });
    addToast({
      title: 'Reservation Cancelled',
      description: 'Your reservation has been cancelled successfully.',
      variant: 'info',
    });
    setCancelConfirm(null);
    setSelectedReservation(null);
  };

  const filtered = reservations.filter((res) => {
    const matchesSearch =
      res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.date.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || res.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your reservations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Reservations</h1>
          <p className="text-muted-foreground mt-1">
            View and manage your table reservations
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchReservations}
            className="gap-1.5"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button size="sm" asChild>
            <Link href="/reservation">Book a Table</Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: 'Total Reservations',
            value: reservations.length,
            icon: CalendarDays,
            color: 'text-blue-500',
            bg: 'bg-blue-500/10',
          },
          {
            label: 'Confirmed',
            value: reservations.filter((r) => r.status === 'confirmed').length,
            icon: CheckCircle,
            color: 'text-green-500',
            bg: 'bg-green-500/10',
          },
          {
            label: 'Pending',
            value: reservations.filter((r) => r.status === 'pending').length,
            icon: Clock,
            color: 'text-yellow-500',
            bg: 'bg-yellow-500/10',
          },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-0 bg-card">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                  <div className={`h-10 w-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <Card className="border-0 bg-card">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, date, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors capitalize ${
                    statusFilter === status
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary/50 text-muted-foreground hover:bg-secondary'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reservations List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-5xl mb-4">📅</div>
              <h3 className="text-lg font-semibold mb-2">No reservations found</h3>
              <p className="text-muted-foreground mb-6">
                {reservations.length === 0
                  ? "You haven't made any reservations yet."
                  : 'Try adjusting your search or filters.'}
              </p>
              {reservations.length === 0 && (
                <Button asChild>
                  <Link href="/reservation">Book Your First Table</Link>
                </Button>
              )}
            </motion.div>
          ) : (
            filtered.map((res, index) => (
              <motion.div
                key={res._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
              >
                <Card
                  className="border-0 bg-card hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedReservation(res)}
                >
                  <CardContent className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="hidden sm:flex h-12 w-12 rounded-xl bg-primary/10 items-center justify-center shrink-0">
                          <span className="text-lg font-bold text-primary">
                            {res.guests}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold">{res.name}</span>
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${getStatusColor(res.status)}`}
                            >
                              {res.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <CalendarDays className="h-3.5 w-3.5" />
                              {new Date(res.date).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              {res.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-3.5 w-3.5" />
                              {res.guests} {res.guests === 1 ? 'guest' : 'guests'}
                            </span>
                          </div>
                        </div>
                      </div>
                      {res.status === 'pending' || res.status === 'confirmed' ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-destructive hover:text-destructive shrink-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCancelConfirm(res._id);
                          }}
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Cancel
                        </Button>
                      ) : null}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={!!selectedReservation}
        onClose={() => setSelectedReservation(null)}
        title={`Reservation Details`}
      >
        {selectedReservation && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Name</span>
                <p className="font-medium">{selectedReservation.name}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Phone</span>
                <p className="font-medium">{selectedReservation.phone}</p>
              </div>
              {selectedReservation.email && (
                <div className="col-span-2">
                  <span className="text-muted-foreground">Email</span>
                  <p className="font-medium">{selectedReservation.email}</p>
                </div>
              )}
              <div>
                <span className="text-muted-foreground">Date</span>
                <p className="font-medium">
                  {new Date(selectedReservation.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Time</span>
                <p className="font-medium">{selectedReservation.time}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Guests</span>
                <p className="font-medium">{selectedReservation.guests}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Status</span>
                <p
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize mt-1 ${getStatusColor(selectedReservation.status)}`}
                >
                  {selectedReservation.status}
                </p>
              </div>
            </div>
            {selectedReservation.notes && (
              <div>
                <span className="text-sm text-muted-foreground">Notes</span>
                <p className="text-sm mt-0.5 p-3 rounded-lg bg-muted/30">
                  {selectedReservation.notes}
                </p>
              </div>
            )}
            {selectedReservation.status !== 'cancelled' &&
              selectedReservation.status !== 'completed' && (
                <div className="flex justify-end pt-2 border-t">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      setCancelConfirm(selectedReservation._id);
                    }}
                    className="gap-1.5"
                  >
                    <XCircle className="h-4 w-4" /> Cancel Reservation
                  </Button>
                </div>
              )}
          </div>
        )}
      </Modal>

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={!!cancelConfirm}
        onClose={() => setCancelConfirm(null)}
        title="Cancel Reservation"
        description="Are you sure you want to cancel this reservation? This action cannot be undone."
      >
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setCancelConfirm(null)}>
            Keep Reservation
          </Button>
          <Button
            variant="destructive"
            onClick={() => cancelConfirm && handleCancel(cancelConfirm)}
          >
            Yes, Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
}
