/* Archi Desk — dates, formatting, DOM helpers, sheet and toast. */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
export function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
export const uid = (p = 'id') => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const pct = (a, b) => (b > 0 ? clamp(Math.round((a / b) * 100), 0, 100) : 0);

/* ---------- dates: all local, no UTC drift ---------- */
export const DAY = 86400000;
export function ymd(d = new Date()) {
  const x = d instanceof Date ? d : new Date(d);
  const m = String(x.getMonth() + 1).padStart(2, '0');
  const day = String(x.getDate()).padStart(2, '0');
  return x.getFullYear() + '-' + m + '-' + day;
}
export function parseYmd(s) {
  if (!s) return null;
  const [y, m, d] = String(s).split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}
export function today() { return ymd(new Date()); }
export function startOfDay(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
export function daysBetween(a, b) {
  const A = startOfDay(typeof a === 'string' ? parseYmd(a) : a);
  const B = startOfDay(typeof b === 'string' ? parseYmd(b) : b);
  return Math.round((B - A) / DAY);
}
export function addDays(dateStr, n) {
  const d = parseYmd(dateStr) || new Date();
  d.setDate(d.getDate() + n);
  return ymd(d);
}
export function startOfWeek(d = new Date(), firstDay = 1) {
  const x = startOfDay(d);
  const diff = (x.getDay() - firstDay + 7) % 7;
  x.setDate(x.getDate() - diff);
  return x;
}
export function monthMatrix(year, month, firstDay = 1) {
  const first = new Date(year, month, 1);
  const start = startOfWeek(first, firstDay);
  const cells = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    cells.push(d);
  }
  return cells;
}
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MON_S = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WD_S = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const AR_MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const AR_WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

export function fmtDate(s, opts = {}) {
  const d = typeof s === 'string' ? parseYmd(s) : s;
  if (!d || isNaN(d)) return '';
  const ar = opts.lang ? opts.lang === 'ar' : document.documentElement.lang === 'ar';
  const n = (v) => (ar ? arNum(v) : String(v));
  if (opts.long) return ar ? (AR_WD[d.getDay()] + '، ' + n(d.getDate()) + ' ' + AR_MON[d.getMonth()] + ' ' + n(d.getFullYear())) : (WD[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear());
  if (opts.dayMonthYear) return ar ? (n(d.getDate()) + ' ' + AR_MON[d.getMonth()] + ' ' + n(d.getFullYear()))
    : (MON_S[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear());
  if (opts.dayMonth) return ar ? (n(d.getDate()) + ' ' + AR_MON[d.getMonth()]) : (MON_S[d.getMonth()] + ' ' + d.getDate());
  if (opts.monthYear) return (ar ? AR_MON[d.getMonth()] : MON[d.getMonth()]) + ' ' + n(d.getFullYear());
  return ar ? (n(d.getDate()) + ' ' + AR_MON[d.getMonth()]) : (MON_S[d.getMonth()] + ' ' + d.getDate());
}
export function weekdayShort(d, lang) { return lang === 'ar' ? AR_WD[d.getDay()] : WD_S[d.getDay()]; }
export function monthName(m, lang, short) {
  return lang === 'ar' ? AR_MON[m] : (short ? MON_S[m] : MON[m]);
}
export function relativeDay(s, lang) {
  const n = daysBetween(today(), s);
  if (n === 0) return lang === 'ar' ? 'اليوم' : 'Today';
  if (n === 1) return lang === 'ar' ? 'غدًا' : 'Tomorrow';
  if (n === -1) return lang === 'ar' ? 'أمس' : 'Yesterday';
  if (n < 0) return (lang === 'ar' ? 'متأخر ' : 'Overdue ') + Math.abs(n) + (lang === 'ar' ? ' يوم' : 'd');
  if (n < 7) return (lang === 'ar' ? 'بعد ' : 'in ') + n + (lang === 'ar' ? ' أيام' : ' days');
  return fmtDate(s, { lang, dayMonth: true });
}
export function timeAgo(ts) {
  const s = Math.round((Date.now() - ts) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return Math.round(s / 60) + 'm ago';
  if (s < 86400) return Math.round(s / 3600) + 'h ago';
  return Math.round(s / 86400) + 'd ago';
}
export function clock(sec) {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h > 0 ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(x).padStart(2, '0');
}
/* counts read as "3 من 4" in Arabic and "3 of 4" in English, never as a slash */
export function arNum(v) {
  const s = String(v);
  if (document.documentElement.lang !== 'ar') return s;
  return s.replace(/[0-9]/g, d => '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+d]).replace('.', '\u066B');
}

/* One line that mixes Arabic words with numbers or dates. Each part is its own
   element with an explicit direction, and the separator is drawn in CSS, so no
   separator character can be read as a digit or drag two numbers together.
   Pass strings (direction is detected) or {v, dir} objects. */
export function seg(...parts) {
  const ar = document.documentElement.lang === 'ar';
  const items = [];
  for (const p of parts) {
    if (p == null || p === '') continue;
    const o = typeof p === 'object' ? p : { v: p };
    const v = String(o.v == null ? '' : o.v);
    if (!v) continue;
    const dir = o.dir || (/[\u0600-\u06FF]/.test(v) ? 'rtl' : 'ltr');
    items.push('<span class="sg" dir="' + dir + '">' + v + '</span>');
  }
  if (!items.length) return '';
  return '<span class="sgs" dir="' + (ar ? 'rtl' : 'ltr') + '">' +
    items.join('<i class="ssep" aria-hidden="true"></i>') + '</span>';
}

export function ratio(a, b) {
  const ar = document.documentElement.lang === 'ar';
  return '<bdi>' + arNum(a) + '</bdi>' + (ar ? ' \u0645\u0646 ' : ' of ') + '<bdi>' + arNum(b) + '</bdi>';
}

export function hours(min) {
  const h = Math.round((min / 60) * 10) / 10;
  const n = h % 1 === 0 ? h.toFixed(0) : h.toFixed(1);
  return arNum(n) + (document.documentElement.lang === 'ar' ? '\u00A0س' : 'h');
}

/* ---------- toast ---------- */
let toastTimer = null;
export function toast(msg, ms = 2200) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  tr(t);
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}

/* ---------- sheet ---------- */
let onSheetClose = null;
let translator = null;
export function setTranslator(fn) { translator = fn; }
function tr(el) { if (translator && el) { try { translator(el); } catch (e) {} } }
export function openSheet(html, opts = {}) {
  const s = $('#sheet');
  const p = $('#sheetPanel');
  p.innerHTML = html;
  tr(p);
  s.hidden = false;
  document.body.style.overflow = 'hidden';
  onSheetClose = opts.onClose || null;
  const first = p.querySelector('input:not([type=hidden]),select,textarea,button');
  if (first && opts.focus !== false) setTimeout(() => { try { first.focus({ preventScroll: true }); } catch (e) {} }, 60);
  return p;
}
export function closeSheet() {
  const s = $('#sheet');
  if (!s || s.hidden) return;
  s.hidden = true;
  $('#sheetPanel').innerHTML = '';
  document.body.style.overflow = '';
  const cb = onSheetClose; onSheetClose = null;
  if (cb) cb();
}
export function sheetHead(title, sub) {
  return '<div class="sheet-head"><h2>' + esc(title) + '</h2><button class="mini-btn" type="button" data-close aria-label="Close">' +
    '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
    (sub ? '<p class="muted tiny" style="margin:-6px 0 12px">' + esc(sub) + '</p>' : '');
}

export function confirmSheet(title, body, okLabel, onOk, danger) {
  openSheet(
    sheetHead(title) +
    '<p class="muted" style="margin:0 0 14px">' + esc(body) + '</p>' +
    '<div class="sheet-actions"><button class="btn ghost" type="button" data-close>Cancel</button>' +
    '<button class="btn ' + (danger ? 'danger' : 'primary') + '" type="button" id="cfOk">' + esc(okLabel) + '</button></div>'
  );
  $('#cfOk').addEventListener('click', () => { closeSheet(); onOk(); });
}

/* ---------- icons ---------- */
export const ICON = {
  home: '<path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z"/>',
  projects: '<path d="M4 7h7l2 2h7v10H4z"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  skills: '<path d="M4 19 20 5M14 5h6v6"/>',
  progress: '<path d="M5 19V9m7 10V5m7 14v-7"/>',
  tasks: '<path d="M4 7l2 2 3-3M4 14l2 2 3-3M13 8h7M13 15h7"/>',
  critique: '<path d="M4 5h16v10H9l-5 4z"/>',
  reading: '<path d="M5 4h6v16H5zM13 4h6v16h-6z"/>',
  theory: '<path d="M12 4 3 8l9 4 9-4zM7 12v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5"/>',
  language: '<path d="M4 6h9M8 4v2c0 4-2 7-4 8M6 12c2 3 4 4 7 5M13 20l4-10 4 10M14.5 17h5"/>',
  portfolio: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 15l4-4 4 3 3-2 5 4"/>',
  focus: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 3h6"/>',
  goals: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
  archive: '<path d="M4 7h16v4H4zM5 11v9h14v-9M9 15h6"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2 2m8.8 8.8 2 2m0-12.8-2 2m-8.8 8.8-2 2"/>',
  backup: '<path d="M12 4v10m0 0 4-4m-4 4-4-4M4 18h16"/>',
  submissions: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h6M9 8h3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M4 20h4l10-10-4-4L4 16zM14 6l4 4"/>',
  trash: '<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/>',
  check: '<path d="M5 12l4 4L19 6"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="1"/>',
  reset: '<path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/>',
  chevronL: '<path d="M14 6l-6 6 6 6"/>',
  chevronR: '<path d="M10 6l6 6-6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10 1.4 1.4m0-12.8-1.4 1.4m-10 10-1.4 1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  download: '<path d="M12 4v10m0 0 4-4m-4 4-4-4M5 19h14"/>',
  upload: '<path d="M12 20V10m0 0 4 4m-4-4-4 4M5 5h14"/>'
};
export function icon(name, cls) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + (ICON[name] || '') + '</svg>';
}
