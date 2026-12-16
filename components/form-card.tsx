import type { ComponentProps, ReactNode } from 'react';
import { Card } from '@heroui/react';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';

/** Card shell for every form: icon + title, body, and a darker footer band, set off by a divider, with actions. */
export function FormCard({
  icon,
  title,
  footer,
  children,
  ...props
}: Omit<ComponentProps<'form'>, 'title'> & { icon: IconSvgElement; title: string; footer: ReactNode }) {
  return (
    <Card className="overflow-hidden shadow-form transition-shadow duration-300 focus-within:shadow-form-hover hover:shadow-form-hover">
      <form className="flex flex-1 flex-col gap-3" {...props}>
        <Card.Header className="flex-row items-center gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-soft-foreground">
            <HugeiconsIcon icon={icon} className="size-4" />
          </span>
          <Card.Title>{title}</Card.Title>
        </Card.Header>
        <Card.Content>{children}</Card.Content>
        <Card.Footer className="-mx-4 mt-auto -mb-4 flex flex-wrap items-center justify-between gap-2 border-t border-separator bg-surface-secondary px-4 py-3 dark:bg-[color-mix(in_oklab,var(--surface),black_30%)]">{footer}</Card.Footer>
      </form>
    </Card>
  );
}
