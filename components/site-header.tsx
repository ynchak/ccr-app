"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { externalLinks, pages } from "@/lib/forms/registry";
import { ThemeSwitcher } from "@/components/theme-switcher";

/** Sticky frosted bar over the window background, same volume as the form cards: mark, section switcher, external links, theme. */
export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-2 z-20 mx-auto mb-2 flex h-12 w-full max-w-[1440px] items-center gap-3 rounded-2xl bg-card/75 bg-[linear-gradient(to_bottom,color-mix(in_oklch,var(--card),transparent_20%),color-mix(in_oklch,var(--card-sheen),transparent_20%))] px-2 shadow-card backdrop-blur-xl backdrop-saturate-150">
      <Link
        href="/"
        aria-label="CCR — на головну"
        className="group flex shrink-0 items-center gap-2 rounded-[10px] pr-1.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
      >
        <span className="grid size-8 place-items-center rounded-[10px] bg-[linear-gradient(135deg,#6a95e6,#7a74d4)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_1px_2px_rgb(0_0_0/0.15),0_4px_10px_-3px_rgb(106_120_220/0.55)] transition-transform duration-300 ease-spring group-hover:scale-105">
          <svg viewBox="0 0 64 64" aria-hidden="true" className="size-6">
            <g
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="5.5"
            >
              <path d="M15 20h12M15 32h12M15 44h12" />
              <path d="M27 20c8 0 6 12 14 12M27 44c8 0 6-12 14-12M27 32h14" />
            </g>
            <circle cx="47" cy="32" r="6" fill="currentColor" />
          </svg>
        </span>
        <span className="hidden text-sm font-semibold tracking-tight sm:inline">
          CCR
        </span>
      </Link>
      <span
        aria-hidden="true"
        className="hidden h-5 w-px bg-hairline sm:block"
      />
      <nav
        aria-label="Розділи"
        className="inline-flex items-center gap-0.5 rounded-[10px] bg-foreground/[0.06] p-0.5 shadow-[inset_0_1px_2px_oklch(0.2_0.01_264/0.08)] dark:bg-black/25 dark:shadow-[inset_0_1px_2px_oklch(0_0_0/0.4)]"
      >
        {Object.values(pages).map((page) => {
          const active = pathname === page.href;
          return (
            <Link
              key={page.href}
              href={page.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex h-7 items-center rounded-lg px-3 text-[0.8125rem] font-medium whitespace-nowrap transition-[color,background-color,box-shadow] duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
                active
                  ? "bg-card text-foreground shadow-[inset_0_1px_0_var(--card-highlight),0_0_0_0.5px_oklch(0.2_0.01_264/0.1),0_1px_3px_oklch(0.2_0.01_264/0.12)] dark:bg-accent dark:shadow-[inset_0_1px_0_var(--card-highlight),0_1px_3px_oklch(0_0_0/0.45)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {page.title}
            </Link>
          );
        })}
      </nav>
      <div className="ml-auto flex items-center gap-1.5">
        <nav
          aria-label="Посилання"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-[0.8125rem] font-medium text-muted-foreground transition-colors outline-none hover:bg-foreground/[0.06] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/40"
            >
              {link.title}
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                className="size-3.5 opacity-60 transition-[transform,opacity] duration-200 group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100"
              />
            </a>
          ))}
        </nav>
        <span
          aria-hidden="true"
          className="hidden h-5 w-px bg-hairline lg:block"
        />
        <ThemeSwitcher />
      </div>
    </header>
  );
}
