'use client';

import { useState, type FormEvent } from 'react';
import { SaveIcon, SlidersHorizontalIcon, UndoIcon } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { FormCard } from '@/components/form-card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import type { SettingsFieldValues, SettingsFormConfig } from '@/lib/forms/types';
import { getSettings, useSettings } from '@/store/settings';

export function SettingsForm({ id, config }: { id: string; config: SettingsFormConfig }) {
  const hydrated = useSettings((s) => s.hydrated);
  if (!hydrated) {
    return (
      <div className="surface space-y-4 rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-lg" />
          <Skeleton className="h-5 w-1/3" />
        </div>
        <Skeleton className="h-9 rounded-xl" />
        <Skeleton className="h-9 rounded-xl" />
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
    toast.success('Збережено');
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
            <Button type="button" variant="ghost" size="lg" onClick={handleReset}>
              Очистити значення
              <UndoIcon data-icon="inline-end" />
            </Button>
          ) : (
            <span />
          )}
          <Button type="submit" size="lg" className="px-4">
            Зберегти
            <SaveIcon data-icon="inline-end" />
          </Button>
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {config.fields.map((field) => {
          const fieldId = `${id}-${field.name}`;
          if (field.kind === 'select') {
            const items = Object.fromEntries(field.options.map((o) => [o.value, o.label]));
            return (
              <div key={field.name} className="grid gap-1.5 sm:col-span-2">
                <Label htmlFor={fieldId}>{field.label}</Label>
                <Select
                  items={items}
                  value={values[field.name]}
                  onValueChange={(v) => v && set(field.name, String(v))}
                  disabled={field.disabled}
                >
                  <SelectTrigger id={fieldId} className="well h-9! w-full rounded-xl border-transparent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {field.options.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            );
          }
          if (field.visible && !field.visible(values)) return null;
          return (
            <div key={field.name} className="grid gap-1.5">
              <Label htmlFor={fieldId}>{field.label}</Label>
              <Input
                className="well h-9 rounded-xl border-transparent focus-visible:border-primary/50 focus-visible:ring-primary/20"
                id={fieldId}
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
