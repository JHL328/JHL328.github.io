(() => {
  'use strict';
  const choices = ['tidal', 'coastal', 'forest', 'earth'];
  const root = document.documentElement;
  const storageKey = 'haolong-homepage-theme-v3';
  const defaultTheme = choices.includes(root.dataset.defaultTheme) ? root.dataset.defaultTheme : 'tidal';
  // Public pages use only the compiled config palette. URL/storage comparison
  // is available in local previews and standalone comparison files.
  const previewEnabled = root.dataset.themePreview === 'true' || choices.includes(root.dataset.standaloneTheme);
  const readSavedTheme = () => { try { return localStorage.getItem(storageKey); } catch (_) { return null; } };
  const saveTheme = theme => { try { localStorage.setItem(storageKey, theme); } catch (_) { /* file previews or privacy settings may block storage */ } };

  const applyTheme = (theme, remember = true) => {
    root.dataset.theme = choices.includes(theme) ? theme : defaultTheme;
    if (remember) saveTheme(root.dataset.theme);
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === root.dataset.theme));
    });
    const cleanLink = document.querySelector('[data-clean-view]');
    if (cleanLink) {
      const url = new URL(window.location.href);
      url.searchParams.set('theme', root.dataset.theme);
      url.searchParams.set('preview', 'off');
      cleanLink.href = url.href;
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = '#ffffff';
  };
  const applyLocation = () => {
    if (!previewEnabled) {
      root.dataset.preview = 'off';
      applyTheme(defaultTheme, false);
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('theme');
    const saved = readSavedTheme();
    const standalone = root.dataset.standaloneTheme;
    const theme = choices.includes(requested) ? requested : choices.includes(standalone) ? standalone : choices.includes(saved) ? saved : defaultTheme;
    root.dataset.preview = params.get('preview') === 'off' ? 'off' : 'on';
    applyTheme(theme);
  };
  // Apply before the first paint; explicit URLs always take precedence.
  applyLocation();
  document.addEventListener('DOMContentLoaded', () => {
    applyLocation();
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.addEventListener('click', () => {
        const theme = button.dataset.themeChoice;
        if (!choices.includes(theme)) return;
        const url = new URL(window.location.href);
        url.searchParams.set('theme', theme);
        if (url.href !== window.location.href) history.pushState({ theme }, '', url);
        applyTheme(theme);
      });
    });
  });
  window.addEventListener('popstate', applyLocation);
})();
