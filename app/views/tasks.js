/* Archi Desk — Tasks: every open item, filterable. */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, today, addDays, fmtDate, hours, toast } from '../ui.js';
import { taskRow, openTaskForm, toggleTask, deleteTaskSheet, emptyBox } from '../parts.js';
import { refresh } from '../app.js';
import * as timer from '../timer.js';

const FILTERS = [
  { v: 'today', l: 'Today' }, { v: 'week', l: 'Next 7 days' }, { v: 'overdue', l: 'Overdue' },
  { v: 'open', l: 'All open' }, { v: 'done', l: 'Completed' }
];

function filtered() {
  const f = store.state.filters.tasks || 'today';
  const t0 = today();
  const all = store.list('tasks');
  let rows;
  if (f === 'today') rows = all.filter((t) => t.due === t0 || (t.status !== 'done' && t.due && t.due < t0));
  else if (f === 'week') rows = all.filter((t) => t.status !== 'done' && t.due && t.due >= t0 && t.due <= addDays(t0, 7));
  else if (f === 'overdue') rows = all.filter((t) => t.status !== 'done' && t.due && t.due < t0);
  else if (f === 'done') rows = all.filter((t) => t.status === 'done').sort((a, b) => (b.doneAt || 0) - (a.doneAt || 0)).slice(0, 120);
  else rows = all.filter((t) => t.status !== 'done');
  const q = (store.state.filters.taskQuery || '').toLowerCase();
  if (q) rows = rows.filter((t) => (t.title + ' ' + model.projectTitle(t.projectId)).toLowerCase().includes(q));
  const rank = { high: 0, medium: 1, low: 2 };
  return rows.sort((a, b) => {
    if ((a.due || '9999') !== (b.due || '9999')) return (a.due || '9999').localeCompare(b.due || '9999');
    return (rank[a.priority] ?? 1) - (rank[b.priority] ?? 1);
  });
}

export function render() {
  const f = store.state.filters.tasks || 'today';
  const rows = filtered();
  const est = rows.reduce((n, t) => n + (Number(t.estMin) || 0), 0);
  const byDay = {};
  rows.forEach((t) => { const k = t.due || 'No date'; (byDay[k] = byDay[k] || []).push(t); });
  const groups = Object.keys(byDay).sort((a, b) => (a === 'No date' ? 1 : b === 'No date' ? -1 : a.localeCompare(b)));

  return '<div class="page-head"><p class="eyebrow">Tasks</p>' +
    '<h1 class="page-title">Everything <em>in flight</em></h1>' +
    '<p class="page-sub">' + rows.length + ' items · ' + hours(est) + ' of estimated work. Estimates are yours; they get better with use.</p></div>' +
    '<div class="inline-form" style="margin-bottom:12px">' +
      '<input class="input" id="taskQ" type="search" placeholder="Search tasks" value="' + esc(store.state.filters.taskQuery || '') + '">' +
      '<button class="btn primary" type="button" data-add-task="1">' + icon('plus') + ' Add</button>' +
    '</div>' +
    '<div class="pill-row" style="margin-bottom:14px">' + FILTERS.map((x) =>
      '<button class="chip' + (f === x.v ? ' on' : '') + '" type="button" data-filter="' + x.v + '">' + esc(x.l) + '</button>').join('') + '</div>' +
    (rows.length
      ? groups.map((g) => '<section class="card" style="margin-bottom:12px"><div class="sec-title" style="margin:0 0 6px">' +
          (g === 'No date' ? 'No date' : fmtDate(g, { long: true })) +
          '<span class="link" style="cursor:default;text-decoration:none;color:var(--ink3)">' + byDay[g].length + '</span></div>' +
          '<div class="list">' + byDay[g].map((t) => taskRow(t, { showDue: false })).join('') + '</div></section>').join('')
      : emptyBox('Nothing here. Add a task, or change the filter.', null));
}

export function mount() {
  const view = document.getElementById('view');
  const q = document.getElementById('taskQ');
  if (q) {
    q.addEventListener('input', () => {
      store.state.filters.taskQuery = q.value;
      const rows = filtered();
      view.querySelectorAll('.list .li').forEach((li) => {
        const t = store.byId('tasks', li.getAttribute('data-task'));
        li.style.display = t && rows.includes(t) ? '' : 'none';
      });
    });
  }
  view.addEventListener('click', (ev) => {
    const f = ev.target.closest('[data-filter]');
    if (f) { store.state.filters.tasks = f.getAttribute('data-filter'); refresh(); return; }
    if (ev.target.closest('[data-add-task]')) { openTaskForm(null, {}, refresh); return; }
    const st = ev.target.closest('[data-start-task]');
    if (st) {
      const t = store.byId('tasks', st.getAttribute('data-start-task'));
      if (t) { timer.configure({ mode: 'focus', minutes: store.state.settings.focusPreset, refId: t.id, refType: 'task', label: t.title }); timer.start(); location.hash = '#/focus'; }
      return;
    }
    const ed = ev.target.closest('[data-edit-task]');
    if (ed) { deleteTaskSheet(ed.getAttribute('data-edit-task'), refresh); return; }
  });
  view.addEventListener('change', (ev) => {
    const cb = ev.target.closest('[data-toggle-task]');
    if (cb) { toggleTask(cb.getAttribute('data-toggle-task')); refresh(); }
  });
}
