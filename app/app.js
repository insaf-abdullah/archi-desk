/* Archi Desk — application shell, router and navigation. */
import * as store from './store.js';
import { translateTree } from './i18n-ar.js';
import { translateBlocks } from './i18n-ar-titles.js';
import { translateMore } from './i18n-ar-more.js';
import { $, $$, esc, closeSheet, icon, setTranslator } from './ui.js';
import * as home from './views/home.js';
import * as tasks from './views/tasks.js';
import * as projects from './views/projects.js';
import * as calendar from './views/calendar.js';
import * as focus from './views/focus.js';
import * as critiques from './views/critiques.js';
import * as skills from './views/skills.js';
import * as reading from './views/reading.js';
import * as goals from './views/goals.js';
import * as progress from './views/progress.js';
import * as misc from './views/misc.js';
import { restoreTimer } from './timer.js';
import { normalize as normalizeTheme, metaColor, rowsHtml as themeRows } from './theme.js';

const ROUTES = {
  home: { title: 'Home', mod: home },
  projects: { title: 'Projects', mod: projects },
  calendar: { title: 'Calendar', mod: calendar },
  skills: { title: 'Skills', mod: skills },
  progress: { title: 'Progress', mod: progress },
  tasks: { title: 'Tasks', mod: tasks },
  critiques: { title: 'Critiques', mod: critiques },
  reading: { title: 'Reading', mod: reading },
  goals: { title: 'Goals & habits', mod: goals },
  focus: { title: 'Focus timer', mod: focus },
  theory: { title: 'Theory', mod: misc },
  language: { title: 'Language', mod: misc },
  portfolio: { title: 'Portfolio', mod: misc },
  submissions: { title: 'Submissions', mod: misc },
  archive: { title: 'Archive', mod: misc },
  settings: { title: 'Settings', mod: misc },
  backup: { title: 'Backup & data', mod: misc },
  onboarding: { title: 'Welcome', mod: misc }
};

const PRIMARY = ['home', 'projects', 'calendar', 'skills', 'progress'];
const NAV = [
  { group: 'group.work', items: [['home', 'home'], ['projects', 'projects'], ['tasks', 'tasks'], ['calendar', 'calendar'], ['focus', 'focus'], ['submissions', 'submissions']] },
  { group: 'group.study', items: [['critiques', 'critique'], ['reading', 'reading'], ['theory', 'theory'], ['skills', 'skills'], ['language', 'language']] },
  { group: 'group.grow', items: [['goals', 'goals'], ['portfolio', 'portfolio'], ['progress', 'progress'], ['archive', 'archive']] },
  { group: 'group.system', items: [['backup', 'backup'], ['settings', 'settings']] }
];

function parseHash() {
  const h = (location.hash || '#/home').replace(/^#\/?/, '');
  const [name, ...rest] = h.split('/');
  return { name: ROUTES[name] ? name : 'home', param: rest.join('/') };
}

export function go(name, param = '') {
  const target = '#/' + name + (param ? '/' + param : '');
  if (location.hash === target) render();
  else location.hash = target;
}

export function refresh() { render(); }

function applyTheme() {
  const s = store.state.settings;
  const id = normalizeTheme(s.theme);
  document.documentElement.setAttribute('data-theme', id);
  document.documentElement.lang = s.lang === 'ar' ? 'ar' : 'en';
  document.documentElement.dir = s.lang === 'ar' ? 'rtl' : 'ltr';
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.setAttribute('content', metaColor(id));
}

function buildNav(current) {
  const side = $('#sideNav');
  if (side) {
    side.innerHTML = NAV.map((g) =>
      '<div class="side-sep">' + esc(store.t(g.group)) + '</div>' +
      g.items.map(([r, ic]) =>
        '<button type="button" class="side-link' + (r === current ? ' on' : '') + '" data-route="' + r + '">' +
        icon(ic) + '<span>' + esc(store.t('nav.' + (r === 'home' ? 'home' : r))) + '</span></button>').join('')
    ).join('');
  }
  const tab = $('#tabbar');
  if (tab) {
    const icons = { home: 'home', projects: 'projects', calendar: 'calendar', skills: 'skills', progress: 'progress' };
    tab.innerHTML = PRIMARY.map((r) =>
      '<button type="button" class="' + (r === current ? 'on' : '') + '" data-route="' + r + '">' +
      icon(icons[r]) + '<span>' + esc(store.t('nav.' + r)) + '</span></button>').join('');
  }
}

let rendering = false;
export function render() {
  if (!store.state.ready) return;
  const { name, param } = parseHash();
  store.state.route = name;
  store.state.param = param;
  applyTheme();
  if (!store.state.settings.onboarded && name !== 'onboarding') { location.hash = '#/onboarding'; return; }
  const route = ROUTES[name];
  let view = $('#view');
  if (view) {
    // replace the node so per-view click listeners from the previous render are dropped
    const fresh = view.cloneNode(false);
    view.replaceWith(fresh);
    view = fresh;
  }
  rendering = true;
  try {
    const html = route.mod.render(name, param);
    view.innerHTML = html;
    if (route.mod.mount) route.mod.mount(name, param);
    if (route.mod.mountSys) route.mod.mountSys(name, param);
  } catch (e) {
    console.error(e);
    view.innerHTML = '<div class="card"><h3>Something went wrong on this screen</h3><p class="muted tiny">' +
      esc(e && e.message ? e.message : String(e)) + '</p><p class="muted tiny">Your data is not affected. Reload, or open Settings to back it up.</p></div>';
  }
  if (view) {
    try {
      if (store.state.settings.lang === 'ar') {
        translateTree(view); translateBlocks(view); translateMore(view); translateMore(document.body);
        isolateData(view);
      }
      const av = $('#topAvatar');
  if (av) av.textContent = ((store.state.settings.name || '').trim().slice(0, 2)) || 'AD';
  $$('[data-i18n]').forEach((el) => { const k = el.getAttribute('data-i18n'); const v = store.t(k, ''); if (v) el.textContent = v; });
    } catch (e) {}
  }
  rendering = false;
  const titleEl = $('#topTitle');
  if (titleEl) titleEl.textContent = name === 'home' ? 'Archi Desk' : pageTitleFor(name, param);
  buildNav(name);
  document.title = 'Archi Desk · ' + pageTitleFor(name, param);
  if (!param) window.scrollTo({ top: 0 });
  const menuBtn = $('#menuBtn');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
}


/* User-entered text keeps its own direction: an English title inside an Arabic
   screen is isolated with dir="auto" so numbers and word order stay as typed. */
const AR_RE = /[\u0600-\u06FF]/;
function isolateData(root) {
  if (!root || !root.querySelectorAll) return;
  root.querySelectorAll('h1,h2,h3,h4,p,div,li,td,th,label').forEach((el) => {
    if (el.children.length) return;
    const t = (el.textContent || '').trim();
    if (!t || AR_RE.test(t) || !/[A-Za-z]/.test(t)) return;
    if (!el.hasAttribute('dir')) el.setAttribute('dir', 'auto');
    // keep the block on the Arabic start edge; only the words inside read left to right
    if (!el.style.textAlign) el.style.textAlign = 'right';
  });
  root.querySelectorAll('span,em,strong,small,a').forEach((el) => {
    if (el.children.length) return;
    const t = (el.textContent || '').trim();
    if (!t || AR_RE.test(t) || !/[A-Za-z]/.test(t)) return;
    if (!el.hasAttribute('dir')) el.setAttribute('dir', 'auto');
  });
}

const TITLE_KEYS = { onboarding: 'Welcome', projects: 'Projects', home: 'Home', tasks: 'Tasks', calendar: 'Calendar', focus: 'Focus timer', submissions: 'Submissions', critiques: 'Critiques', reading: 'Reading', theory: 'Theory', skills: 'Skills', language: 'Language', goals: 'Goals & habits', portfolio: 'Portfolio', progress: 'Progress', archive: 'Archive', backup: 'Backup & data', settings: 'Settings' };

function pageTitleFor(name, param) {
  if (name === 'projects' && param) return store.t('nav.projects');
  const key = 'nav.' + name;
  const fallback = TITLE_KEYS[name] || 'Archi Desk';
  return store.t(key, fallback);
}

/* one tap from the header opens the theme sheet; the choice is saved on this device */
function openThemeSheet() {
  import('./ui.js').then(({ openSheet, sheetHead }) => {
    const lang = store.state.settings.lang;
    const ar = lang === 'ar';
    const panel = openSheet(
      sheetHead(ar ? 'المظهر' : 'Theme', ar ? 'سبعة مظاهر · يُحفظ على هذا الجهاز' : 'Seven themes · saved on this device') +
      themeRows(lang, store.state.settings.theme) +
      '<p class="tiny dim" style="margin:14px 2px 0;text-align:center">' +
        (ar ? 'نفس المفتاح متاح في الإعدادات' : 'The same switch lives in Settings') + '</p>'
    );
    panel.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-set-theme]');
      if (!b) return;
      const id = b.getAttribute('data-set-theme');
      store.setSettings({ theme: id }).then(() => {
        applyTheme();
        panel.querySelectorAll('[data-set-theme]').forEach((el) => {
          const on = el.getAttribute('data-set-theme') === normalizeTheme(id);
          el.classList.toggle('on', on);
          el.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
    });
  });
}
function toggleTheme() { openThemeSheet(); }

function boot() {
  setTranslator((el) => { if (store.state.settings.lang !== 'ar') return; translateTree(el); translateBlocks(el); translateMore(el); isolateData(el); });
  document.addEventListener('click', (ev) => {
    const closer = ev.target.closest('[data-close]');
    if (closer) { closeSheet(); return; }
    const r = ev.target.closest('[data-route]');
    if (r) {
      ev.preventDefault();
      go(r.getAttribute('data-route'));
      return;
    }
    if (ev.target.closest('#menuBtn')) {
      openMenu();
    }
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeSheet();
  });
  window.addEventListener('hashchange', () => { closeSheet(); render(); });
  const tb = $('#themeBtn');
  if (tb) tb.addEventListener('click', toggleTheme);
  store.subscribe((what) => {
    if (!rendering && (what === 'settings')) render();
  });
}

function openMenu() {
  import('./ui.js').then(({ openSheet, sheetHead }) => {
    const items = NAV.map((g) => '<div class="side-sep" style="margin:12px 0 4px">' + esc(store.t(g.group)) + '</div>' +
      g.items.map(([r]) => '<button type="button" class="side-link" data-route="' + r + '">' + esc(store.t('nav.' + (r === 'home' ? 'home' : r))) + '</button>').join('')).join('');
    openSheet(sheetHead('Archi Desk') + '<div style="margin:-4px 0 0">' + items + '</div>');
  });
}

export async function start() {
  boot();
  try {
    await store.load();
    restoreTimer();
    $('#boot').hidden = true;
    try { $('#boot').remove(); } catch (e) {}
    $('#app').hidden = false;
    render();
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  } catch (e) {
    console.error(e);
    $('#boot').innerHTML = '<div class="card" style="max-width:460px;margin:24px"><h3>Archi Desk could not open its local database</h3>' +
      '<p class="muted tiny">' + esc(e && e.message ? e.message : String(e)) + '</p>' +
      '<p class="muted tiny">Private browsing modes and some in-app browsers block storage. Open the page in Chrome, Safari or Edge, and make sure site data is allowed.</p></div>';
  }
}

window.addEventListener('DOMContentLoaded', start);
export { ROUTES };
