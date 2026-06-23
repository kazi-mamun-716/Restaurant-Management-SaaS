import { NextResponse } from 'next/server';
import { z } from 'zod';

const createReservationSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone is required'),
  email: z.string().email().optional().or(z.literal('')),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  guests: z.number().min(1).max(20),
  notes: z.string().optional(),
});

const statusUpdateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['pending', 'confirmed', 'cancelled', 'completed']),
});

export async function GET(request: Request) {
  const userEmail = request.headers.get('x-user-email');

  if (!userEmail) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Reservations are managed client-side via localStorage.
  // This endpoint exists for API compatibility.
  return NextResponse.json({ reservations: [] });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = createReservationSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    const id = `res_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    return NextResponse.json(
      {
        message: 'Reservation created successfully!',
        reservation: {
          id,
          ...validation.data,
          status: 'pending',
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating reservation:', error);
    return NextResponse.json(
      { error: 'Failed to create reservation' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const validation = statusUpdateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message: `Reservation ${validation.data.status}`,
      reservation: {
        id: validation.data.id,
        status: validation.data.status,
      },
    });
  } catch (error) {
    console.error('Error updating reservation:', error);
    return NextResponse.json(
      { error: 'Failed to update reservation' },
      { status: 500 }
    );
  }
}
