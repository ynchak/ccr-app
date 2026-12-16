'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import { RouterProvider, Toast } from '@heroui/react';
import { useSettings } from '@/store/settings';

export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    void useSettings.persist.rehydrate();
  }, []);

  return (
    <ThemeProvider attribute="class" themes={['light', 'dark']} defaultTheme="system" enableSystem disableTransitionOnChange>
      {/* Lets HeroUI links and tabs with href navigate client-side through the Next.js router. */}
      <RouterProvider navigate={router.push}>
        {children}
        <Toast.Provider placement="bottom end" width={360} />
      </RouterProvider>
    </ThemeProvider>
  );
}
