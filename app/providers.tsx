'use client';

import { useEffect, type ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/toaster';
import { useSettings } from '@/store/settings';

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    void useSettings.persist.rehydrate();
  }, []);

  return (
    <ThemeProvider attribute="class" themes={['light', 'dark']} defaultTheme="system" enableSystem enableColorScheme={false} disableTransitionOnChange>
      {children}
      <Toaster />
    </ThemeProvider>
  );
}
