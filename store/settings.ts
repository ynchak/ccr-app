import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

export type SourceSettingsBy = 'param' | 'category' | 'vendor';

export type AppSettings = {
  source: { by: SourceSettingsBy; value: string; paramValue: string };
  categoryId: string;
};

type SettingsState = AppSettings & {
  hydrated: boolean;
  update: (patch: Partial<AppSettings>) => void;
};

export const STORAGE_KEY = 'ccr-app-settings';
// Keys used by the old JS app; read once so saved settings survive the upgrade.
const LEGACY_SOURCE_KEY = 'ccr-app';
const LEGACY_CATEGORY_KEY = 'ccr-app_checking';

export const defaultSettings: AppSettings = {
  source: { by: 'param', value: '', paramValue: '' },
  categoryId: '',
};

export const readLegacySettings = (storage: Pick<Storage, 'getItem'>): AppSettings | null => {
  const rawSource = storage.getItem(LEGACY_SOURCE_KEY);
  const categoryId = storage.getItem(LEGACY_CATEGORY_KEY);
  if (rawSource === null && categoryId === null) return null;
  let source = defaultSettings.source;
  try {
    const old = rawSource ? JSON.parse(rawSource) : null;
    if (old) {
      source = {
        by: old.settingsBy ?? 'param',
        value: old.value ?? '',
        paramValue: old.paramValue ?? '',
      };
    }
  } catch {
    // corrupt legacy value: keep defaults
  }
  return { source, categoryId: categoryId ?? '' };
};

const storageWithLegacy: StateStorage = {
  getItem: (name) => {
    const current = localStorage.getItem(name);
    if (current !== null) return current;
    const legacy = readLegacySettings(localStorage);
    return legacy ? JSON.stringify({ state: legacy, version: 0 }) : null;
  },
  setItem: (name, value) => localStorage.setItem(name, value),
  removeItem: (name) => localStorage.removeItem(name),
};

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings,
      hydrated: false,
      update: (patch) => set(patch),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => storageWithLegacy),
      partialize: ({ source, categoryId }) => ({ source, categoryId }),
      // Rehydrated from Providers after mount, so server and first client render match.
      skipHydration: true,
      onRehydrateStorage: () => () => useSettings.setState({ hydrated: true }),
    }
  )
);

export const getSettings = (): AppSettings => {
  const { source, categoryId } = useSettings.getState();
  return { source, categoryId };
};
