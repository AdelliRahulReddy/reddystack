'use client';

import { createContext, useContext } from 'react';

import type { AppSettings } from '@/types/database';
import { DEFAULT_SETTINGS } from './settingsDefaults';

/**
 * Site settings (WhatsApp number, email...) read once on the server in the
 * site layout and handed down, so phone and WhatsApp links are in the HTML
 * itself and work without JavaScript.
 */
const SettingsContext = createContext<AppSettings>(DEFAULT_SETTINGS);

export function SettingsProvider({ settings, children }: { settings: AppSettings; children: React.ReactNode }) {
  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export function useSettings(): AppSettings {
  return useContext(SettingsContext);
}
