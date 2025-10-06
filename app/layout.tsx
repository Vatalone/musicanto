import React from 'react';
import type { Metadata } from 'next';
import { Almendra_SC, Rock_Salt, Livvic } from 'next/font/google';
import './globals.css';
import {
  AudioPlayer,
  Footer,
  PageIndicator,
} from '@/features/components/shared';

export const metadata: Metadata = {
  title: 'Musicanto | Music App',
  description: 'Best music app',
};

const oswald = Almendra_SC({
  subsets: ['latin'],
  variable: '--font-oswald',
  weight: ['400'],
});

const livvic = Livvic({
  subsets: ['latin'],
  variable: '--font-livvic',
  weight: ['400', '500', '700', '900'],
});

const rock_salt = Rock_Salt({
  subsets: ['latin'],
  variable: '--font-rocksalt',
  weight: ['400'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${oswald.variable} ${livvic.variable} ${rock_salt.variable}`}
      >
        <PageIndicator />
        <AudioPlayer id={0} />
        {/* <audio ref={} src={}></audio> */}
        {children}
        <Footer />
      </body>
    </html>
  );
}
