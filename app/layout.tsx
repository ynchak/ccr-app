import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { GeistSans } from 'geist/font/sans';
import { Providers } from '@/app/providers';
import { Backdrop } from '@/components/backdrop';
import { SiteHeader } from '@/components/site-header';
import './globals.css';

export const metadata: Metadata = {
  title: 'CCR',
  description: 'Допомагає в роботі',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <body className={`${GeistSans.variable} min-h-screen font-sans antialiased`}>
        <Providers>
          <Backdrop />
          <SiteHeader />
          {children}
        </Providers>
      </body>
    </html>
  );
}
