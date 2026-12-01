'use strict';

const themeOptions = {
  light: { label: 'Terang', icon: 'sun', action: 'beralih ke tema terang' },
  dark: { label: 'Gelap', icon: 'moon', action: 'beralih ke tema gelap' },
  system: { label: 'Mengikuti sistem', icon: 'monitor', action: 'mengikuti tema sistem' },
};
const themeCycle = Object.keys(themeOptions);
const storageKey = 'pickframeDeskSettings';
const defaults = { adminName: 'Tim PickFrame', theme: 'light', signature: false };
const systemTheme = window.matchMedia?.('(prefers-color-scheme: dark)');

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}') || {};
    return {
      adminName: typeof saved.adminName === 'string' ? saved.adminName : defaults.adminName,
      theme: themeCycle.includes(saved.theme) ? saved.theme : defaults.theme,
      signature: saved.signature === true,
    };
  } catch {
    return { ...defaults };
  }
}

let preferences = loadSettings();

function applyResolvedTheme() {
  const dark = preferences.theme === 'system' ? systemTheme?.matches : preferences.theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}

applyResolvedTheme();
