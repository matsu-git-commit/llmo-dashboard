'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { AppSettings, DataSource } from '@/types';
import { DEFAULT_SETTINGS } from '@/lib/constants';

const STORAGE_KEY = 'llmo-dashboard-settings';

interface SettingsContextType {
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;
  resetSettings: () => void;
  isConfigured: boolean;
}

const SettingsContext = createContext<SettingsContextType | null>(null);

function loadSettings(): AppSettings {
  if (typeof window === 'undefined') {
    return DEFAULT_SETTINGS;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        // Ensure arrays are valid
        competitors: Array.isArray(parsed.competitors) ? parsed.competitors : [],
        dataSources: Array.isArray(parsed.dataSources) ? parsed.dataSources : DEFAULT_SETTINGS.dataSources,
      };
    }
  } catch (error) {
    console.error('Failed to load settings from localStorage:', error);
  }

  return DEFAULT_SETTINGS;
}

function saveSettings(settings: AppSettings): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings to localStorage:', error);
  }
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load settings on mount
  useEffect(() => {
    setSettings(loadSettings());
    setIsHydrated(true);
  }, []);

  // Save settings when they change
  useEffect(() => {
    if (isHydrated) {
      saveSettings(settings);
    }
  }, [settings, isHydrated]);

  const updateSettings = useCallback((updates: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const isConfigured = Boolean(settings.brand);

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings, isConfigured }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextType {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}

// Re-export for convenience
export { SettingsContext };
export type { SettingsContextType };
