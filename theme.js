// Light and dark, switched by the lamp on the desk.
//
// The theme lives on <html> as a class, so CSS handles the page and the canvas
// asks palette() for the four colours it paints itself with. The snake needs
// nothing: it is drawn on a difference-blend layer, so it inverts against
// whatever is behind it (black on white, light on dark) without being told.

import { COLORS } from './constants.js';

const STORAGE_KEY = 'marlon-lamp';

let dark = false;

/** The colours the canvas should paint with right now. */
export function palette() {
  return dark ? COLORS.dark : COLORS.light;
}

export function isDark() {
  return dark;
}

function apply() {
  document.documentElement.classList.toggle('dark', dark);
  try {
    // sessionStorage, not localStorage: the choice follows the visitor from the
    // English page to the German one and back, and is gone by their next visit.
    sessionStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
  } catch {
    // Private browsing, or storage turned off. The theme still works, it just
    // will not be remembered.
  }
}

/**
 * Always open light, whatever the visitor's system is set to.
 *
 * The lamp is a lamp on a desk, not a theme setting: the page is designed white
 * and that is what every visit starts on, so the first thing anyone sees is the
 * page as it is meant to look. Only reaching over and switching the lamp on
 * turns the lights off, and only for as long as that tab is open.
 */
export function initTheme() {
  let stored = null;
  try {
    stored = sessionStorage.getItem(STORAGE_KEY);
  } catch {
    // See above.
  }

  dark = stored === 'dark';
  apply();
}

export function toggleTheme() {
  dark = !dark;
  apply();
  return dark;
}
