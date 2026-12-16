'use client';

import { toast } from '@heroui/react';

export type ToastTone = 'default' | 'error' | 'success';

/** Shows a HeroUI toast; callable outside React components. */
export function notify(message: string, tone: ToastTone = 'default') {
  if (tone === 'success') toast.success(message);
  else if (tone === 'error') toast.danger(message);
  else toast(message);
}
