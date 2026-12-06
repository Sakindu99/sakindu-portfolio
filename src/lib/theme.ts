export const THEME_STORAGE_KEY = 'sakindu-portfolio-theme';
export type Theme = 'light' | 'dark';

// Runs before the first paint so a saved dark preference never flashes light.
// This is fixed application code, not user-supplied HTML.
export const themeInitializationScript = `(() => {
  let preference = null;
  try { preference = localStorage.getItem('${THEME_STORAGE_KEY}'); } catch {}
  const theme = preference === 'light' || preference === 'dark'
    ? preference
    : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
})();`;
