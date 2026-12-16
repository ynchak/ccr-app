'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { ToggleButton, ToggleButtonGroup } from '@heroui/react';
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
    <ToggleButtonGroup
      aria-label="Тема"
      size="sm"
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={mounted ? [value] : []}
      onSelectionChange={(keys) => {
        const [key] = keys;
        if (key !== undefined) setTheme(String(key));
      }}
    >
      {themes.map((t, i) => (
        <ToggleButton key={t.value} id={t.value} isIconOnly aria-label={`Тема: ${t.label}`}>
          {i > 0 && <ToggleButtonGroup.Separator />}
          <HugeiconsIcon icon={t.icon} className="size-4" />
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
