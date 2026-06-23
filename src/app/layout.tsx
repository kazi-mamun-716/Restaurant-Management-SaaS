import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ToastProvider } from '@/components/ui/toast';
import { AuthWrapper } from '@/providers/AuthProvider';
import { CartProvider } from '@/providers/CartProvider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: {
    default: 'kmrbytes | Premium Restaurant & Dining Experience',
    template: '%s | kmrbytes',
  },
  description:
    'Experience exceptional dining at kmrbytes. Handcrafted dishes made with the finest ingredients, served in an atmosphere of elegance and warmth. Reserve your table today.',
  keywords: [
    'restaurant',
    'fine dining',
    'gourmet food',
    'burgers',
    'pizza',
    'pasta',
    'reservations',
    'kmrbytes',
    'restaurant management system',
    'online reservation',
    'restaurant dashboard',
    'Kazi Mamun',
  ],
  authors: [{ name: 'Kazi Mamun', url: 'https://kazimamun.net' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://restaurant.kazimamun.net',
    siteName: 'kmrbytes',
    title: 'kmrbytes | Premium Restaurant & Dining Experience',
    description:
      'Experience exceptional dining at kmrbytes. Handcrafted dishes made with the finest ingredients.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'kmrbytes Restaurant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'kmrbytes | Premium Restaurant & Dining Experience',
    description:
      'Experience exceptional dining at kmrbytes. Handcrafted dishes made with the finest ingredients.',
    images: ['https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80'],
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL('https://restaurant.kazimamun.net'),
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <ToastProvider>
          <AuthWrapper>
            <CartProvider>
              <Navbar />
              {children}
              <Footer />
            </CartProvider>
          </AuthWrapper>
        </ToastProvider>
      </body>
    </html>
  );
}
