import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/features/components/shared';

export const metadata: Metadata = {
  title: 'Musicanto | Collection',
  description: 'Best music app',
};

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <main className="min-h-screen">
        <Header type="default" />
        {children}
      </main>
    </>
  );
}
