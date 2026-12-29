import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Kurumsal Fatura Takip Sistemi',
  description: 'Kurumsal Fatura Takip ve Yönetim Sistemi',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={plusJakartaSans.variable}>
      <body>
        {/* Tüm sayfalar ve bileşenler bu alan içinde render edilir */}
        {children}
      </body>
    </html>
  );
}
