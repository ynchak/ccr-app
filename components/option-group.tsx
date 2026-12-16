'use client';

import { ToggleButton, ToggleButtonGroup } from '@heroui/react';

/** Single-choice segmented control built on HeroUI's ToggleButtonGroup. */
export function OptionGroup({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
  className?: string;
}) {
  return (
    <ToggleButtonGroup
      aria-label={label}
      size="sm"
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={[value]}
      onSelectionChange={(keys) => {
        const [key] = keys;
        if (key !== undefined) onChange(String(key));
      }}
      className={className}
    >
      {options.map((option, i) => (
        <ToggleButton key={option.value} id={option.value}>
          {i > 0 && <ToggleButtonGroup.Separator />}
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
