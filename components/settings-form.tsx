'use client';

import { useState, type FormEvent } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { FloppyDiskIcon, SlidersHorizontalIcon, Undo02Icon } from '@hugeicons/core-free-icons';
import { FormCard } from '@/components/form-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Skeleton } from '@/components/ui/skeleton';
import type { SettingsFieldValues, SettingsFormConfig } from '@/lib/forms/types';
import { notify } from '@/lib/store/toast-store';
import { getSettings, useSettings } from '@/store/settings';

export function SettingsForm({ id, config }: { id: string; config: SettingsFormConfig }) {
  const hydrated = useSettings((s) => s.hydrated);
  if (!hydrated) {
    return (
      <div className="space-y-3 rounded-2xl bg-card p-4 shadow-e2 ring-1 ring-hairline">
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-9" />
        <Skeleton className="h-9" />
      </div>
    );
  }
  // Mounted only after the store is loaded from localStorage, so the draft starts from saved values.
  return <SettingsFormBody id={id} config={config} />;
}

function SettingsFormBody({ id, config }: { id: string; config: SettingsFormConfig }) {
  const update = useSettings((s) => s.update);
  const [values, setValues] = useState<SettingsFieldValues>(() => config.read(getSettings()));
  const set = (name: string, value: string) => setValues((v) => ({ ...v, [name]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    update(config.write(values));
    notify('Збережено', 'success');
  };

  const handleReset = () => {
    setValues((v) => {
      const cleared = { ...v };
      for (const field of config.fields) if (field.kind === 'text') cleared[field.name] = '';
      return cleared;
    });
  };

  return (
    <FormCard
      icon={SlidersHorizontalIcon}
      title={config.title}
      onSubmit={handleSubmit}
      footer={
        <>
          {config.resettable ? (
            <Button type="button" size="sm" variant="ghost" onClick={handleReset}>
              <HugeiconsIcon icon={Undo02Icon} data-icon="inline-start" />
              Очистити значення
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit" size="sm">
            <HugeiconsIcon icon={FloppyDiskIcon} data-icon="inline-start" />
            Зберегти
          </Button>
        </>
      }
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        {config.fields.map((field) => {
          const fieldId = `${id}-${field.name}`;
          if (field.kind === 'select') {
            return (
              <div key={field.name} className="grid gap-1.5 sm:col-span-2">
                <span className="text-xs font-medium text-muted-foreground">{field.label}</span>
                <SegmentedControl
                  label={field.label}
                  size="sm"
                  className="w-fit"
                  value={values[field.name]}
                  onChange={(v) => set(field.name, v)}
                  options={field.options}
                />
              </div>
            );
          }
          if (field.visible && !field.visible(values)) return null;
          return (
            <div key={field.name} className="grid gap-1.5">
              <Label htmlFor={fieldId} className="text-xs text-muted-foreground">
                {field.label}
              </Label>
              <Input
                id={fieldId}
                className="h-8"
                value={values[field.name]}
                placeholder={field.placeholder(values)}
                onChange={(e) => set(field.name, e.target.value)}
              />
            </div>
          );
        })}
      </div>
    </FormCard>
  );
}
