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
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {config.options && (
              <RadioGroup
                value={option}
                onValueChange={(v) => setOption(String(v))}
                className="flex w-auto flex-wrap gap-x-4 gap-y-2"
              >
                {config.options.values.map(({ value, label }) => (
                  <Label key={value} className="cursor-pointer gap-2 font-normal">
                    <RadioGroupItem value={value} id={`${id}-${value}`} />
                    {label}
                  </Label>
                ))}
              </RadioGroup>
            )}
            {lineCount > 0 && (
              <span className="text-xs text-muted-foreground tabular-nums">Рядків: {lineCount}</span>
            )}
          </div>
          <Button
            type="submit"
            className="ml-auto px-3"
            variant={config.tone === 'primary' ? 'default' : 'secondary'}
            disabled={lineCount === 0}
          >
            <Icon data-icon="inline-start" />
            {config.buttonTitle}
          </Button>
        </>
      }
    >
      <Textarea
        aria-label={config.title}
        className="fluent-field h-28 resize-none font-mono text-[13px] leading-5 placeholder:font-sans placeholder:text-sm dark:bg-card"
        placeholder={config.placeholder}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </FormCard>
  );
}
