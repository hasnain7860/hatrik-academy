import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://academy.hatrikventures.com'),
  title: {
    default: 'Hatrik Academy | Master Production-Ready Tech & Design',
    template: '%s | Hatrik Academy',
  },
  description: 'Learn production-level full-stack web development and professional graphics design from actual industry operators. Stop watching basic tutorials, start building real systems.',
  keywords: ['Web Development Course Pakistan', 'Next.js Course', 'Graphics Design Course', 'Hatrik Academy', 'Tech Bootcamp'],
  authors: [{ name: 'Hatrik Ventures' }],
  creator: 'Hatrik Ventures',
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    url: 'https://academy.hatrikventures.com',
    title: 'Hatrik Academy | Real-World Tech & Design',
    description: 'Learn from actual operators. Master Next.js, offline-first architectures, and premium branding.',
    siteName: 'Hatrik Academy',
    // Niche wali image banani paregi tumhe (1200x630 pixels) aur public folder mein rakhni hogi
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Hatrik Academy Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hatrik Academy | Master Real-World Tech',
    description: 'Stop watching basic tutorials, start building real systems.',
    // images: ['/og-image.jpg'], // Uses the OG image by default
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="pt-20 bg-brand-ice text-brand-navy antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}