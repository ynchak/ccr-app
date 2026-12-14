'use client';

import { useState, type FormEvent } from 'react';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import {
  ArrowDataTransferHorizontalIcon,
  Link01Icon,
  LayoutTwoColumnIcon,
  LinkSquare02Icon,
} from '@hugeicons/core-free-icons';
import { FormCard } from '@/components/form-card';
import { Button } from '@/components/ui/button';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Textarea } from '@/components/ui/textarea';
import { copyToClipboard, openInNewTabs } from '@/lib/browser';
import { parseLines } from '@/lib/forms/lines';
import { ActionError, type ActionFormConfig, type ActionIcon } from '@/lib/forms/types';
import { notify } from '@/lib/store/toast-store';
import { getSettings } from '@/store/settings';

const icons: Record<ActionIcon, IconSvgElement> = {
  open: LinkSquare02Icon,
  transform: ArrowDataTransferHorizontalIcon,
  link: Link01Icon,
  split: LayoutTwoColumnIcon,
};

export function ActionForm({ config }: { id: string; config: ActionFormConfig }) {
  const [input, setInput] = useState('');
  const [option, setOption] = useState(config.options?.defaultValue ?? '');
  const icon = icons[config.icon];
  const lineCount = parseLines(input).length;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const result = config.action(input, { option, settings: getSettings() });
      if (result.type === 'open') {
        openInNewTabs(result.links);
        notify(`Відкрито вкладок: ${result.links.length}`, 'success');
      } else {
        await copyToClipboard(result.text);
        notify(`Скопійовано рядків: ${result.count}`, 'success');
      }
      setInput('');
    } catch (error) {
      notify(error instanceof ActionError ? error.message : 'Щось пішло не так', 'error');
      if (!(error instanceof ActionError)) console.error(error);
    }
  };

  return (
    <FormCard
      icon={icon}
      title={config.title}
      onSubmit={handleSubmit}
      footer={
        <>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {config.options && (
              <SegmentedControl
                label="Режим"
                size="sm"
                value={option}
                onChange={setOption}
                options={config.options.values}
              />
            )}
            {lineCount > 0 && <span className="text-xs text-muted-foreground tabular-nums">Рядків: {lineCount}</span>}
          </div>
          <Button
            type="submit"
            size="sm"
            className="ml-auto"
            variant={config.tone === 'primary' ? 'default' : 'outline'}
            disabled={lineCount === 0}
          >
            <HugeiconsIcon icon={icon} data-icon="inline-start" />
            {config.buttonTitle}
          </Button>
        </>
      }
    >
      <Textarea
        aria-label={config.title}
        className="h-24 resize-none font-mono text-[0.8125rem] leading-5 [field-sizing:fixed] placeholder:font-sans placeholder:text-sm"
        placeholder={config.placeholder}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </FormCard>
  );
}
