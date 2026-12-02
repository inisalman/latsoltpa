import { NUMERIK_DIAGRAMS } from './diagrams-numerik.js';
import { PENALARAN_DIAGRAMS } from './diagrams-penalaran.js';
import { PAKET2_DIAGRAMS } from './diagrams-paket2.js';
import { PAKET3_DIAGRAMS } from './diagrams-paket3.js';

const ALL_DIAGRAMS = {
  ...NUMERIK_DIAGRAMS,
  ...PENALARAN_DIAGRAMS,
  ...PAKET2_DIAGRAMS,
  ...PAKET3_DIAGRAMS,
};

export function hasDiagram(id) {
  return Boolean(id && ALL_DIAGRAMS[id]);
}

export function renderDiagram(id) {
  const fn = ALL_DIAGRAMS[id];
  if (!fn) return '';
  return fn();
}

// Purposeful functional UI glyphs (R-04: custom geometric strokes strictly for UI controls)
const UI_ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"/>',
  moon: '<path d="M20.2 14.3A8.5 8.5 0 1 1 9.7 3.8a6.8 6.8 0 0 0 10.5 10.5Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  flag: '<path d="M5 21V4h12l-2.5 4.5L17 13H5"/>',
  check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
  cross: '<path d="M6 6l12 12M18 6 6 18"/>',
  minus: '<path d="M5 12h14"/>',
  chevLeft: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  chevRight: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M4 5.5V19"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 10.5V16M12 7.5h.01"/>',
  download: '<path d="M12 4v11m0 0-4-4m4 4 4-4M4 19h16"/>',
  printer: '<path d="M7 9V4h10v5M6 17H4v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6h-2"/><rect x="7" y="14" width="10" height="6"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"/>',
  sliders: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="currentColor"/><circle cx="15" cy="17" r="2.2" fill="currentColor"/>',
  play: '<polygon points="7,5 19,12 7,19" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6" y="5" width="4" height="14" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" fill="currentColor" stroke="none"/>',
  back: '<path d="M19 12H5m0 0 6-6m-6 6 6 6"/>',
  repeat: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5"/>',
};

export function icon(name, size = 18) {
  const path = UI_ICONS[name];
  if (!path) return '';
  return `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${path}</svg>`;
}
