'use client';

import { useState, type FormEvent } from 'react';
import { Button, Card, Input, Label, Skeleton, TextField } from '@heroui/react';
import { HugeiconsIcon } from '@hugeicons/react';
import { FloppyDiskIcon, SlidersHorizontalIcon, Undo02Icon } from '@hugeicons/core-free-icons';
import { FormCard } from '@/components/form-card';
import { OptionGroup } from '@/components/option-group';
import type { SettingsFieldValues, SettingsFormConfig } from '@/lib/forms/types';
import { notify } from '@/lib/store/toast-store';
import { getSettings, useSettings } from '@/store/settings';

export function SettingsForm({ id, config }: { id: string; config: SettingsFormConfig }) {
  const hydrated = useSettings((s) => s.hydrated);
  if (!hydrated) {
    return (
      <Card className="gap-3 shadow-form">
        <Skeleton className="h-6 w-1/3 rounded-lg" />
        <Skeleton className="h-9 rounded-lg" />
        <Skeleton className="h-9 rounded-lg" />
      </Card>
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
            <Button type="button" size="sm" variant="ghost" onPress={handleReset}>
              <HugeiconsIcon icon={Undo02Icon} />
              Очистити значення
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit" size="sm">
            <HugeiconsIcon icon={FloppyDiskIcon} />
            Зберегти
          </Button>
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {config.fields.map((field) => {
          if (field.kind === 'select') {
            return (
              <div key={field.name} className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-sm font-medium">{field.label}</span>
                <OptionGroup
                  label={field.label}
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
            <TextField
              key={field.name}
              id={`${id}-${field.name}`}
              variant="secondary"
              fullWidth
              value={values[field.name]}
              onChange={(v) => set(field.name, v)}
            >
              <Label>{field.label}</Label>
              <Input placeholder={field.placeholder(values)} />
            </TextField>
          );
        })}
      </div>
    </FormCard>
  );
}
