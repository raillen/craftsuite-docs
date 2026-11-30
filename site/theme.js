/* Optional enhancement: the canonical HTML is readable without JavaScript. */
(() => {
  'use strict';
  const key = 'craftsuite-docs-theme';
  const root = document.documentElement;
  let theme = 'light';
  try {
    if (localStorage.getItem(key) === 'dark') theme = 'dark';
  } catch { /* Storage may be denied; keep the explicit light default. */ }

  function apply(next, button) {
    theme = next === 'dark' ? 'dark' : 'light';
    root.dataset.theme = theme;
    if (button) button.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  apply(theme);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    apply(theme, button);
    button.hidden = false;
    button.addEventListener('click', () => {
      apply(theme === 'dark' ? 'light' : 'dark', button);
      try { localStorage.setItem(key, theme); } catch { /* Session-only fallback. */ }
    });
  }, { once: true });
})();
