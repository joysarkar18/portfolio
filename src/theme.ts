// Colour themes ("moods"). The colours themselves live in src/index.css as
// html[data-theme='…'] blocks; this list feeds the picker. index.html applies
// the saved theme before first paint, so there is no flash.

export type Theme = {
  id: string;
  name: string;
  mood: string;
  /** Page background, also used for the browser's theme-color. */
  base: string;
  /** Accent pair, for the picker's swatch. */
  swatch: [string, string];
};

export const themes: Theme[] = [
  // The first entry is the default.
  { id: 'forest', name: 'Forest', mood: 'Fresh and grounded', base: '#06100c', swatch: ['#34d399', '#a3e635'] },
  { id: 'midnight', name: 'Midnight', mood: 'Calm and focused', base: '#080c14', swatch: ['#38bdf8', '#a78bfa'] },
  { id: 'sunset', name: 'Sunset', mood: 'Warm and cosy', base: '#140b0e', swatch: ['#fb923c', '#f472b6'] },
  { id: 'neon', name: 'Neon', mood: 'Bold and playful', base: '#0a0613', swatch: ['#e879f9', '#22d3ee'] },
  { id: 'daylight', name: 'Daylight', mood: 'Bright and clear', base: '#f4f6fb', swatch: ['#0284c7', '#7c3aed'] },
];

const KEY = 'theme';

export function currentTheme() {
  const id = document.documentElement.dataset.theme;
  return themes.some((t) => t.id === id) ? id! : themes[0].id;
}

function apply(id: string) {
  const t = themes.find((x) => x.id === id) ?? themes[0];
  document.documentElement.dataset.theme = t.id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.base);
  try {
    localStorage.setItem(KEY, t.id);
  } catch {
    // Private mode: the theme just won't be remembered.
  }
}

/** Switch theme; with `from` (a viewport point) the new colours spread out from there. */
export function setTheme(id: string, from?: { x: number; y: number }) {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!from || reduce || !('startViewTransition' in document)) {
    apply(id);
    return;
  }
  root.style.setProperty('--reveal-x', `${from.x}px`);
  root.style.setProperty('--reveal-y', `${from.y}px`);
  document.startViewTransition(() => apply(id));
}
