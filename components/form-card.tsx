import type { ComponentProps, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Fluent 2 card: neutralBackground1, 8px radius, shadow4; header with brand icon + subtitle. */
export function FormCard({
  icon: Icon,
  title,
  footer,
  children,
  className,
  ...props
}: Omit<ComponentProps<'form'>, 'title'> & { icon: LucideIcon; title: string; footer: ReactNode }) {
  return (
    <form className={cn('flex flex-col gap-3 rounded-[8px] bg-card p-4 shadow-fluent-4', className)} {...props}>
      <div className="flex items-center gap-2.5">
        <Icon className="size-5 text-brand" strokeWidth={1.75} />
        <h2 className="text-base leading-[22px] font-semibold">{title}</h2>
      </div>
      {children}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">{footer}</div>
    </form>
  );
}
