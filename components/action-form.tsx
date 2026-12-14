'use client';

import { useState, type FormEvent } from 'react';
import { ExternalLinkIcon, LinkIcon, ReplaceAllIcon, TableRowsSplitIcon } from 'lucide-react';
import { toast } from 'sonner';
import { FormCard } from '@/components/form-card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { copyToClipboard, openInNewTabs } from '@/lib/browser';
import { parseLines } from '@/lib/forms/lines';
import { ActionError, type ActionFormConfig, type ActionIcon } from '@/lib/forms/types';
import { getSettings } from '@/store/settings';

const icons: Record<ActionIcon, typeof ExternalLinkIcon> = {
  open: ExternalLinkIcon,
  transform: ReplaceAllIcon,
  link: LinkIcon,
  split: TableRowsSplitIcon,
};

export function ActionForm({ id, config }: { id: string; config: ActionFormConfig }) {
  const [input, setInput] = useState('');
  const [option, setOption] = useState(config.options?.defaultValue);
  const Icon = icons[config.icon];
  const lineCount = parseLines(input).length;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const result = config.action(input, { option, settings: getSettings() });
      if (result.type === 'open') {
        openInNewTabs(result.links);
        toast.success(`Відкрито вкладок: ${result.links.length}`);
      } else {
        await copyToClipboard(result.text);
        toast.success(`Скопійовано рядків: ${result.count}`);
      }
      setInput('');
    } catch (error) {
      toast.error(error instanceof ActionError ? error.message : 'Щось пішло не так');
      if (!(error instanceof ActionError)) console.error(error);
    }
  };

  return (
    <FormCard
      icon={Icon}
      title={config.title}
      onSubmit={handleSubmit}
      footer={
        <>
          {config.options ? (
            <RadioGroup
              value={option}
              onValueChange={(v) => setOption(String(v))}
              className="well flex w-auto flex-wrap gap-0.5 rounded-xl p-1"
            >
              {config.options.values.map(({ value, label }) => (
                <Label
                  key={value}
                  className="cursor-pointer rounded-lg px-3 py-1.5 font-normal text-muted-foreground transition-all hover:text-foreground has-data-checked:bg-card has-data-checked:font-medium has-data-checked:text-foreground has-data-checked:shadow-[inset_0_1px_0_0_var(--highlight),0_0_0_1px_var(--border),0_2px_8px_-2px_hsl(var(--shadow-color)/0.4)]"
                >
                  <RadioGroupItem value={value} id={`${id}-${value}`} className="sr-only" />
                  {label}
                </Label>
              ))}
            </RadioGroup>
          ) : (
            <span className="text-xs text-muted-foreground tabular-nums">
              {lineCount > 0 && `Рядків: ${lineCount}`}
            </span>
          )}
          <Button
            type="submit"
            size="lg"
            className="ml-auto px-4"
            variant={config.tone === 'primary' ? 'default' : 'secondary'}
            disabled={lineCount === 0}
          >
            {config.buttonTitle}
            <Icon data-icon="inline-end" />
          </Button>
        </>
      }
    >
      <Textarea
        aria-label={config.title}
        className="well h-32 resize-none rounded-xl border-transparent font-mono text-xs leading-relaxed focus-visible:border-primary/50 focus-visible:ring-primary/20"
        placeholder={config.placeholder}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      {config.options && lineCount > 0 && (
        <p className="mt-2 text-xs text-muted-foreground tabular-nums">Рядків: {lineCount}</p>
      )}
    </FormCard>
  );
}
