/* Archi Desk — Focus timer: pomodoro, stopwatch, session log. */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, clock, hours, toast, openSheet, closeSheet, sheetHead, fmtDate, today } from '../ui.js';
import { openForm, projectOptions } from '../forms.js';
import { refresh } from '../app.js';
import * as timer from '../timer.js';

function face() {
  const s = store.state.settings;
  const t = timer.timer;
  const isStopwatch = t.mode === 'stopwatch';
  const left = isStopwatch ? timer.elapsedMs() : timer.remainingMs();
  const shown = clock(left / 1000);
  const planned = Math.round(t.planned / 60000);
  const modeLabel = isStopwatch ? 'Stopwatch' : t.mode === 'focus' ? 'Focus' : t.mode === 'short' ? 'Short break' : 'Long break';
  const refLabel = t.refType === 'task' ? (store.byId('tasks', t.refId) || {}).title : t.refType === 'project' ? model.projectTitle(t.refId) : t.refType === 'skill' ? (store.byId('skills', t.refId) || {}).title : '';
  const p = isStopwatch ? 0 : Math.min(100, Math.round(((t.planned - left) / t.planned) * 100));

  return '<section class="card">' +
    '<div class="timer-face"><div class="timer-mode">' + esc(modeLabel) + (isStopwatch ? '' : ' · ' + planned + ' min') + '</div>' +
    '<div class="timer-clock" id="clockFace">' + shown + '</div>' +
    (refLabel ? '<div class="tiny dim" style="margin-top:4px">' + esc(refLabel) + '</div>' : '<div class="tiny dim" style="margin-top:4px">Nothing linked. Pick a task or a project.</div>') +
    (isStopwatch ? '' : '<div class="bar" style="margin-top:14px"><i style="width:' + p + '%"></i></div>') +
    '</div>' +
    '<div class="timer-actions">' +
      '<button class="btn primary lg" type="button" data-timer="' + (t.running ? 'pause' : 'start') + '">' + icon(t.running ? 'pause' : 'play') + ' ' + (t.running ? 'Pause' : 'Start') + '</button>' +
      '<button class="btn lg" type="button" data-timer="reset">' + icon('reset') + ' Reset</button>' +
      (t.running || timer.elapsedMs() > 20000 ? '<button class="btn lg" type="button" data-timer="stop">Stop &amp; log</button>' : '') +
    '</div>' +
    '<div class="chips" style="justify-content:center;margin-top:14px">' +
      [['focus', 'Focus'], ['short', 'Short break'], ['long', 'Long break'], ['stopwatch', 'Stopwatch']].map(([v, l]) =>
        '<button class="chip' + (t.mode === v ? ' on' : '') + '" type="button" data-mode="' + v + '">' + l + '</button>').join('') +
    '</div>' +
    '<div class="chips" style="justify-content:center;margin-top:8px">' +
      [25, 45, 60, 90].map((n) => '<button class="chip' + (Math.round(t.planned / 60000) === n && t.mode === 'focus' ? ' on' : '') + '" type="button" data-mins="' + n + '">' + n + 'm</button>').join('') +
    '</div>' +
    '<div class="divider"></div>' +
    '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn sm" type="button" data-link-timer="1">Link to a task or project</button>' +
    '<button class="btn sm ghost" type="button" data-route="tasks">Open tasks</button></div>' +
    '</section>';
}

export function render() {
  const s = store.state.settings;
  const t0 = model.startOfTodayMs();
  const todays = store.list('sessions').filter((s2) => (s2.start || 0) >= t0).sort((a, b) => b.start - a.start);
  const week = store.list('sessions').filter((s2) => (s2.start || 0) >= t0 - 6 * 86400000);
  const totalToday = todays.reduce((n, x) => n + (x.minutes || 0), 0);
  const totalWeek = week.reduce((n, x) => n + (x.minutes || 0), 0);
  const byDay = {};
  week.forEach((x) => { const k = fmtDate(new Date(x.start), { dayMonth: true }); byDay[k] = (byDay[k] || 0) + x.minutes; });

  return '<div class="page-head"><p class="eyebrow">Focus</p>' +
    '<h1 class="page-title">Time you actually <em>worked</em></h1>' +
    '<p class="page-sub">' + hours(totalToday) + ' today · ' + hours(totalWeek) + ' this week. A block counts when it is completed or stopped, never before.</p></div>' +
    face() +
    '<section class="grid g3" style="margin:14px 0">' +
      '<div class="stat"><div class="n">' + hours(totalToday) + '</div><div class="l">Today</div></div>' +
      '<div class="stat"><div class="n">' + hours(totalWeek) + '</div><div class="l">This week</div></div>' +
      '<div class="stat"><div class="n">' + todays.length + '</div><div class="l">Blocks today</div></div>' +
    '</section>' +
    '<section class="card"><div class="spread"><h3>Session log</h3><span class="tiny dim">' + store.list('sessions').length + ' total</span></div>' +
      (todays.length ? '<div class="list" style="margin-top:6px">' + todays.map((x) =>
        '<div class="li"><span class="body"><span class="ttl" style="font-size:14px">' + esc(x.label || (x.refType === 'project' ? model.projectTitle(x.refId) : '') || 'Unlinked focus') + '</span>' +
        '<span class="meta"><span>' + esc(new Date(x.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) + '</span>' +
        '<span>·</span><span>' + (x.minutes || 0) + ' min' + (x.planned ? ' of ' + x.planned : '') + '</span>' +
        (x.closedWhileAway ? '<span>· logged while away</span>' : '') + '</span></span></div>').join('') + '</div>'
      : '<div class="empty" style="margin-top:8px">No sessions today yet. Start a block above.</div>') +
    '</section>' +
    '<section class="card" style="margin-top:12px"><h3>Last 7 days</h3>' +
      '<div class="stack" style="margin-top:10px">' + Object.keys(byDay).map((k) =>
        '<div><div class="kv tiny"><span>' + esc(k) + '</span><span class="dim">' + hours(byDay[k]) + '</span></div>' +
        '<div class="bar" style="margin-top:4px"><i style="width:' + Math.min(100, (byDay[k] / Math.max(60, ...Object.values(byDay))) * 100) + '%"></i></div></div>').join('') +
      '</div>' +
      (Object.keys(byDay).length ? '' : '<p class="tiny dim">No sessions logged in the last week.</p>') +
    '</section>';
}

export function mount() {
  const view = document.getElementById('view');
  const paint = () => {
    const faceEl = document.getElementById('clockFace');
    if (!faceEl) return;
    const t = timer.timer;
    const left = t.mode === 'stopwatch' ? timer.elapsedMs() : timer.remainingMs();
    faceEl.textContent = clock(left / 1000);
  };
  timer.onChange(paint);
  view.addEventListener('click', async (ev) => {
    const b = ev.target.closest('[data-timer]');
    if (b) {
      const a = b.getAttribute('data-timer');
      if (a === 'start') timer.start();
      else if (a === 'pause') timer.pause();
      else if (a === 'reset') timer.reset();
      else if (a === 'stop') { const m = await timer.stopAndLog(); toast(m ? m + ' minutes logged' : 'Nothing to log yet'); refresh(); }
      refresh();
      return;
    }
    const md = ev.target.closest('[data-mode]');
    if (md) { timer.configure({ mode: md.getAttribute('data-mode') }); refresh(); return; }
    const mi = ev.target.closest('[data-mins]');
    if (mi) { timer.configure({ mode: 'focus', minutes: Number(mi.getAttribute('data-mins')) }); refresh(); return; }
    if (ev.target.closest('[data-link-timer]')) {
      const tasks = model.openTasks().slice(0, 40);
      openSheet(sheetHead('Link this block', 'The session is logged against whatever you pick.') +
        '<div class="stack">' +
        '<div class="sec-title" style="margin:0">Tasks</div>' +
        (tasks.length ? tasks.map((t) => '<button class="btn block" style="justify-content:flex-start" type="button" data-pick-task="' + t.id + '">' + esc(t.title) + '</button>').join('') : '<p class="tiny dim">No open tasks.</p>') +
        '<div class="sec-title" style="margin:8px 0 0">Projects</div>' +
        store.list('projects').filter((p) => p.status === 'active').map((p) => '<button class="btn block" style="justify-content:flex-start" type="button" data-pick-project="' + p.id + '">' + esc(p.title) + '</button>').join('') +
        '</div>');
      return;
    }
    const pt = ev.target.closest('[data-pick-task]');
    if (pt) {
      const t = store.byId('tasks', pt.getAttribute('data-pick-task'));
      timer.configure({ mode: 'focus', minutes: store.state.settings.focusPreset, refId: t.id, refType: 'task', label: t.title });
      closeSheet(); refresh(); return;
    }
    const pp = ev.target.closest('[data-pick-project]');
    if (pp) {
      const p = store.byId('projects', pp.getAttribute('data-pick-project'));
      timer.configure({ mode: 'focus', minutes: store.state.settings.focusPreset, refId: p.id, refType: 'project', label: p.title });
      closeSheet(); refresh(); return;
    }
  });
  paint();
}
