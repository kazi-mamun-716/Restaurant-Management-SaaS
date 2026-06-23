'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { useToast } from '@/components/ui/toast';
import { reservations as initialReservations } from '@/data';
import { formatDateTime, getStatusColor } from '@/lib/utils';

type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

interface Reservation {
  id: string;
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  tableNumber?: number;
  notes?: string;
  status: ReservationStatus;
  createdAt: string;
}

function loadReservations(): Reservation[] {
  const stored = JSON.parse(localStorage.getItem('kmrbytes_reservations') || '[]');
  const merged = [...stored, ...(initialReservations as Reservation[])];
  const seen = new Set<string>();
  return merged.filter((r) => {
    if (seen.has(r.id)) return false;
    seen.add(r.id);
    return true;
  });
}

function saveReservations(reservations: Reservation[]) {
  localStorage.setItem('kmrbytes_reservations', JSON.stringify(reservations));
}

export default function ReservationsPage() {
  const { addToast } = useToast();
  const [reservations, setReservations] = React.useState<Reservation[]>(initialReservations as Reservation[]);

  React.useEffect(() => {
    setReservations(loadReservations());
  }, []);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [selectedReservation, setSelectedReservation] = React.useState<Reservation | null>(null);

  const filtered = reservations.filter((res) => {
    const matchesSearch = res.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || res.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateStatus = (id: string, status: ReservationStatus) => {
    setReservations((prev) => {
      const next = prev.map((r) => r.id === id ? { ...r, status } : r);
      saveReservations(next);
      return next;
    });
    addToast({
      title: 'Reservation Updated',
      description: `Reservation ${id} has been ${status}.`,
      variant: status === 'cancelled' ? 'error' : 'success',
    });
    setSelectedReservation(null);
  };

  const getNextAction = (res: Reservation) => {
    if (res.status === 'pending') return { to: 'confirmed' as ReservationStatus, label: 'Confirm', icon: CheckCircle };
    if (res.status === 'confirmed') return { to: 'completed' as ReservationStatus, label: 'Mark Completed', icon: CheckCircle };
    return null;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reservations</h1>
        <p className="text-muted-foreground mt-1">
          Manage and track all table reservations.
        </p>
      </div>

      {/* Filters */}
      <Card className="border-0 bg-card">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search reservations..."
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

      {/* List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filtered.map((res, index) => (
            <motion.div
              key={res.id}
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
                        <span className="text-lg font-bold text-primary">{res.guests}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold">{res.name}</span>
                          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${getStatusColor(res.status)}`}>
                            {res.status}
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          {res.date} at {res.time} · {res.guests} guest{res.guests > 1 ? 's' : ''}
                          {res.tableNumber && ` · Table #${res.tableNumber}`}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatDateTime(res.createdAt)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-lg font-semibold mb-2">No reservations found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={!!selectedReservation}
        onClose={() => setSelectedReservation(null)}
        title={`Reservation ${selectedReservation?.id}`}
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
                <div>
                  <span className="text-muted-foreground">Email</span>
                  <p className="font-medium">{selectedReservation.email}</p>
                </div>
              )}
              <div>
                <span className="text-muted-foreground">Date</span>
                <p className="font-medium">{selectedReservation.date}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Time</span>
                <p className="font-medium">{selectedReservation.time}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Guests</span>
                <p className="font-medium">{selectedReservation.guests}</p>
              </div>
              {selectedReservation.tableNumber && (
                <div>
                  <span className="text-muted-foreground">Table #</span>
                  <p className="font-medium">{selectedReservation.tableNumber}</p>
                </div>
              )}
              <div>
                <span className="text-muted-foreground">Status</span>
                <p className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize mt-1 ${getStatusColor(selectedReservation.status)}`}>
                  {selectedReservation.status}
                </p>
              </div>
            </div>
            {selectedReservation.notes && (
              <div>
                <span className="text-sm text-muted-foreground">Notes</span>
                <p className="text-sm mt-0.5">{selectedReservation.notes}</p>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2 border-t">
              {selectedReservation.status !== 'cancelled' && selectedReservation.status !== 'completed' && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => updateStatus(selectedReservation.id, 'cancelled')}
                  className="gap-1.5"
                >
                  <XCircle className="h-4 w-4" /> Cancel
                </Button>
              )}
              {getNextAction(selectedReservation) && (
                <Button
                  size="sm"
                  onClick={() => updateStatus(selectedReservation.id, getNextAction(selectedReservation)!.to)}
                  className="gap-1.5"
                >
                  <CheckCircle className="h-4 w-4" />
                  {getNextAction(selectedReservation)!.label}
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
