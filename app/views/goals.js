/* Archi Desk — Goals and habits, with prayer tracking optional. */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, today, fmtDate, addDays, pct, toast, openSheet, closeSheet, sheetHead, confirmSheet, uid, monthName, ratio } from '../ui.js';
import { openForm } from '../forms.js';
import { emptyBox } from '../parts.js';
import { refresh } from '../app.js';

const GOAL_CATS = ['Academic project', 'Design development', 'Drawing', 'Software', 'Research', 'Reading', 'Language', 'Personal routine', 'Prayer', 'Wellbeing'];
const PRAYERS = [{ v: 'fajr', l: 'Fajr' }, { v: 'dhuhr', l: 'Dhuhr' }, { v: 'asr', l: 'Asr' }, { v: 'maghrib', l: 'Maghrib' }, { v: 'isha', l: 'Isha' }];

function period() { return today().slice(0, 7); }

function openGoalForm(existing, onDone) {
  const g = existing || {};
  openForm({
    title: existing ? 'Edit goal' : 'New goal',
    values: { title: g.title || '', category: g.category || 'Academic project', target: g.target ?? 10, current: g.current ?? 0, unit: g.unit || 'sessions', notes: g.notes || '' },
    fields: [
      { k: 'title', label: 'Goal', type: 'text', required: true, placeholder: 'e.g. 12 sketchbook pages' },
      { k: 'category', label: 'Category', type: 'select', options: GOAL_CATS.map((c) => ({ v: c, l: c })) },
      { k: 'target', label: 'Target', type: 'number', min: 1, required: true },
      { k: 'unit', label: 'Unit', type: 'text', placeholder: 'pages, sessions, hours' },
      { k: 'current', label: 'Already done', type: 'number', min: 0 },
      { k: 'notes', label: 'Notes', type: 'textarea', rows: 2 }
    ],
    onSubmit: async (v) => {
      const rec = Object.assign({}, g, v, { target: Number(v.target) || 1, current: Number(v.current) || 0, period: g.period || period(), status: g.status || 'open' });
      if (!rec.id) { rec.id = uid('gol'); rec.createdAt = Date.now(); }
      await store.save('goals', rec);
      toast(existing ? 'Goal updated' : 'Goal added');
      if (onDone) onDone(rec);
    }
  });
}

function openHabitForm(existing, onDone) {
  const h = existing || {};
  openForm({
    title: existing ? 'Edit habit' : 'New habit',
    sub: 'Streaks count days, not perfection. A missed day does not erase the record.',
    values: { title: h.title || '', schedule: h.schedule || 'daily', note: h.note || '' },
    fields: [
      { k: 'title', label: 'Habit', type: 'text', required: true, placeholder: 'e.g. 20 minutes of sketching' },
      { k: 'schedule', label: 'Schedule', type: 'select', options: [{ v: 'daily', l: 'Every day' }, { v: 'weekdays', l: 'Weekdays' }, { v: 'weekly', l: 'Once a week' }] },
      { k: 'note', label: 'Why it matters', type: 'text' }
    ],
    onSubmit: async (v) => {
      const rec = Object.assign({}, h, v);
      if (!rec.id) { rec.id = uid('hab'); rec.createdAt = Date.now(); }
      await store.save('habits', rec);
      toast(existing ? 'Habit updated' : 'Habit added');
      if (onDone) onDone(rec);
    }
  });
}

export function render() {
  const p = period();
  const goals = store.list('goals').filter((g) => g.period === p || g.period === 'ongoing');
  const totalTarget = goals.reduce((n, g) => n + (g.target || 0), 0);
  const totalCur = goals.reduce((n, g) => n + Math.min(g.current || 0, g.target || 0), 0);
  const overall = pct(totalCur, totalTarget || 1);
  const habits = store.list('habits');
  const s = store.state.settings;
  const pLog = s.prayerLog || {};
  const todayLog = pLog[today()] || {};
  const prayerDone = PRAYERS.filter((x) => todayLog[x.v]).length;

  return '<div class="page-head"><p class="eyebrow">Goals &amp; habits</p>' +
    '<h1 class="page-title">' + esc(monthName(Number(p.slice(5, 7)) - 1, store.state.settings.lang)) + ' ' + p.slice(0, 4) + '</h1>' +
    '<p class="page-sub">' + goals.length + ' goals · ' + overall + '% of the month done. Habits build the days; goals measure the month.</p></div>' +
    '<section class="card"><div class="row" style="gap:14px"><div class="ring" style="--p:' + overall + '"><span>' + overall + '%</span></div>' +
      '<div style="flex:1"><div class="kv"><span class="tiny dim">Month progress</span><span class="tiny dim">' + totalCur + ' / ' + totalTarget + '</span></div>' +
      '<div class="bar" style="margin-top:6px"><i style="width:' + overall + '%"></i></div>' +
      '<div class="tiny dim" style="margin-top:6px">Counts units you logged, not intentions.</div></div></div></section>' +
    '<div class="spread" style="margin:16px 0 8px"><div class="sec-title" style="margin:0">Monthly goals</div>' +
      '<button class="btn sm ghost" type="button" data-add-goal="1">' + icon('plus') + ' Goal</button></div>' +
    (goals.length ? '<section class="card">' + goals.map((g) => {
      const pc = pct(g.current || 0, g.target || 1);
      return '<div style="padding:11px 0;border-top:1px solid var(--line2)"><div class="kv"><span style="font-weight:600">' + esc(g.title) + '</span>' +
        '<span class="tiny dim">' + ratio(g.current || 0, g.target) + ' ' + esc(g.unit || '') + '</span></div>' +
        '<div class="bar ' + (pc >= 100 ? 'olive' : '') + '" style="margin-top:6px"><i style="width:' + pc + '%"></i></div>' +
        '<div class="row" style="margin-top:7px;gap:6px;flex-wrap:wrap"><span class="chip sand">' + esc(g.category) + '</span>' +
        '<button class="btn sm ghost" type="button" data-goal-step="' + g.id + '|1">+1</button>' +
        '<button class="btn sm ghost" type="button" data-goal-step="' + g.id + '|-1">−1</button>' +
        '<button class="btn sm ghost" type="button" data-edit-goal="' + g.id + '">Edit</button></div></div>';
    }).join('') + '</section>' : emptyBox('No goals for this month yet.', 'Set a goal', 'data-add-goal="1"')) +
    '<div class="spread" style="margin:18px 0 8px"><div class="sec-title" style="margin:0">Habits</div>' +
      '<button class="btn sm ghost" type="button" data-add-habit="1">' + icon('plus') + ' Habit</button></div>' +
    (habits.length ? '<section class="card">' + habits.map((h) => {
      const st = model.habitStreak(h.id);
      const wk = model.habitWeek(h.id, 14);
      const done = model.habitDoneToday(h.id);
      return '<div style="padding:11px 0;border-top:1px solid var(--line2)"><div class="row" style="gap:10px">' +
        '<div style="flex:1;min-width:0"><div style="font-weight:600">' + esc(h.title) + '</div>' +
        '<div class="tiny dim">' + (st ? st + '-day streak' : 'no streak yet') + ' · ' + esc(h.schedule || 'daily') + '</div></div>' +
        '<button class="btn sm ' + (done ? 'primary' : '') + '" type="button" data-habit-toggle="' + h.id + '">' + (done ? 'Done' : 'Mark') + '</button>' +
        '<button class="mini-btn" type="button" data-edit-habit="' + h.id + '" aria-label="Edit habit">' + icon('edit') + '</button></div>' +
        '<div style="display:flex;gap:3px;margin-top:8px">' + wk.map((d) => '<i style="flex:1;height:8px;border-radius:3px;background:' + (d.on ? 'var(--olive)' : 'var(--sand)') + '"></i>').join('') + '</div></div>';
    }).join('') + '</section>' : emptyBox('No habits yet. Two or three is plenty to start.', 'Add a habit', 'data-add-habit="1"')) +
    '<section class="card" style="margin-top:14px"><div class="spread"><h3>Prayer</h3>' +
      '<button class="btn sm ghost" type="button" data-toggle-prayer="1">' + (s.prayerEnabled ? 'Turn off' : 'Turn on') + '</button></div>' +
      '<p class="tiny dim" style="margin:4px 0 8px">Optional and fully yours. Off by default; nothing about it is shared.</p>' +
      (s.prayerEnabled ? '<div class="chips">' + PRAYERS.map((x) =>
        '<button class="chip' + (todayLog[x.v] ? ' on' : '') + '" type="button" data-prayer="' + x.v + '">' + x.l + '</button>').join('') + '</div>' +
        '<div class="tiny dim" style="margin-top:8px">' + prayerDone + ' of 5 today · <button class="btn sm ghost" type="button" data-prayer-times="1" style="min-height:0;padding:0;text-decoration:underline">edit times</button></div>'
      : '') +
    '</section>';
}

export function mount() {
  const view = document.getElementById('view');
  view.addEventListener('click', async (ev) => {
    if (ev.target.closest('[data-add-goal]')) { openGoalForm(null, refresh); return; }
    const eg = ev.target.closest('[data-edit-goal]');
    if (eg) { const g = store.byId('goals', eg.getAttribute('data-edit-goal')); if (g) openGoalForm(g, refresh); return; }
    const gs = ev.target.closest('[data-goal-step]');
    if (gs) {
      const [id, delta] = gs.getAttribute('data-goal-step').split('|');
      const g = store.byId('goals', id);
      if (g) {
        const next = Math.max(0, (g.current || 0) + Number(delta));
        await store.save('goals', Object.assign({}, g, { current: next, status: next >= g.target ? 'achieved' : 'open' }));
        refresh();
      }
      return;
    }
    if (ev.target.closest('[data-add-habit]')) { openHabitForm(null, refresh); return; }
    const eh = ev.target.closest('[data-edit-habit]');
    if (eh) { const h = store.byId('habits', eh.getAttribute('data-edit-habit')); if (h) openHabitForm(h, refresh); return; }
    const ht = ev.target.closest('[data-habit-toggle]');
    if (ht) {
      const id = ht.getAttribute('data-habit-toggle');
      const d = today();
      const existing = store.list('habitLogs').find((l) => l.habitId === id && l.date === d);
      if (existing) await store.remove('habitLogs', existing.id, false);
      else await store.save('habitLogs', { id: uid('hlg'), habitId: id, date: d });
      refresh();
      return;
    }
    if (ev.target.closest('[data-toggle-prayer]')) {
      await store.setSettings({ prayerEnabled: !store.state.settings.prayerEnabled });
      refresh(); return;
    }
    const pr = ev.target.closest('[data-prayer]');
    if (pr) {
      const v = pr.getAttribute('data-prayer');
      const log = Object.assign({}, store.state.settings.prayerLog || {});
      const d = today();
      log[d] = Object.assign({}, log[d] || {}, { [v]: !(log[d] && log[d][v]) });
      await store.setSettings({ prayerLog: log });
      refresh(); return;
    }
    if (ev.target.closest('[data-prayer-times]')) {
      const t = store.state.settings.prayerTimes || {};
      openForm({
        title: 'Prayer times', sub: 'Only used to order your day. Nothing is sent anywhere.',
        values: { fajr: t.fajr || '', dhuhr: t.dhuhr || '', asr: t.asr || '', maghrib: t.maghrib || '', isha: t.isha || '' },
        fields: PRAYERS.map((x) => ({ k: x.v, label: x.l, type: 'time' })),
        onSubmit: async (v) => { await store.setSettings({ prayerTimes: v }); toast('Times saved'); refresh(); }
      });
    }
  });
}
