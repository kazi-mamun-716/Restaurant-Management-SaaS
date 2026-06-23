import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken, getCookieName } from '@/lib/auth-server';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(getCookieName())?.value;

    if (!token) {
      return NextResponse.json({ user: null });
    }

    const user = await verifyToken(token);
    if (!user) {
      return NextResponse.json({ user: null });
    }

    return NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone },
    });
  } catch {
    return NextResponse.json({ user: null });
  }
}
