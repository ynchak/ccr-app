'use client';

import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { Link, Separator, Tabs } from '@heroui/react';
import { externalLinks, pages } from '@/lib/forms/registry';
import { Logo } from '@/components/logo';
import { ThemeSwitcher } from '@/components/theme-switcher';

/** Sticky top bar: mark, section tabs, external links, theme. */
export function SiteHeader() {
  const pathname = usePathname();
  const sections = Object.values(pages);

  return (
    <header className="sticky top-0 z-20 border-b border-separator bg-background/80 backdrop-blur-lg">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-4 px-4 md:px-6">
        <NextLink href="/" aria-label="CCR — на головну" className="flex shrink-0 items-center gap-2">
          <Logo className="size-8" />
          <span className="hidden text-base font-semibold tracking-tight sm:inline">CCR</span>
        </NextLink>

        <Tabs selectedKey={pathname} className="min-w-0">
          <Tabs.ListContainer>
            <Tabs.List aria-label="Розділи">
              {sections.map((page) => (
                <Tabs.Tab key={page.href} id={page.href} href={page.href} className="whitespace-nowrap">
                  {page.title}
                  <Tabs.Indicator />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
        </Tabs>

        <div className="ml-auto flex items-center gap-3">
          <nav aria-label="Посилання" className="hidden items-center gap-4 lg:flex">
            {externalLinks.map((link) => (
              <Link key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-sm">
                {link.title}
                <Link.Icon />
              </Link>
            ))}
          </nav>
          <Separator orientation="vertical" className="hidden h-5 lg:block" />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
