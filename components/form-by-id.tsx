'use client';

import { ActionForm } from '@/components/action-form';
import { SettingsForm } from '@/components/settings-form';
import { forms, type FormId } from '@/lib/forms/registry';

// Client-side lookup: form configs hold functions, which can't be passed from server components.
export function FormById({ id }: { id: FormId }) {
  const config = forms[id];
  return config.kind === 'settings' ? <SettingsForm id={id} config={config} /> : <ActionForm id={id} config={config} />;
}
