'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { CalendarDays, Clock, Users, Phone, User, CheckCircle, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/components/ui/toast';
import { useAuth } from '@/providers/AuthProvider';
import { timeSlots } from '@/data';
import Link from 'next/link';

const reservationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time slot'),
  guests: z.string().min(1, 'Please select number of guests'),
  notes: z.string().optional(),
});

type ReservationForm = z.infer<typeof reservationSchema>;

const guestOptions = [
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '5', label: '5 Guests' },
  { value: '6', label: '6 Guests' },
  { value: '7', label: '7 Guests' },
  { value: '8', label: '8+ Guests' },
];

export default function ReservationPage() {
  const { addToast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [selectedDate, setSelectedDate] = React.useState('');
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [submittedData, setSubmittedData] = React.useState<ReservationForm | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
    setValue,
  } = useForm<ReservationForm>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  const watchedDate = watch('date');
  const watchedTime = watch('time');

  // Pre-fill user data
  React.useEffect(() => {
    if (user?.name) setValue('name', user.name);
    if (user?.email) setValue('email', user.email);
  }, [user, setValue]);

  // Update selected date for time slot filtering
  React.useEffect(() => {
    setSelectedDate(watchedDate);
  }, [watchedDate]);

  const onSubmit = async (data: ReservationForm) => {
    setSubmitError(null);
    
    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email || '',
          date: data.date,
          time: data.time,
          guests: parseInt(data.guests),
          notes: data.notes || '',
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          setSubmitError('Please sign in to make a reservation.');
          return;
        }
        setSubmitError(result.error || 'Failed to create reservation');
        return;
      }

      setSubmittedData(data);
      setIsSubmitted(true);
      addToast({
        title: 'Reservation confirmed!',
        description: `Your table for ${data.guests} on ${data.date} at ${data.time} has been booked.`,
        variant: 'success',
      });
      reset();
      setTimeout(() => setIsSubmitted(false), 8000);
    } catch (error) {
      setSubmitError('Something went wrong. Please try again.');
    }
  };

  if (isSubmitted) {
    return (
      <main className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-green-500/10 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold mb-3">Reservation Confirmed!</h1>
          <p className="text-muted-foreground mb-2">
            Thank you! Your reservation has been received successfully.
          </p>
          <p className="text-sm text-muted-foreground mb-8">
            We&apos;ll send a confirmation to your phone and email shortly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => setIsSubmitted(false)} variant="outline">
              Make Another Reservation
            </Button>
            {isAuthenticated && (
              <Button variant="outline" asChild>
                <Link href="/dashboard/my-reservations">View My Reservations</Link>
              </Button>
            )}
            <Button asChild>
              <Link href="/menu">Browse Our Menu</Link>
            </Button>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="relative py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=85)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm bg-white/10 text-white border-white/20 backdrop-blur-sm">
              Reserve Your Table
            </Badge>
            <h1 className="text-5xl sm:text-6xl font-bold text-white tracking-tight">
              Book a Table
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-lg text-white/70">
              Experience exceptional dining. Reserve your table for an unforgettable meal.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="border-0 bg-card shadow-xl">
            <CardContent className="p-6 sm:p-8 lg:p-10">
              {/* Steps Indicator */}
              <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
                {['Details', 'Date & Time', 'Confirmation'].map((step, i) => (
                  <React.Fragment key={step}>
                    <div className="flex items-center gap-2">
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        i <= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}>
                        {i + 1}
                      </div>
                      <span className="hidden sm:block text-sm font-medium">{step}</span>
                    </div>
                    {i < 2 && <div className="h-px w-8 sm:w-12 bg-border" />}
                  </React.Fragment>
                ))}
              </div>

              {submitError && (
                <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                  {submitError}
                  {submitError.includes('sign in') && (
                    <Button variant="link" size="sm" className="text-red-500 p-0 h-auto ml-1" asChild>
                      <Link href="/login">Sign in here</Link>
                    </Button>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Details */}
                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                    <User className="h-5 w-5 text-primary" />
                    Personal Details
                  </h3>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Full Name *</label>
                      <Input
                        {...register('name')}
                        placeholder="John Doe"
                        className={errors.name ? 'border-destructive' : ''}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Phone *</label>
                      <Input
                        {...register('phone')}
                        placeholder="+1 (555) 000-0000"
                        className={errors.phone ? 'border-destructive' : ''}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium mb-1.5">Email (optional)</label>
                      <Input
                        {...register('email')}
                        type="email"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Reservation Details */}
                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                    <CalendarDays className="h-5 w-5 text-primary" />
                    Reservation Details
                  </h3>
                  <div className="grid gap-5 sm:grid-cols-3">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Date *</label>
                      <div className="relative">
                        <Input
                          {...register('date')}
                          type="date"
                          min={new Date().toISOString().split('T')[0]}
                          className={errors.date ? 'border-destructive' : ''}
                        />
                      </div>
                      {errors.date && (
                        <p className="mt-1 text-xs text-destructive">{errors.date.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Time *</label>
                      <select
                        {...register('time')}
                        className={`flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all appearance-none cursor-pointer ${
                          errors.time ? 'border-destructive' : ''
                        }`}
                      >
                        <option value="" disabled>Select time</option>
                        {timeSlots.map((slot) => (
                          <option
                            key={slot.time}
                            value={slot.time}
                            disabled={!slot.available}
                          >
                            {slot.time} {!slot.available ? '(Full)' : ''}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p className="mt-1 text-xs text-destructive">{errors.time.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Guests *</label>
                      <select
                        {...register('guests')}
                        className={`flex h-11 w-full rounded-xl border border-input bg-background px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all appearance-none cursor-pointer ${
                          errors.guests ? 'border-destructive' : ''
                        }`}
                      >
                        <option value="" disabled>Select guests</option>
                        {guestOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                      {errors.guests && (
                        <p className="mt-1 text-xs text-destructive">{errors.guests.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-sm font-medium mb-1.5">Special Requests</label>
                  <Textarea
                    {...register('notes')}
                    placeholder="Allergies, celebrations, seating preferences..."
                    className="min-h-[80px]"
                  />
                </div>

                <Separator />

                {/* Summary */}
                {watchedDate && watchedTime && watch('guests') && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="rounded-2xl bg-primary/5 border border-primary/10 p-4 sm:p-6"
                  >
                    <h4 className="text-sm font-semibold mb-3">Reservation Summary</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Date</div>
                        <div className="font-medium">{new Date(watchedDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Time</div>
                        <div className="font-medium">{watchedTime}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Guests</div>
                        <div className="font-medium">{watch('guests')} {watch('guests') === '1' ? 'Guest' : 'Guests'}</div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  size="xl"
                  disabled={isSubmitting}
                  className="w-full gap-2"
                >
                  {isSubmitting ? (
                    'Confirming...'
                  ) : (
                    <>
                      Confirm Reservation
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  By booking, you agree to our cancellation policy. Free cancellation up to 2 hours before your reservation.
                </p>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
