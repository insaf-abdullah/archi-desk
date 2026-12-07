/* Archi Desk — Home dashboard: what should I do today? */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, fmtDate, today, relativeDay, pct, toast, openSheet, closeSheet, sheetHead, uid, hours, arNum } from '../ui.js';
import { taskRow, openTaskForm, toggleTask, deleteTaskSheet, emptyBox } from '../parts.js';
import { go, refresh } from '../app.js';
import * as timer from '../timer.js';

const MOTIVATION = [
  'A drawing gets better in passes, not in one perfect line.',
  'Decide the big move first. Detail later, always.',
  'The site is an argument. Make yours before you draw.',
  'One section a day beats a heroic night.',
  'Read the brief twice. Half the marks are in it.',
  'A model at 1:200 explains more than a paragraph.',
  'Critique is data, not judgement.',
  'Leave the desk with the next step written down.'
];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return store.t('home.greet.morning');
  if (h < 18) return store.t('home.greet.afternoon');
  return store.t('home.greet.evening');
}

function dayIndex() {
  const d = new Date();
  return Math.floor(d.getTime() / 86400000) % MOTIVATION.length;
}

export function render() {
  const s = store.state.settings;
  const st = model.weekStats();
  const __dl = model.deadlines().filter((d) => d.due >= today());
  const next = __dl.find((d) => d.kind !== 'task') || __dl[0] || null;
  const AR = store.state.settings.lang === 'ar';
  const todays = model.tasksForDate(today());
  const openToday = todays.filter((t) => t.status !== 'done');
  const wl = model.workload();
  const startedToday = s.dayStartedDate === today();
  const name = s.name || 'there';

  const hero =
    '<section class="hero">' +
      '<p class="eyebrow">' + esc(fmtDate(today(), { long: true })) + '</p>' +
      '<h1>' + esc(greeting()) + ', <em>' + esc(name) + '</em>.</h1>' +
      '<p class="page-sub" style="margin:6px 0 10px">' + esc(MOTIVATION[dayIndex()]) + '</p>' +
      '<div class="chips">' +
        (s.academicYear ? '<span class="chip sand">' + esc(s.academicYear) + '</span>' : '') +
        (s.level ? '<span class="chip sand">' + esc(s.level) + '</span>' : '') +
        '<span class="chip">' + esc(model.termLabel()) + '</span>' +
      '</div>' +
    '</section>';

  const dl = next
    ? (() => {
        const u = model.urgencyOf(next.due);
        const tone = u.level === 'hot' ? 'terra' : u.level === 'mid' ? 'sand' : 'olive';
        return '<section class="card next-dl">' +
          '<div class="spread"><span class="k">' + esc(store.t('home.nextDeadline')) + '</span><span class="chip ' + tone + '">' + esc(u.label) + '</span></div>' +
          '<div class="t">' + esc(next.title) + '</div>' +
          '<div class="chips" style="margin-bottom:10px">' +
            '<span class="chip">' + esc(fmtDate(next.due, { long: true })) + '</span>' +
            (next.course ? '<span class="chip sand">' + esc(next.course) + '</span>' : '') +
            (next.time ? '<span class="chip sand">' + esc(next.time) + '</span>' : '') +
          '</div>' +
          '<div class="kv tiny muted"><span>Countdown</span><span class="countdown">' +
            (u.days < 0 ? (AR ? 'متأخر ' + arNum(Math.abs(u.days)) + ' يومًا' : Math.abs(u.days) + ' days overdue') : u.days === 0 ? (AR ? 'تسليم اليوم' : 'due today') : (AR ? 'باقي ' + arNum(u.days) + ' أيام' : u.days + ' days left')) + '</span></div>' +
          (next.pct != null ? '<div class="bar ' + (next.pct >= 70 ? 'olive' : next.pct >= 35 ? '' : 'terra') + '" style="margin-top:8px"><i style="width:' + next.pct + '%"></i></div><div class="tiny dim">' + (AR ? 'جاهز ' + arNum(next.pct) + '٪' : next.pct + '% ready') + '</div>' : '') +
          '<div class="row" style="margin-top:12px;gap:8px">' +
            '<button class="btn sm primary" type="button" data-open-deadline="' + esc(next.kind) + '" data-id="' + esc(next.id) + '" data-param="' + esc(next.param || '') + '">' + esc(store.t('common.openBtn')) + '</button>' +
            '<button class="btn sm" type="button" data-add-task="1">Add a task</button>' +
          '</div>' +
        '</section>';
      })()
    : '<section class="card"><div class="k tiny dim" style="text-transform:uppercase;letter-spacing:.08em;font-weight:700">' + esc(store.t('home.nextDeadline')) + '</div>' +
      '<p class="muted" style="margin:8px 0 12px">' + esc(store.t('home.none')) + '</p>' +
      '<button class="btn sm" type="button" data-new-project="1">Create a project</button></section>';

  const startBlock = startedToday
    ? '<section class="card" style="border-color:var(--olive)">' +
        '<div class="spread"><div><div class="tiny dim" style="text-transform:uppercase;letter-spacing:.08em;font-weight:700">' + esc(store.t('home.dayStarted')) + '</div>' +
        '<div style="font-weight:700;margin-top:2px">' + esc(s.dayStartedTime || '') + ' · ' + (AR ? arNum(openToday.length) + ' مفتوحة اليوم' : openToday.length + ' open today') + '</div></div>' +
        '<div class="ring" style="--p:' + pct(st.doneToday, Math.max(1, st.todayTotal)) + '"><span>' + pct(st.doneToday, Math.max(1, st.todayTotal)) + (AR ? arNum(pct(st.doneToday, Math.max(1, st.todayTotal))) + '٪' : pct(st.doneToday, Math.max(1, st.todayTotal)) + '%') + '</span></div></div>' +
        '<div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">' +
          '<button class="btn sm primary" type="button" data-start-day="1">' + esc(store.t('home.begin')) + '</button>' +
          '<button class="btn sm" type="button" data-end-day="1">' + esc(store.t('home.endDay')) + '</button>' +
        '</div>' +
      '</section>'
    : '<button class="btn primary block lg" type="button" data-start-day="1" style="margin-bottom:14px">' + icon('play') + ' ' + esc(store.t('home.startDay')) + '</button>';

  const stats =
    '<section class="grid g4" style="margin:14px 0">' +
      '<div class="stat"><div class="n"><bdi>' + arNum(st.doneToday) + '</bdi><span class="frac"> ' + esc(store.t('home.of')) + ' <bdi>' + arNum(st.todayTotal) + '</bdi></span></div><div class="l">' + esc(store.t('home.done')) + '</div></div>' +
      '<div class="stat' + (st.overdue ? ' warn' : '') + '"><div class="n">' + arNum(openToday.length) + '</div><div class="l">' + esc(store.t('home.left')) + '</div></div>' +
      '<div class="stat"><div class="n">' + hours(st.focusToday) + '</div><div class="l">' + esc(store.t('home.focus')) + '</div></div>' +
      '<div class="stat"><div class="n">' + arNum(model.streakAll()) + '</div><div class="l">' + esc(store.t('home.streak')) + '</div></div>' +
    '</section>';

  const tasksCard =
    '<section class="card">' +
      '<div class="spread"><h3>' + esc(store.t('home.today')) + '</h3>' +
      '<button class="btn sm ghost" type="button" data-add-task="1">' + icon('plus') + ' ' + esc(store.t('common.add')) + '</button></div>' +
      (todays.length
        ? '<div class="list" style="margin-top:6px">' + todays.sort((a, b) => (a.status === 'done') - (b.status === 'done')).map((t) => taskRow(t)).join('') + '</div>'
        : '<div class="empty" style="margin-top:10px">' + esc(store.t('home.noTasks')) + '</div>') +
      (st.overdue ? '<div class="divider"></div><div class="tiny" style="color:var(--terra);font-weight:700">' + '\u200E' + st.overdue + ' overdue from earlier days · <button class="btn sm ghost" type="button" data-route="tasks" style="min-height:0;padding:0;text-decoration:underline">review</button></div>' : '') +
    '</section>';

  const wlCard =
    '<section class="card">' +
      '<div class="spread"><h3>' + esc(store.t('home.workload')) + '</h3><span class="chip ' + (wl.tone === 'hot' ? 'terra' : wl.tone === 'mid' ? 'sand' : 'olive') + '">' + esc(wl.level) + '</span></div>' +
      '<p class="muted tiny" style="margin:8px 0 0">' + esc(wl.why) + '</p>' +
      '<p class="tiny dim" style="margin:6px 0 0">An estimate from your own task hours, not a prediction.</p>' +
    '</section>';

  const upcoming = model.deadlines().filter((d) => d.due >= today()).slice(0, 3);
  const upCard = upcoming.length
    ? '<section class="card"><div class="spread"><h3>Coming up</h3><button class="btn sm ghost" type="button" data-route="calendar">Calendar</button></div>' +
      '<div class="list" style="margin-top:4px">' + upcoming.map((d) =>
        '<div class="li"><span class="body"><span class="ttl">' + esc(d.title) + '</span>' +
        '<span class="meta"><span>' + esc(fmtDate(d.due, { long: true })) + '</span><span>·</span><span>' + esc(relativeDay(d.due)) + '</span>' +
        (d.course ? '<span>·</span><span>' + esc(d.course) + '</span>' : '') + '</span></span></div>').join('') + '</div></section>'
    : '';

  return hero + dl + startBlock + stats + tasksCard + '<div class="grid g2" style="margin-top:14px">' + wlCard + upCard + '</div>';
}

function openStartDay() {
  const todays = model.tasksForDate(today());
  const open = todays.filter((t) => t.status !== 'done');
  const first = open[0];
  openSheet(
    sheetHead('Start my day', 'A short plan for today, then one tap into the first task.') +
    '<div class="card flat" style="background:var(--sand);border:0;margin-bottom:12px">' +
      '<div class="kv"><span class="tiny" style="font-weight:700">' + open.length + ' ' + esc(store.t('home.openLbl')) + ' · ' + todays.filter((t) => t.status === 'done').length + ' ' + esc(store.t('home.done')) + '</span>' +
      '<span class="tiny dim">' + hours(open.reduce((n, t) => n + (Number(t.estMin) || 0), 0)) + ' ' + esc(store.t('home.est')) + '</span></div>' +
    '</div>' +
    (open.length
      ? '<div class="list">' + open.slice(0, 6).map((t) => taskRow(t)).join('') + '</div>'
      : '<div class="empty">No tasks scheduled for today. Add one, or start a focus block on a project.</div>') +
    '<div class="sheet-actions" style="justify-content:space-between">' +
      '<button class="btn ghost" type="button" data-add-task="1">Add task</button>' +
      '<button class="btn primary" type="button" id="beginDay">' + (first ? 'Begin: ' + esc(first.title.slice(0, 26)) + (first.title.length > 26 ? '…' : '') : 'Start a focus block') + '</button>' +
    '</div>'
  );
  document.getElementById('beginDay').addEventListener('click', async () => {
    await store.setSettings({ dayStartedDate: today(), dayStartedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
    if (first) {
      timer.configure({ mode: 'focus', minutes: store.state.settings.focusPreset, refId: first.id, refType: 'task', label: first.title });
      timer.start();
      closeSheet();
      go('focus');
      toast('Timer running on: ' + first.title.slice(0, 30));
    } else {
      closeSheet();
      go('focus');
    }
    refresh();
  });
}

export function mount() {
  const view = document.getElementById('view');
  view.addEventListener('change', (ev) => {
    const cb = ev.target.closest('[data-toggle-task]');
    if (cb) toggleTask(cb.getAttribute('data-toggle-task'));
  });
  view.addEventListener('click', async (ev) => {
    if (ev.target.closest('[data-start-day]')) { openStartDay(); return; }
    if (ev.target.closest('[data-end-day]')) {
      await store.setSettings({ dayStartedDate: '', dayStartedTime: '' });
      toast('Day closed. Everything is saved.');
      refresh();
      return;
    }
    const st = ev.target.closest('[data-start-task]');
    if (st) {
      const t = store.byId('tasks', st.getAttribute('data-start-task'));
      if (t) {
        timer.configure({ mode: 'focus', minutes: store.state.settings.focusPreset, refId: t.id, refType: 'task', label: t.title });
        timer.start();
        go('focus');
      }
      return;
    }
    const ed = ev.target.closest('[data-edit-task]');
    if (ed) { const t = store.byId('tasks', ed.getAttribute('data-edit-task')); if (t) deleteTaskSheet(t.id, refresh); return; }
    if (ev.target.closest('[data-add-task]')) { closeSheet(); openTaskForm(null, {}, refresh); return; }
    if (ev.target.closest('[data-new-project]')) { go('projects'); return; }
    const od = ev.target.closest('[data-open-deadline]');
    if (od) {
      const kind = od.getAttribute('data-open-deadline');
      const param = od.getAttribute('data-param');
      if (kind === 'project') go('projects', param);
      else if (kind === 'submission') go('submissions');
      else go('calendar');
      return;
    }
  });
  // live re-render of the day counters while the timer runs
  const t = timer.onChange(() => {
    const stat = document.querySelector('.stat .n');
    if (!stat) return;
  });
  void t;
}
