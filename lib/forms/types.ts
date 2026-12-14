import type { AppSettings } from '@/store/settings';

/** What an action asks the UI to do with its result. */
export type ActionResult =
  | { type: 'open'; links: string[] }
  | { type: 'copy'; text: string; count: number };

export type ActionContext = {
  /** Selected radio option, if the form has options. */
  option?: string;
  settings: AppSettings;
};

/** Pure function: input text + context in, result out. Throws ActionError on bad input. */
export type Action = (input: string, ctx: ActionContext) => ActionResult;

export class ActionError extends Error {}

export type ActionIcon = 'open' | 'transform' | 'link' | 'split';

export type ActionFormConfig = {
  kind: 'action';
  title: string;
  placeholder: string;
  buttonTitle: string;
  icon: ActionIcon;
  tone: 'primary' | 'secondary';
  options?: {
    defaultValue: string;
    values: { value: string; label: string }[];
  };
  action: Action;
};

export type SettingsFieldValues = Record<string, string>;

export type SettingsField =
  | {
      kind: 'select';
      name: string;
      label: string;
      options: { value: string; label: string }[];
      disabled?: boolean;
    }
  | {
      kind: 'text';
      name: string;
      label: string;
      placeholder: (values: SettingsFieldValues) => string;
      visible?: (values: SettingsFieldValues) => boolean;
    };

export type SettingsFormConfig = {
  kind: 'settings';
  title: string;
  fields: SettingsField[];
  resettable?: boolean;
  read: (settings: AppSettings) => SettingsFieldValues;
  write: (values: SettingsFieldValues) => Partial<AppSettings>;
};

export type FormConfig = ActionFormConfig | SettingsFormConfig;
