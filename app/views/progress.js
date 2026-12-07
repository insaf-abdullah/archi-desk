/* Archi Desk — Progress: honest metrics and a monthly review. */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, today, fmtDate, pct, hours, toast, monthName, addDays, uid, ratio } from '../ui.js';
import { openForm } from '../forms.js';
import { refresh } from '../app.js';

function monthRange(p) {
  const [y, m] = p.split('-').map(Number);
  const start = new Date(y, m - 1, 1).getTime();
  const end = new Date(y, m, 1).getTime();
  return { start, end };
}

export function render() {
  const p = today().slice(0, 7);
  const { start, end } = monthRange(p);
  const tasks = store.list('tasks');
  const doneTasks = tasks.filter((t) => t.status === 'done');
  const overdue = model.overdueTasks().length;
  const sessions = store.list('sessions').filter((s) => (s.start || 0) >= start && (s.start || 0) < end);
  const focusMin = sessions.reduce((n, s) => n + (s.minutes || 0), 0);
  const practiceMin = store.list('practice').filter((x) => (x.date || '') >= p + '-01').reduce((n, x) => n + (x.minutes || 0), 0);
  const projects = store.list('projects').filter((x) => x.status !== 'archived');
  const avgProject = projects.length ? Math.round(projects.reduce((n, x) => n + model.projectProgress(x).pct, 0) / projects.length) : 0;
  const goals = store.list('goals').filter((g) => g.period === p);
  const goalPct = goals.length ? pct(goals.reduce((n, g) => n + Math.min(g.current || 0, g.target), 0), goals.reduce((n, g) => n + g.target, 0)) : 0;
  const crits = store.list('critiques');
  const actions = crits.flatMap((c) => c.actions || []);
  const actionsDone = actions.filter((a) => a.status === 'done').length;
  const readingDone = store.list('reading').filter((r) => r.status === 'done').length;
  const pfReady = store.list('portfolio').filter((x) => x.status === 'ready').length;

  const days = Array.from({ length: 14 }, (_, i) => addDays(today(), i - 13));
  const byDay = days.map((d) => {
    const t0 = new Date(d + 'T00:00:00').getTime();
    const f = store.list('sessions').filter((s) => (s.start || 0) >= t0 && (s.start || 0) < t0 + 86400000).reduce((n, s) => n + (s.minutes || 0), 0);
    const dn = tasks.filter((t) => t.status === 'done' && t.doneAt && new Date(t.doneAt).toDateString() === new Date(t0).toDateString()).length;
    return { d, f, dn };
  });
  const maxF = Math.max(60, ...byDay.map((x) => x.f));
  const reviews = store.list('reviews').sort((a, b) => (b.period || '').localeCompare(a.period || '')).slice(0, 3);

  return '<div class="page-head"><p class="eyebrow">Progress</p>' +
    '<h1 class="page-title">' + esc(monthName(Number(p.slice(5, 7)) - 1, store.state.settings.lang)) + ', <em>in numbers</em></h1>' +
    '<p class="page-sub">Everything below is counted from records you made. No scores, no comparisons, no invented averages.</p></div>' +
    '<section class="grid g4">' +
      '<div class="stat"><div class="n">' + doneTasks.length + '</div><div class="l">Tasks done</div></div>' +
      '<div class="stat' + (overdue ? ' warn' : '') + '"><div class="n">' + overdue + '</div><div class="l">Overdue</div></div>' +
      '<div class="stat"><div class="n">' + hours(focusMin) + '</div><div class="l">Focus this month</div></div>' +
      '<div class="stat"><div class="n">' + hours(practiceMin) + '</div><div class="l">Skill practice</div></div>' +
    '</section>' +
    '<section class="grid g4" style="margin-top:10px">' +
      '<div class="stat"><div class="n">' + avgProject + '%</div><div class="l">Average project</div></div>' +
      '<div class="stat"><div class="n">' + goalPct + '%</div><div class="l">Goals</div></div>' +
      '<div class="stat"><div class="n">' + ratio(actionsDone, actions.length) + '</div><div class="l">Corrections closed</div></div>' +
      '<div class="stat"><div class="n">' + readingDone + '</div><div class="l">Texts finished</div></div>' +
    '</section>' +
    '<section class="card" style="margin-top:14px"><h3>Focus, last 14 days</h3>' +
      '<div style="display:flex;align-items:flex-end;gap:3px;height:90px;margin-top:12px">' + byDay.map((x) =>
        '<div title="' + esc(fmtDate(x.d)) + ': ' + x.f + ' min" style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%">' +
        '<i style="display:block;height:' + Math.max(2, Math.round((x.f / maxF) * 100)) + '%;background:' + (x.f ? 'var(--ink)' : 'var(--sand)') + ';border-radius:3px 3px 0 0"></i></div>').join('') + '</div>' +
      '<div class="kv tiny dim" style="margin-top:6px"><span>' + esc(fmtDate(days[0], { dayMonth: true })) + '</span><span>' + esc(fmtDate(days[13], { dayMonth: true })) + '</span></div>' +
    '</section>' +
    '<section class="card" style="margin-top:12px"><div class="spread"><h3>Monthly review</h3>' +
      '<button class="btn sm" type="button" data-new-review="1">' + icon('plus') + ' Write review</button></div>' +
      '<p class="tiny dim" style="margin:4px 0 8px">Six questions, five minutes, once a month. It is the only thing that turns numbers into decisions.</p>' +
      (reviews.length ? reviews.map((r) => '<div style="padding:9px 0;border-top:1px solid var(--line2)"><div class="kv"><span style="font-weight:600">' + esc(r.period) + '</span>' +
        '<span class="tiny dim">' + esc(fmtDate(new Date(r.createdAt).toISOString().slice(0, 10))) + '</span></div>' +
        (r.whatDone ? '<div class="tiny muted" style="margin-top:3px">' + esc(r.whatDone.slice(0, 140)) + '</div>' : '') + '</div>').join('')
        : '<p class="tiny dim">No reviews yet.</p>') +
    '</section>' +
    '<section class="card" style="margin-top:12px"><h3>Portfolio readiness</h3>' +
      '<p class="muted tiny" style="margin:4px 0 8px">' + pfReady + ' of ' + projects.length + ' projects ready for review.</p>' +
      '<div class="bar"><i style="width:' + pct(pfReady, Math.max(1, projects.length)) + '%"></i></div>' +
      '<button class="btn sm" type="button" data-route="portfolio" style="margin-top:10px">Open portfolio</button></section>';
}

export function mount() {
  const view = document.getElementById('view');
  view.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-new-review]')) {
      openForm({
        title: 'Monthly review', sub: 'Answer what you know. Blank answers are fine.',
        values: { period: today().slice(0, 7), whatDone: '', delayed: '', progressed: '', skills: '', goals: '', change: '' },
        fields: [
          { k: 'period', label: 'Month', type: 'text', required: true },
          { k: 'whatDone', label: 'What was accomplished?', type: 'textarea', rows: 2 },
          { k: 'delayed', label: 'What was delayed, and why?', type: 'textarea', rows: 2 },
          { k: 'progressed', label: 'Which projects moved?', type: 'textarea', rows: 2 },
          { k: 'skills', label: 'Which skills got the most attention?', type: 'textarea', rows: 2 },
          { k: 'goals', label: 'Which goals were achieved?', type: 'textarea', rows: 2 },
          { k: 'change', label: 'What changes next month?', type: 'textarea', rows: 2 }
        ],
        onSubmit: async (v) => { await store.save('reviews', { id: uid('rev'), createdAt: Date.now(), ...v }); toast('Review saved'); refresh(); }
      });
    }
  });
}
