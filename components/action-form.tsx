'use client';

import { useState, type FormEvent } from 'react';
import { ExternalLinkIcon, LinkIcon, ReplaceAllIcon, TableRowsSplitIcon } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { copyToClipboard, openInNewTabs } from '@/lib/browser';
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
    <Card>
      <form onSubmit={handleSubmit} className="contents">
        <CardHeader>
          <CardTitle>{config.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            aria-label={config.title}
            className="h-28 resize-none font-mono text-xs"
            placeholder={config.placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </CardContent>
        <CardFooter className="flex-wrap justify-between gap-3">
          {config.options ? (
            <RadioGroup value={option} onValueChange={(v) => setOption(String(v))} className="flex w-auto flex-wrap gap-4">
              {config.options.values.map(({ value, label }) => (
                <Label key={value} className="gap-2 font-normal">
                  <RadioGroupItem value={value} id={`${id}-${value}`} />
                  {label}
                </Label>
              ))}
            </RadioGroup>
          ) : (
            <span />
          )}
          <Button type="submit" variant={config.tone === 'primary' ? 'default' : 'secondary'} disabled={!input.trim()}>
            {config.buttonTitle}
            <Icon data-icon="inline-end" />
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
