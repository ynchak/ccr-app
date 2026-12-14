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
      <div className="flex items-center gap-2.5 px-4 pt-4 pb-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-primary/10 text-primary dark:bg-primary/15">
          <HugeiconsIcon icon={icon} className="size-[18px]" />
        </span>
        <h2 className="text-[0.9375rem] leading-tight font-semibold tracking-tight">{title}</h2>
      </div>
      <div className="px-4 pb-4">{children}</div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-muted/50 px-4 py-3">
        {footer}
      </div>
    </form>
  );
}
