'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { cn } from '@/lib/utils';
import { externalLinks, pages } from '@/lib/forms/registry';
import { ThemeSwitcher } from '@/components/theme-switcher';

/** Header on the window background: mark, section switcher, external links, theme. */
export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="mx-auto flex w-full max-w-[1440px] items-center gap-3 px-2 pt-1 pb-2 lg:px-1">
      <Link
        href="/"
        aria-label="CCR"
        className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[linear-gradient(135deg,#6a95e6,#7a74d4)] text-[10px] font-bold tracking-tight text-white shadow-e2"
      >
        CCR
      </Link>
      <nav aria-label="Розділи" className="inline-flex items-center gap-0.5 rounded-[10px] bg-foreground/[0.06] p-0.5">
        {Object.values(pages).map((page) => {
          const active = pathname === page.href;
          return (
            <Link
              key={page.href}
              href={page.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'inline-flex h-8 items-center rounded-lg px-3 text-[0.8125rem] font-medium whitespace-nowrap transition-[color,background-color,box-shadow] duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/40',
                active ? 'bg-card text-foreground shadow-e2 dark:bg-accent' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {page.title}
            </Link>
          );
        })}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <nav aria-label="Посилання" className="hidden items-center gap-0.5 lg:flex">
          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[0.8125rem] font-medium text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
            >
              {link.title}
              <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5" />
            </a>
          ))}
        </nav>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
