'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { HugeiconsIcon } from '@hugeicons/react';
import { ComputerIcon, Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons';

const themes = [
  { value: 'system', label: 'Системна', icon: ComputerIcon },
  { value: 'light', label: 'Світла', icon: Sun03Icon },
  { value: 'dark', label: 'Темна', icon: Moon02Icon },
] as const;

const subscribe = () => () => {};
/** true only after hydration, so server and client markup match. */
const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false);

/** Theme switcher: three icons, one click. */
export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const value = mounted && (theme === 'light' || theme === 'dark') ? theme : 'system';

  return (
    <div role="radiogroup" aria-label="Тема" className="inline-flex items-center gap-0.5 rounded-[10px] bg-foreground/[0.06] p-0.5 shadow-[inset_0_1px_2px_oklch(0.2_0.01_264/0.08)] dark:bg-black/25 dark:shadow-[inset_0_1px_2px_oklch(0_0_0/0.4)]">
      {themes.map((t) => {
        const active = mounted && value === t.value;
        return (
          <button
            key={t.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={t.label}
            title={`Тема: ${t.label}`}
            onClick={() => setTheme(t.value)}
            className={`flex h-7 w-8 items-center justify-center rounded-lg transition-[color,background-color,box-shadow] duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/40 ${
              active ? 'bg-card text-foreground shadow-[inset_0_1px_0_var(--card-highlight),0_0_0_0.5px_oklch(0.2_0.01_264/0.1),0_1px_3px_oklch(0.2_0.01_264/0.12)] dark:bg-accent dark:shadow-[inset_0_1px_0_var(--card-highlight),0_1px_3px_oklch(0_0_0/0.45)]' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <HugeiconsIcon icon={t.icon} className="size-4" />
          </button>
        );
      })}
    </div>
  );
}
