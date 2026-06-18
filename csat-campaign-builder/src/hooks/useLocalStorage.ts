import { useCallback, useEffect, useState } from 'react';
import type { CampaignContent, CampaignStyle } from '../types';
import { defaultContent, defaultStyle, STORAGE_KEY } from '../data/defaults';

interface PersistedState {
  content: CampaignContent;
  style: CampaignStyle;
}

function loadFromStorage(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedState;
    return parsed;
  } catch {
    return null;
  }
}

export function useLocalStoragePersistence(
  content: CampaignContent,
  style: CampaignStyle,
) {
  useEffect(() => {
    const payload: PersistedState = { content, style };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [content, style]);
}

export function useInitialCampaignData() {
  const [initialData] = useState<PersistedState>(() => {
    const stored = loadFromStorage();
    return stored ?? { content: defaultContent, style: defaultStyle };
  });

  return initialData;
}

export function clearStoredCampaign() {
  localStorage.removeItem(STORAGE_KEY);
}

export function useToast() {
  const [message, setMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setMessage(msg);
    const timer = setTimeout(() => setMessage(null), 3000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = useCallback(() => setMessage(null), []);

  return { message, showToast, dismiss };
}
