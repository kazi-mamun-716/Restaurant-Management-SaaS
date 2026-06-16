# 🍽️ SavoryBites — Premium Restaurant Management System

> **Live Site:** [restaurant.kazimamun.net](https://restaurant.kazimamun.net)
> **Main Portfolio:** [kazimamun.net](https://kazimamun.net)

A production-ready, full-stack **Restaurant Management System** built with Next.js 15, featuring a customer-facing restaurant website and a role-based SaaS admin dashboard with authentication.

---

## 📋 Table of Contents

- [Features Overview](#features-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Customer Website](#-customer-website)
- [Admin Dashboard](#-admin-dashboard)
- [Authentication & Roles](#-authentication--roles)
- [Database](#-database)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
- [Deployment Guide](#-deployment-guide)
- [Managing the Site](#-managing-the-site)
- [License](#-license)

---

## 🌟 Features Overview

### Customer-Facing Website
| Feature | Description |
|---------|-------------|
| **Home Page** | Hero carousel with food imagery, featured dishes, category showcase, special offers, testimonials, restaurant story, contact CTA |
| **Menu Page** | Full menu with 24+ food items across 9 categories, search, category filtering, price display, ratings, add-to-cart UI |
| **About Page** | Restaurant story timeline, core values, team profiles, achievement stats |
| **Contact Page** | Zod-validated contact form, contact info cards, map placeholder |
| **Reservation Page** | Date picker, time slot selection, guest count, special requests, Zod form validation, confirmation UI |

### Admin Dashboard
| Feature | Description |
|---------|-------------|
| **Dashboard Overview** | 6 stat cards (revenue, orders, items), revenue chart, order status distribution, recent orders table |
| **Orders Management** | Full order list with search/filter, order detail modal, status workflow (Pending → Confirmed → Cooking → Ready → Delivered) |
| **Menu Management** | Add/edit/delete food items, category management, search/filter, featured/sale toggles |
| **Reservations Management** | Reservation list with search/filter, confirm/cancel/complete status updates |
| **Analytics** | 3-tab dashboard: Overview (peak hours, key metrics), Menu Performance (top sellers, category revenue), Customers (insights, returning rate) |
| **Settings** | Restaurant info, notification toggles, appearance settings |

### Authentication & Security
- Email/password authentication via NextAuth.js (Credentials Provider)
- JWT-based sessions (30-day expiry)
- Passwords hashed with bcryptjs (12 salt rounds)
- Role-based access control (Admin / User)
- Middleware-protected dashboard routes
- Users can only manage their own reservations

### UI/UX Highlights
- Premium glassmorphism design with restaurant theme
- Framer Motion animations (staggered reveals, hover effects, page transitions)
- Mobile-first responsive design
- Loading skeletons for dashboard sidebar, stat cards, charts, and tables
- Toast notification system
- Custom 404 page

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 16** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS v4** | Utility-first CSS with custom theme |
| **Framer Motion** | Animations and transitions |
| **NextAuth.js v4** | Authentication with JWT strategy |
| **MongoDB + Mongoose** | Database and ODM |
| **bcryptjs** | Password hashing |
| **React Hook Form** | Form management |
| **Zod v4** | Schema validation |
| **Lucide React** | Icon library |
| **Radix UI** | Accessible UI primitives |

---

## 📁 Project Structure

```
restaurant-management/
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── about/                  # About page
│   │   ├── api/                    # API routes
│   │   │   ├── auth/[...nextauth]/ # NextAuth handler
│   │   │   ├── register/           # User registration
│   │   │   ├── reservations/       # Reservations CRUD
│   │   │   └── seed/               # Demo data seeder
│   │   ├── contact/                # Contact page
│   │   ├── dashboard/              # Admin & User dashboard (protected)
│   │   │   ├── analytics/          # Analytics tab
│   │   │   ├── menu/               # Menu management CRUD
│   │   │   ├── my-reservations/    # User's own reservations
│   │   │   ├── orders/             # Order management
│   │   │   ├── profile/            # User profile
│   │   │   ├── reservations/       # Reservation management
│   │   │   ├── settings/           # Restaurant settings
│   │   │   ├── layout.tsx          # Dashboard layout
│   │   │   └── page.tsx            # Dashboard overview
│   │   ├── login/                  # Login page
│   │   ├── menu/                   # Menu page
│   │   ├── register/               # Register page
│   │   ├── reservation/            # Reservation booking page
│   │   ├── globals.css             # Global styles + Tailwind theme
│   │   ├── layout.tsx              # Root layout with Navbar/Footer
│   │   ├── not-found.tsx           # Custom 404 page
│   │   └── page.tsx                # Home page
│   ├── components/
│   │   ├── layout/                 # Navbar, Footer, DashboardSidebar
│   │   ├── sections/               # Home page sections (Hero, Featured, etc.)
│   │   ├── shared/                 # Shared components
│   │   └── ui/                     # UI primitives (Button, Card, Modal, etc.)
│   ├── data/                       # Mock data (foods, orders, dashboard stats)
│   ├── lib/                        # Utilities, MongoDB, NextAuth config
│   ├── models/                     # Mongoose models (User, Reservation)
│   ├── providers/                  # AuthProvider (session context)
│   ├── types/                      # TypeScript types + NextAuth type augmentation
│   └── middleware.ts               # Route protection
├── .env.local                      # Environment variables
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## 👤 Customer Website

### Pages & Routes

| Route | Page | Features |
|-------|------|----------|
| `/` | Home | Hero carousel, featured foods, categories, special offers, testimonials, restaurant story, contact CTA |
| `/menu` | Menu | 24+ food items, search, 9 category filters, price display, ratings, discount badges |
| `/about` | About | Restaurant story, 6 core values, 3 team profiles, stats, contact CTA |
| `/contact` | Contact | Zod-validated form (name, email, phone, subject, message), Google Maps placeholder |
| `/reservation` | Reservation | Date picker, 18 time slots, guest selection, special requests, Zod validation, live summary |
| `/login` | Login | Email/password form, demo credentials panel, forgot password hint |
| `/register` | Register | Full registration form, password confirmation, success confirmation UI |

### Navigation
- **Top Navbar:** Logo, links (Home, Menu, About, Contact, Reservation), cart icon, phone number, Sign In / Dashboard button (auth-aware)
- **Footer:** Brand info, quick links, menu links, contact details, social media icons

---

## 🧑‍💼 Admin Dashboard

### Access
- **Route:** `/dashboard`
- **Protected by:** NextAuth middleware (requires authentication)
- **Role-based:** Admins see full nav; regular users see My Reservations + Profile only

### Dashboard Pages

| Route | Page | Role | Features |
|-------|------|------|----------|
| `/dashboard` | Overview | All | 6 stat cards, revenue bar chart, order status distribution, recent orders table, loading skeleton |
| `/dashboard/orders` | Orders | Admin | Full order list, search/filter by status, order detail modal, status workflow (pending→confirmed→cooking→ready→delivered) |
| `/dashboard/menu` | Menu CRUD | Admin | Grid of all items, add/edit modal form (name, price, category, description, image, featured/sale toggles), delete with confirmation |
| `/dashboard/reservations` | Reservations | Admin | All reservations list, search/filter, detail modal, confirm/cancel/complete actions |
| `/dashboard/analytics` | Analytics | Admin | 3-tab view: Overview (peak hours, avg order value), Menu Performance (top sellers, category revenue), Customers (insights, returning rate) |
| `/dashboard/settings` | Settings | Admin | Restaurant info form, notification toggles, appearance settings |
| `/dashboard/my-reservations` | My Reservations | User | User's own reservations, search/filter by status, cancel with confirmation, book new table link |
| `/dashboard/profile` | Profile | User | Account details, role badge, member since, sign out button |

### Order Status Workflow
```
Pending → Confirmed → Cooking → Ready → Delivered
    ↓          ↓
Cancelled    Cancelled
```

### Demo Credentials
| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@savorybites.com | admin123 |
| **User** | user@savorybites.com | user123 |

---

## 🔐 Authentication & Roles

### How Authentication Works
1. **Registration:** Users sign up at `/register` → data sent to `POST /api/register` → password hashed with bcryptjs (12 rounds) → user stored in MongoDB
2. **Login:** Users sign in at `/login` → `signIn('credentials')` validates against MongoDB → JWT token created
3. **Session:** NextAuth JWT strategy (30-day expiry) — token stored in httpOnly cookie
4. **Middleware:** `middleware.ts` protects all `/dashboard/*` routes — redirects to `/login` if unauthenticated
5. **Role Enforcement:**
   - Admin routes (`/dashboard/orders`, `/menu`, `/reservations`, `/analytics`, `/settings`) — blocked for non-admin users
   - Regular users redirected to `/dashboard/my-reservations` on login

### Auth Context (Client-Side)
The `useAuth()` hook provides:
- `user` — `{ id, name, email, role, image }` or `null`
- `isLoading` — `true` while session loads
- `isAdmin` — `true` if role === 'admin'
- `isAuthenticated` — `true` if logged in

---

## 🗄️ Database

### MongoDB Collections

#### Users
```typescript
{
  _id: ObjectId,
  name: string,
  email: string (unique),
  password: string (hashed, select: false),
  phone?: string,
  role: 'admin' | 'user',
  image?: string,
  emailVerified?: Date,
  createdAt: Date,
  updatedAt: Date
}
```

#### Reservations
```typescript
{
  _id: ObjectId,
  userId?: ObjectId (ref: User),
  name: string,
  phone: string,
  email?: string,
  date: string (YYYY-MM-DD),
  time: string (HH:MM),
  guests: number (1-20),
  tableNumber?: number,
  notes?: string (max 500 chars),
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed',
  createdAt: Date,
  updatedAt: Date
}
```

---

## 📡 API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| `GET/POST` | `/api/auth/[...nextauth]` | — | NextAuth handler |
| `POST` | `/api/register` | — | Create new user account |
| `GET` | `/api/reservations` | ✅ | List reservations (admin: all, user: own) |
| `POST` | `/api/reservations` | ✅ | Create new reservation |
| `PATCH` | `/api/reservations` | ✅ | Update reservation status |
| `POST` | `/api/seed` | — | Seed demo data (admin + user + reservations) |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ (recommended: 20+)
- **MongoDB** — local install or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier
- **npm** or **yarn**

### 1. Clone & Install
```bash
cd restaurant-management
npm install
```

### 2. Configure Environment
Create `.env.local` (already created — update values):
```env
# MongoDB Connection
# Local: mongodb://localhost:27017/restaurant-management
# Atlas: mongodb+srv://<user>:<pass>@cluster.xxxxx.mongodb.net/restaurant-management
MONGODB_URI=mongodb://localhost:27017/restaurant-management

# NextAuth
NEXTAUTH_URL=http://localhost:3000  # For production: https://restaurant.kazimamun.net
NEXTAUTH_SECRET=your-super-secret-key-change-in-production-minimum-32-chars
```
> **Generate a secure secret:** `openssl rand -base64 32`

### 3. Start MongoDB
```bash
# Local install
mongod

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:7
```

### 4. Run the App
```bash
npm run dev
```
Visit **[http://localhost:3000](http://localhost:3000)**

### 5. Seed Demo Data
```bash
curl -X POST http://localhost:3000/api/seed
```
This creates:
- **Admin:** admin@savorybites.com / admin123
- **User:** user@savorybites.com / user123
- 2 sample reservations for the demo user

### 6. Build for Production
```bash
npm run build
npm start
```

---

## 🌐 Deployment Guide

### Deploy to Vercel (Recommended)

1. Push the code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Configure environment variables:
   - `MONGODB_URI` — your MongoDB Atlas connection string
   - `NEXTAUTH_URL` — `https://restaurant.kazimamun.net`
   - `NEXTAUTH_SECRET` — a secure random string
4. Set custom domain: `restaurant.kazimamun.net`
5. Deploy!

### Deploy to cPanel / VPS

1. Build the project:
   ```bash
   npm run build
   ```
2. Upload the `.next` folder, `public` folder, `package.json`, `next.config.ts`, and `node_modules` to your server
3. Set up a Node.js app in cPanel pointing to `node_modules/.bin/next start`
4. Configure Nginx/Apache reverse proxy to forward requests to port 3000
5. Set environment variables in your hosting panel
6. Point `restaurant.kazimamun.net` DNS to your server

### Production Checklist
- [ ] Generate a strong `NEXTAUTH_SECRET`
- [ ] Use MongoDB Atlas (not localhost)
- [ ] Enable HTTPS (Vercel does this automatically)
- [ ] Set `NEXTAUTH_URL` to your production domain
- [ ] Test the seed endpoint after deployment

---

## 🛠️ Managing the Site

### Adding Menu Items
1. Login as **Admin** (admin@savorybites.com / admin123)
2. Go to **Dashboard → Menu**
3. Click **"Add New Item"** and fill in: name, price, category, description, image URL
4. Toggle Featured/Special Offer for promotional badges

### Managing Orders
- View all orders in **Dashboard → Orders**
- Click any order to see details and update status
- Workflow: Pending → Confirmed → Cooking → Ready → Delivered

### Managing Reservations
- **Admin:** See all reservations in Dashboard → Reservations
- **Users:** See their own reservations in Dashboard → My Reservations
- Users can cancel their own pending/confirmed reservations
- Admins can confirm, complete, or cancel any reservation

### Customer Booking Flow
1. Customer visits `restaurant.kazimamun.net/reservation`
2. Selects date, time, and guest count
3. Fills in personal details
4. Submits — reservation is saved to MongoDB with status "pending"
5. Customer can view/cancel their reservations from Dashboard → My Reservations

### Skinning & Branding
- **Colors:** Edit CSS variables in `src/app/globals.css` under `@theme`
- **Logo:** Replace the "R" in Navbar/Footer/Sidebar with your logo
- **Name:** Update "SavoryBites" throughout the codebase
- **Images:** Replace Unsplash URLs in data files with your own images
- **Contact Info:** Update phone, email, address in `src/data/index.ts`

---

## 📄 License

This project is built for **kazimamun.net** portfolio purposes. You are free to use and modify it for your own restaurant projects.

---

<p align="center">
  Built with ❤️ by <a href="https://kazimamun.net">Kazi Mamun</a>
  <br>
  Live: <a href="https://restaurant.kazimamun.net">restaurant.kazimamun.net</a>
</p>
