import type { Metadata } from 'next';
import './globals.css';
import LenisProvider from '@/components/LenisProvider';
import CustomCursor from '@/components/CustomCursor';
import SoundOverlay from '@/components/SoundOverlay';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'FNMNTLS — Building Brands. Driving Growth.',
  description:
    'FNMNTLS is a full-service creative and growth agency — strategy, design, motion, and marketing — under one roof, built for founders who refuse to look ordinary.',
  keywords: [
    'brand strategy',
    'web design',
    'motion design',
    '3D',
    'growth marketing',
    'agency',
    'FNMNTLS',
  ],
  openGraph: {
    title: 'FNMNTLS — Building Brands. Driving Growth.',
    description:
      'Full-service creative and growth agency — strategy, design, motion, and marketing under one roof.',
    type: 'website',
    locale: 'en_US',
    siteName: 'FNMNTLS',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FNMNTLS — Building Brands. Driving Growth.',
    description:
      'Full-service creative and growth agency — strategy, design, motion, and marketing under one roof.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>
          <CustomCursor />
          <SoundOverlay />
          <Navigation />
          <main>{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}
