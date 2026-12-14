'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { externalLinks, pages } from '@/lib/forms/registry';
import { ThemeToggle } from '@/components/theme-toggle';

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-14 items-center gap-6 px-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          CCR
        </Link>
        <nav className="flex gap-1">
          {Object.values(pages).map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground',
                pathname === page.href && 'bg-muted font-medium text-foreground'
              )}
            >
              {page.title}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <nav className="hidden gap-1 md:flex">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.title}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
