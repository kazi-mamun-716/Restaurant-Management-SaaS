import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Reservation from '@/models/Reservation';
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

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    // Admin can see all, users see only their own
    let query = {};
    if (session.user.role === 'admin' && userId) {
      query = { userId };
    } else if (session.user.role !== 'admin') {
      query = { userId: session.user.id };
    }

    const reservations = await Reservation.find(query)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ reservations });
  } catch (error) {
    console.error('Error fetching reservations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reservations' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validation = createReservationSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    await connectDB();

    const reservation = await Reservation.create({
      userId: session.user.id,
      ...validation.data,
      status: 'pending',
    });

    return NextResponse.json(
      {
        message: 'Reservation created successfully!',
        reservation: {
          id: reservation._id.toString(),
          name: reservation.name,
          date: reservation.date,
          time: reservation.time,
          guests: reservation.guests,
          status: reservation.status,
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
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: 'Reservation ID and status are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const reservation = await Reservation.findById(id);
    
    if (!reservation) {
      return NextResponse.json(
        { error: 'Reservation not found' },
        { status: 404 }
      );
    }

    // Users can only cancel their own reservations
    if (session.user.role !== 'admin' && reservation.userId?.toString() !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Users can only cancel, not change to other statuses
    if (session.user.role !== 'admin' && status !== 'cancelled') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    reservation.status = status;
    await reservation.save();

    return NextResponse.json({
      message: `Reservation ${status}`,
      reservation: {
        id: reservation._id.toString(),
        status: reservation.status,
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
