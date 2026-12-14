import type { ComponentProps, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Shared shell for every form: glass surface, icon badge, title, body, footer. */
export function FormCard({
  icon: Icon,
  title,
  footer,
  children,
  className,
  ...props
}: Omit<ComponentProps<'form'>, 'title'> & { icon: LucideIcon; title: string; footer: ReactNode }) {
  return (
    <form className={cn('surface surface-hover flex flex-col rounded-2xl', className)} {...props}>
      <div className="flex items-center gap-3 px-5 pt-5 pb-4">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--primary)_25%,transparent)]">
          <Icon className="size-4" />
        </span>
        <h2 className="font-semibold tracking-tight">{title}</h2>
      </div>
      <div className="px-5">{children}</div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 px-5 py-4">
        {footer}
      </div>
    </form>
  );
}
