'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { externalLinks, pages } from '@/lib/forms/registry';
import { ThemeToggle } from '@/components/theme-toggle';

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="surface container mx-auto flex h-14 items-center gap-4 rounded-2xl px-3">
        <Link href="/" className="flex items-center gap-2.5 pl-1">
          <span className="glow-gradient grid size-8 place-items-center rounded-lg text-[11px] font-black tracking-tight text-white shadow-[inset_0_1px_0_0_oklch(1_0_0/30%),0_4px_14px_-2px_var(--glow)]">
            CCR
          </span>
        </Link>
        <nav className="well flex gap-0.5 rounded-xl p-1">
          {Object.values(pages).map((page) => {
            const active = pathname === page.href;
            return (
              <Link
                key={page.href}
                href={page.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-all hover:text-foreground',
                  active &&
                    'bg-card text-foreground shadow-[inset_0_1px_0_0_var(--highlight),0_0_0_1px_var(--border),0_2px_8px_-2px_hsl(var(--shadow-color)/0.4)]'
                )}
              >
                {page.title}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <nav className="hidden items-center gap-0.5 lg:flex">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-0.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                {link.title}
                <ArrowUpRightIcon className="size-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
