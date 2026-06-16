import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Reservation from '@/models/Reservation';

export async function POST() {
  try {
    await connectDB();

    // Check if demo users already exist
    const existingAdmin = await User.findOne({ email: 'admin@savorybites.com' });
    if (existingAdmin) {
      return NextResponse.json({
        message: 'Demo data already exists',
        users: [
          { email: 'admin@savorybites.com', password: 'admin123', role: 'admin' },
          { email: 'user@savorybites.com', password: 'user123', role: 'user' },
        ],
      });
    }

    const salt = await bcrypt.genSalt(12);

    // Create admin user
    const admin = await User.create({
      name: 'Admin SavoryBites',
      email: 'admin@savorybites.com',
      password: await bcrypt.hash('admin123', salt),
      role: 'admin',
      phone: '+1 (555) 111-2222',
    });

    // Create regular user
    const user = await User.create({
      name: 'John Doe',
      email: 'user@savorybites.com',
      password: await bcrypt.hash('user123', salt),
      role: 'user',
      phone: '+1 (555) 333-4444',
    });

    // Create demo reservations for the user
    await Reservation.create([
      {
        userId: user._id,
        name: 'John Doe',
        phone: '+1 (555) 333-4444',
        email: 'user@savorybites.com',
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        time: '19:00',
        guests: 4,
        notes: 'Anniversary dinner',
        status: 'confirmed',
      },
      {
        userId: user._id,
        name: 'John Doe',
        phone: '+1 (555) 333-4444',
        email: 'user@savorybites.com',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        time: '20:00',
        guests: 2,
        status: 'pending',
      },
    ]);

    return NextResponse.json({
      message: 'Demo data seeded successfully!',
      users: [
        { email: 'admin@savorybites.com', password: 'admin123', role: 'admin' },
        { email: 'user@savorybites.com', password: 'user123', role: 'user' },
      ],
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json({ error: 'Failed to seed data' }, { status: 500 });
  }
}
