import type { ComponentProps, ReactNode } from 'react';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import { cn } from '@/lib/utils';

/** Card shell for every form: elevated surface, tonal icon, body, tinted footer with actions. */
export function FormCard({
  icon,
  title,
  footer,
  children,
  className,
  ...props
}: Omit<ComponentProps<'form'>, 'title'> & { icon: IconSvgElement; title: string; footer: ReactNode }) {
  return (
    <form
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl bg-card bg-[linear-gradient(to_bottom,var(--card),var(--card-sheen))] text-card-foreground shadow-card transition-shadow duration-300 focus-within:shadow-card-hover hover:shadow-card-hover',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2.5 px-3.5 pt-3 pb-2.5">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary bg-[linear-gradient(to_bottom,color-mix(in_oklch,var(--primary),white_18%),var(--primary))] text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_1px_2px_rgb(0_0_0/0.12),0_3px_8px_-2px_color-mix(in_oklch,var(--primary),transparent_50%)]">
          <HugeiconsIcon icon={icon} className="size-4" />
        </span>
        <h2 className="text-sm leading-tight font-semibold tracking-tight">{title}</h2>
      </div>
      <div className="px-3.5 pb-3.5">{children}</div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 bg-card-footer px-3.5 py-2.5 shadow-[inset_0_1px_0_var(--hairline),inset_0_3px_6px_-4px_oklch(0.2_0.01_264/0.1)] dark:shadow-[inset_0_1px_0_oklch(0_0_0/0.4),inset_0_3px_6px_-4px_oklch(0_0_0/0.5)]">
        {footer}
      </div>
    </form>
  );
}
