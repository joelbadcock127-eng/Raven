import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

// Fonts are kept in src/fonts so builds never depend on Google Fonts answering
const inter = localFont({ src: '../fonts/Inter-Regular.woff2', weight: '300 500', display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Decra — booking-generation platform',
  description:
    'Decra finds accommodation demand, identifies empty dates and turns those opportunities into direct bookings.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Decra',
    statusBarStyle: 'default',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
