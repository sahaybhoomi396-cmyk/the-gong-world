import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import { CartProvider } from '@/context/CartContext';

export const metadata: Metadata = {
  title: 'The Gong World — Haute Perfumery & Apparel',
  description: 'Sensory architecture & curated luxury olfactory creations.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Header />
          <CartDrawer />
          <div style={{ flex: 1 }}>{children}</div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
