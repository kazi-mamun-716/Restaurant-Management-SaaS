import bcrypt from 'bcryptjs';
import { createToken, verifyToken, getCookieName, getCookieMaxAge, UserPayload } from './auth-jwt';
export { createToken, verifyToken, getCookieName, getCookieMaxAge };

const SALT_ROUNDS = 12;

// Derive a display name from an email address (part before @)
// e.g. "john.doe@email.com" → "John Doe", "admin@email.com" → "Admin"
export function deriveNameFromEmail(email: string): string {
  const localPart = email.split('@')[0];
  return localPart
    .split(/[._\-]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// Pre-hashed fixed demo users - only exists server-side, never exposed to client
async function createFixedUsers(): Promise<UserRecord[]> {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return [
    {
      id: 'admin-001',
      name: deriveNameFromEmail('admin@email.com'),
      email: 'admin@email.com',
      passwordHash: await bcrypt.hash('pass123', salt),
      role: 'admin' as const,
      phone: '+1 (555) 000-0001',
    },
    {
      id: 'user-001',
      name: deriveNameFromEmail('user@email.com'),
      email: 'user@email.com',
      passwordHash: await bcrypt.hash('pass123', salt),
      role: 'user' as const,
      phone: '+1 (555) 000-0002',
    },
  ];
}

export interface UserRecord extends UserPayload {
  passwordHash: string;
}

// In-memory store for registered users (persists during server lifetime)
let registeredUsers: UserRecord[] = [];
let fixedUsers: UserRecord[] = [];

// Initialize: hash fixed user passwords on first load
let initPromise: Promise<void> | null = null;
async function ensureInit() {
  if (!initPromise) {
    initPromise = (async () => {
      fixedUsers = await createFixedUsers();
    })();
  }
  return initPromise;
}

function getAllUsers(): UserRecord[] {
  return [...fixedUsers, ...registeredUsers];
}

export async function addRegisteredUser(user: { id: string; name: string; email: string; password: string; role: 'user'; phone?: string }) {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  const passwordHash = await bcrypt.hash(user.password, salt);
  registeredUsers.push({
    id: user.id,
    name: user.name,
    email: user.email,
    passwordHash,
    role: user.role,
    phone: user.phone,
  });
}

export async function findUserByEmail(email: string): Promise<UserRecord | undefined> {
  await ensureInit();
  return getAllUsers().find((u) => u.email === email.toLowerCase());
}

export async function validateCredentials(email: string, password: string): Promise<UserPayload | null> {
  await ensureInit();
  const user = findUserByEmailSync(email);
  if (!user) return null;
  
  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) return null;
  
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
  };
}

// Auto-create a user on first login — derives name from email, accepts any password
export async function findOrCreateUser(email: string, password: string): Promise<UserPayload> {
  await ensureInit();
  
  // Check if user already exists
  const existing = findUserByEmailSync(email);
  if (existing) {
    // Validate password for existing users
    const isValid = await bcrypt.compare(password, existing.passwordHash);
    if (!isValid) throw new Error('Invalid password');
    return {
      id: existing.id,
      name: existing.name,
      email: existing.email,
      role: existing.role,
      phone: existing.phone,
    };
  }
  
  // Auto-create new user with name derived from email
  const id = `user-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const name = deriveNameFromEmail(email);
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  const passwordHash = await bcrypt.hash(password, salt);
  
  const newUser: UserRecord = {
    id,
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: 'user',
  };
  
  registeredUsers.push(newUser);
  
  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
    phone: newUser.phone,
  };
}

// Sync finder used internally after init is ensured
function findUserByEmailSync(email: string): UserRecord | undefined {
  return getAllUsers().find((u) => u.email === email.toLowerCase());
}
