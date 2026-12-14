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
      className={cn('flex flex-col overflow-hidden rounded-2xl bg-card text-card-foreground shadow-e2 ring-1 ring-hairline', className)}
      {...props}
    >
      <div className="flex items-center gap-2 px-3.5 pt-3 pb-2">
        <span className="grid size-6 shrink-0 place-items-center rounded-md bg-primary/10 text-primary dark:bg-primary/15">
          <HugeiconsIcon icon={icon} className="size-3.5" />
        </span>
        <h2 className="text-sm leading-tight font-semibold tracking-tight">{title}</h2>
      </div>
      <div className="px-3.5 pb-3">{children}</div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-muted/50 px-3.5 py-2">
        {footer}
      </div>
    </form>
  );
}
