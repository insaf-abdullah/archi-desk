/* Archi Desk — Home dashboard: what should I do today? */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, fmtDate, today, relativeDay, pct, toast, openSheet, closeSheet, sheetHead, uid, hours, arNum, ratio, seg } from '../ui.js';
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

/* Arabic durations read in minutes under three hours, like the mockup */
function durAr(min) {
  const m = Math.round(Number(min) || 0);
  if (m < 180) return arNum(m) + ' \u062f';
  const h = Math.round((m / 60) * 10) / 10;
  return arNum(h % 1 === 0 ? h.toFixed(0) : h.toFixed(1)) + ' \u0633';
}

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
  const AR = s.lang === 'ar';
  const todays = model.tasksForDate(today());
  const openToday = todays.filter((t) => t.status !== 'done');
  const startedToday = s.dayStartedDate === today();
  const name = s.name || (AR ? 'صديقتي' : 'there');
  const clean = (t) => String(t || '').replace(/\s*\[(تجريبي|DEMO)\]\s*$/, '');

  const __dl = model.deadlines().filter((d) => d.due >= today());
  const next = __dl.find((d) => d.kind !== 'task') || __dl[0] || null;
  const proj = model.focusProject();

  const hero =
    '<section class="hm-hero">' +
      '<div class="hm-k">' + esc(greeting()) + '</div>' +
      '<h1>' + esc(name) + '، <em>' + (AR ? 'يومك مبنيٌّ على ' : 'your day rests on ') +
        '<bdi>' + arNum(openToday.length || 0) + '</bdi> ' + (AR ? 'مهام' : 'tasks') + '</em></h1>' +
      (proj ? '<p class="hm-sub">' + seg(esc(clean(proj.course || '')), esc(clean(proj.title))) + '</p>' : '') +
      '<div class="hm-chips">' +
        '<span class="hl">' + esc(fmtDate(today(), { long: true })) + '</span>' +
        '<span>' + esc(model.termLabel()) + '</span>' +
        (s.level ? '<span>' + esc(s.level) + '</span>' : '') +
      '</div>' +
    '</section>';

  const quick =
    '<section class="hm-quick">' +
      '<button type="button" class="qa" data-add-task="1"><i>' + icon('plus') + '</i><span>' + (AR ? 'مهمة' : 'Task') + '</span></button>' +
      '<button type="button" class="qa" data-add-sub="1"><i>' + icon('submissions') + '</i><span>' + (AR ? 'تسليم' : 'Submission') + '</span></button>' +
      '<button type="button" class="qa" data-add-lesson="1"><i>' + icon('critique') + '</i><span>' + (AR ? 'ملاحظة' : 'Note') + '</span></button>' +
    '</section>';

  const dead = next
    ? (() => {
        const u = model.urgencyOf(next.due);
        const days = u.days;
        const pill = days < 0 ? (AR ? 'متأخر ' + arNum(Math.abs(days)) + ' أيام' : Math.abs(days) + 'd late')
          : days === 0 ? (AR ? 'اليوم' : 'Today')
          : (AR ? arNum(days) + ' أيام' : days + 'd');
        return '<section class="hm-dead">' +
          '<div class="ring" style="--p:' + (next.pct == null ? 0 : next.pct) + '"><i>' + arNum(next.pct == null ? 0 : next.pct) + '٪</i></div>' +
          '<div class="hm-dtxt">' +
            '<div class="lbl">' + esc(store.t('home.nextDeadline')) + '</div>' +
            '<h3>' + esc(clean(next.title)) + '</h3>' +
            '<div class="meta"><span class="pill">' + esc(pill) + '</span>' + seg(esc(fmtDate(next.due, { long: true })), next.course ? esc(clean(next.course)) : '') + '</div>' +
            '<button class="hm-open" type="button" data-open-deadline="' + esc(next.kind) + '" data-id="' + esc(next.id) + '" data-param="' + esc(next.param || '') + '">' + (AR ? 'افتح' : 'Open') + '</button>' +
          '</div>' +
        '</section>';
      })()
    : '<section class="hm-dead"><div class="hm-dtxt"><div class="lbl">' + esc(store.t('home.nextDeadline')) + '</div><p class="hm-sub">' + esc(store.t('home.none')) + '</p></div>' +
      '<button class="hm-open" type="button" data-new-project="1">' + (AR ? 'أنشئ مشروعًا' : 'New project') + '</button></section>';

  const donePct = pct(st.doneToday, Math.max(1, st.todayTotal));
  const focusGoal = Math.max(1, Number(s.focusTarget) || 120);
  const focusPct = Math.min(100, Math.round((st.focusToday / focusGoal) * 100));
  const streak = model.streakAll();
  const stats =
    '<section class="hm-stats">' +
      '<div class="st"><div class="v"><bdi>' + arNum(st.doneToday) + '</bdi><span class="sep">' + (AR ? 'من' : 'of') + '</span><bdi>' + arNum(st.todayTotal) + '</bdi></div><div class="n">' + (AR ? 'مهام اليوم' : 'Today') + '</div><div class="bar"><i style="width:' + donePct + '%"></i></div></div>' +
      '<div class="st"><div class="v">' + arNum(st.focusToday >= 60 ? Math.round(st.focusToday / 60 * 10) / 10 : st.focusToday) + '<small>' + (st.focusToday >= 60 ? (AR ? 'س' : 'h') : (AR ? 'د' : 'm')) + '</small></div><div class="n">' + (AR ? 'تركيز اليوم' : 'Focus') + '</div><div class="bar"><i style="width:' + focusPct + '%"></i></div></div>' +
      '<div class="st"><div class="v">' + arNum(streak) + '<small>' + (AR ? 'أيام' : 'd') + '</small></div><div class="n">' + (AR ? 'السلسلة' : 'Streak') + '</div><div class="bar"><i style="width:' + Math.min(100, streak * 14) + '%"></i></div></div>' +
    '</section>';

  const tilesDef = [
    ['projects', AR ? 'المشاريع' : 'Projects', 'a'],
    ['tasks', AR ? 'المهام' : 'Tasks', 'b'],
    ['reading', AR ? 'القراءة' : 'Reading', 'c'],
    ['skills', AR ? 'المهارات' : 'Skills', 'd']
  ];
  const tiles =
    '<div class="hm-sechd"><b>' + (AR ? 'أقسامي' : 'My sections') + '</b><button type="button" class="hm-all" data-route="projects">' + (AR ? 'عرض الكل' : 'See all') + '</button></div>' +
    '<section class="hm-tiles">' +
      tilesDef.map(([route, label, g]) =>
        '<button type="button" class="tile t-' + g + '" data-route="' + route + '"><i>' + icon(route === 'projects' ? 'projects' : route === 'tasks' ? 'check' : route === 'reading' ? 'reading' : 'skills') + '</i><b>' + esc(label) + '</b></button>'
      ).join('') +
    '</section>';

  const focusMin = 25;
  const tasks =
    '<section class="hm-tasks">' +
      '<div class="hd"><b>' + esc(store.t('home.today')) + '</b>' + seg(arNum(openToday.length) + ' ' + (AR ? 'مهام' : 'tasks'), hours(openToday.reduce((n, t) => n + (Number(t.estMin) || 0), 0))) + '</div>' +
      (todays.length
        ? '<div class="list">' + todays.slice().sort((a, b) => (a.status === 'done') - (b.status === 'done')).map((t) => taskRow(t)).join('') + '</div>'
        : '<div class="empty">' + esc(store.t('home.noTasks')) + '</div>') +
      '<div class="tfoot"><span>' + (st.overdue ? arNum(st.overdue) + ' ' + (AR ? 'متأخرة من أيام سابقة' : 'overdue') : (startedToday ? esc(store.t('home.dayStarted')) : esc(store.t('home.startDay')))) + '</span>' +
        '<button type="button" class="hm-all" data-route="tasks">' + (AR ? 'كل المهام' : 'All tasks') + '</button></div>' +
      '<div class="focusbar">' +
        '<div><div class="fb-l">' + (AR ? 'تركيز اليوم' : 'Focus today') + '</div><div class="fb-v">' + (AR ? durAr(st.focusToday) : hours(st.focusToday)) + ' ' + (AR ? 'من' : 'of') + ' ' + arNum(Math.round(focusGoal / 60)) + ' ' + (AR ? 'ساعة' : 'h') + '</div></div>' +
        '<div class="fb-track"><i style="width:' + focusPct + '%"></i></div>' +
        '<button type="button" class="fb-btn" data-start-day="1">' + (AR ? 'ابدأ ' + arNum(focusMin) + ' د' : 'Start ' + focusMin + 'm') + '</button>' +
      '</div>' +
    '</section>';

  return hero + quick + dead + stats + tiles + tasks;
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
