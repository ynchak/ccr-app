"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

/**
 * Сегментированный переключатель в стиле macOS / Fluent: активный сегмент —
 * приподнятая «таблетка» на утопленной дорожке.
 */
export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  label,
  size = "default",
  className,
}: {
  value: T
  onChange: (value: T) => void
  options: readonly { value: T; label: ReactNode; count?: number }[]
  label: string
  size?: "default" | "sm"
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-[10px] bg-foreground/[0.06] p-0.5 shadow-[inset_0_1px_2px_oklch(0.2_0.01_264/0.08)] dark:bg-black/25 dark:shadow-[inset_0_1px_2px_oklch(0_0_0/0.4)]",
        className
      )}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg font-medium whitespace-nowrap transition-[color,background-color,box-shadow] duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
              size === "sm" ? "h-7 px-2.5 text-xs" : "h-8 px-3 text-[0.8125rem]",
              active
                ? "bg-card text-foreground shadow-[inset_0_1px_0_var(--card-highlight),0_0_0_0.5px_oklch(0.2_0.01_264/0.1),0_1px_3px_oklch(0.2_0.01_264/0.12)] dark:bg-accent dark:shadow-[inset_0_1px_0_var(--card-highlight),0_1px_3px_oklch(0_0_0/0.45)]"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {option.label}
            {option.count !== undefined ? (
              <span
                className={cn(
                  "tabular-nums",
                  active ? "text-muted-foreground" : "text-muted-foreground/70"
                )}
              >
                {option.count}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
