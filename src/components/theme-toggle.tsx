'use client';

import { useEffect, useRef, useState } from 'react';
import { THEME_STORAGE_KEY, type Theme } from '@/lib/theme';

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const preference = useRef<Theme | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      preference.current = saved === 'dark' || saved === 'light' ? saved : null;
    } catch { /* The switch still works when browser storage is unavailable. */ }

    const apply = (theme: Theme) => {
      document.documentElement.dataset.theme = theme;
      setIsDark(theme === 'dark');
    };
    const followSystem = () => {
      if (!preference.current) apply(media.matches ? 'dark' : 'light');
    };
    const syncPreference = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      preference.current = event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : null;
      apply(preference.current ?? (media.matches ? 'dark' : 'light'));
    };

    apply(preference.current ?? (media.matches ? 'dark' : 'light'));
    media.addEventListener('change', followSystem);
    window.addEventListener('storage', syncPreference);
    return () => {
      media.removeEventListener('change', followSystem);
      window.removeEventListener('storage', syncPreference);
    };
  }, []);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    preference.current = next;
    document.documentElement.dataset.theme = next;
    setIsDark(next === 'dark');
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch { /* Keep the in-memory preference. */ }
  }

  return <button type="button" className="theme-toggle" role="switch" aria-label="Dark mode" aria-checked={isDark} title={isDark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme}>
    <svg className="theme-icon-moon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"/></svg>
    <svg className="theme-icon-sun" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>
  </button>;
}
