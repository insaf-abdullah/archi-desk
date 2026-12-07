/* Archi Desk — themes: one layout, seven skins.
   The theme id is the only thing that changes; every colour, radius and
   shadow lives in CSS custom properties keyed off [data-theme]. */

export const THEMES = [
  { id: 'liwan',  ar: 'ليوان',  en: 'Liwan',  sw: ['#14213D', '#C9A227', '#F7F3EC'], meta: '#F7F3EC' },
  { id: 'marsad', ar: 'مرصد',   en: 'Marsad', sw: ['#0D0F14', '#4FE3C1', '#FF7A6B'], meta: '#0D0F14' },
  { id: 'daftar', ar: 'دفتر',   en: 'Daftar', sw: ['#E2725B', '#FFEBD8', '#6D597A'], meta: '#FFF6EC' },
  { id: 'spring', ar: 'الربيع', en: 'Spring', sw: ['#D46A8E', '#6E9C6B', '#FBF3F5'], meta: '#FBF3F5' },
  { id: 'summer', ar: 'الصيف',  en: 'Summer', sw: ['#1F6B4F', '#E08A1E', '#FFF8E9'], meta: '#FFF8E9' },
  { id: 'autumn', ar: 'الخريف', en: 'Autumn', sw: ['#7C3A1C', '#C05621', '#FBF0E4'], meta: '#FBF0E4' },
  { id: 'winter', ar: 'الشتاء', en: 'Winter', sw: ['#24405A', '#3E7CB1', '#F1F5F9'], meta: '#F1F5F9' }
];

export const DEFAULT_THEME = 'liwan';

/* settings written by earlier builds stored 'light' / 'dark' */
const ALIAS = { light: 'liwan', dark: 'marsad' };

export function normalize(id) {
  const v = String(id || '');
  if (ALIAS[v]) return ALIAS[v];
  return THEMES.some((t) => t.id === v) ? v : DEFAULT_THEME;
}

export function metaColor(id) {
  const t = THEMES.find((x) => x.id === normalize(id));
  return t ? t.meta : '#F7F3EC';
}

export function label(t, lang) { return lang === 'ar' ? t.ar : t.en; }

export function swatches(t) {
  return '<span class="sw">' + t.sw.map((c) => '<i style="background:' + c + '"></i>').join('') + '</span>';
}

/* rows for the theme sheet (and reused by Settings if needed) */
export function rowsHtml(lang, current) {
  const cur = normalize(current);
  return '<div class="theme-list">' + THEMES.map((t) =>
    '<button class="theme-row' + (t.id === cur ? ' on' : '') + '" type="button" data-set-theme="' + t.id + '" aria-pressed="' + (t.id === cur ? 'true' : 'false') + '">' +
      swatches(t) +
      '<span class="theme-name">' + label(t, lang) + '</span>' +
      '<span class="theme-tick" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24"><path d="M5 12.5 10 17.5 19 7"/></svg>' +
      '</span>' +
    '</button>').join('') + '</div>';
}

export function chipsHtml(lang, current) {
  const cur = normalize(current);
  return THEMES.map((t) =>
    '<button class="chip' + (t.id === cur ? ' on' : '') + '" type="button" data-set-theme="' + t.id + '">' +
      label(t, lang) + '</button>').join('');
}
