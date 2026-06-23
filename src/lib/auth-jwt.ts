import { SignJWT, jwtVerify } from 'jose';

export interface UserPayload {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  phone?: string;
}

// JWT secret from env or a default for development
const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'kmrbytes-dev-jwt-secret-do-not-use-in-production'
);

const COOKIE_NAME = 'kmrbytes_token';
const TOKEN_EXPIRY_DAYS = 7;
const TOKEN_EXPIRY_REMEMBER_DAYS = 30;

export function getCookieName() {
  return COOKIE_NAME;
}

export function getCookieMaxAge(rememberMe: boolean): number {
  return rememberMe
    ? 60 * 60 * 24 * TOKEN_EXPIRY_REMEMBER_DAYS
    : 60 * 60 * 24 * TOKEN_EXPIRY_DAYS;
}

export async function createToken(payload: UserPayload, rememberMe = false): Promise<string> {
  const expiryDays = rememberMe ? TOKEN_EXPIRY_REMEMBER_DAYS : TOKEN_EXPIRY_DAYS;
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${expiryDays}d`)
    .sign(SECRET);
}

export async function verifyToken(token: string): Promise<UserPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return {
      id: payload.id as string,
      name: payload.name as string,
      email: payload.email as string,
      role: payload.role as 'admin' | 'user',
      phone: payload.phone as string | undefined,
    };
  } catch {
    return null;
  }
}
