import { Inter, Syne } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/context/CartContext';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const syne = Syne({ subsets: ['latin'], variable: '--font-syne' });

export const metadata = {
  title: 'Aetheris | Future-Forward Tech Accessories',
  description:
    'Discover premium futuristic tech accessories and minimalist electric mobility gear. Engineered for those who demand excellence.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${syne.variable}`}>
      <body className="antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
