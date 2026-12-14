'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { externalLinks, pages } from '@/lib/forms/registry';
import { ThemeToggle } from '@/components/theme-toggle';

/** Fluent 2 header: neutral bar, TabList-look navigation with a brand indicator. */
export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 bg-card shadow-fluent-4">
      <div className="container mx-auto flex h-12 items-center gap-6 px-4">
        <Link href="/" className="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-ring">
          <span className="grid size-7 place-items-center rounded-lg bg-primary text-[10px] font-bold text-primary-foreground">
            CCR
          </span>
        </Link>
        <nav className="flex h-full">
          {Object.values(pages).map((page) => {
            const active = pathname === page.href;
            return (
              <Link
                key={page.href}
                href={page.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'group relative flex items-center px-3 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
                  active && 'font-semibold text-foreground'
                )}
              >
                {page.title}
                <span
                  className={cn(
                    'absolute inset-x-3 bottom-0 h-[3px] rounded-full transition-colors',
                    active ? 'bg-brand' : 'bg-transparent group-hover:bg-stroke'
                  )}
                />
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <nav className="hidden items-center lg:flex">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                {link.title}
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
