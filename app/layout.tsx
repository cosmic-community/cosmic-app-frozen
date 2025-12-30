import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CosmicBadge from '@/components/CosmicBadge';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Arendelle Air | Developer Portfolio',
  description: 'A Disney Frozen-themed developer portfolio interview with Marlie.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <body className="bg-[#0c4a6e] text-white min-h-screen flex flex-col font-sans antialiased">
        <Navigation />
        <main className="flex-grow pt-16">
          {children}
        </main>
        <Footer />
        <CosmicBadge bucketSlug={process.env.COSMIC_BUCKET_SLUG || 'disney-frozen-themed-plane-interview-with-marlie-production'} />
      </body>
    </html>
  );
}