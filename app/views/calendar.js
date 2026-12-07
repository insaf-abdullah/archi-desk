/* Archi Desk — Calendar: month, week, day and agenda views. */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, today, ymd, fmtDate, monthName, weekdayShort, monthMatrix, parseYmd, toast, openSheet, closeSheet, sheetHead, confirmSheet, addDays, relativeDay } from '../ui.js';
import { openEventForm } from '../parts.js';
import { refresh } from '../app.js';

const VIEWS = [{ v: 'month', l: 'Month' }, { v: 'week', l: 'Week' }, { v: 'day', l: 'Day' }, { v: 'agenda', l: 'Agenda' }];

function calState() {
  store.state.filters.cal = store.state.filters.cal || {};
  const c = store.state.filters.cal;
  if (!c.view) c.view = 'month';
  if (!c.ym) c.ym = today().slice(0, 7);
  if (!c.day) c.day = today();
  return c;
}

function eventsOn(date) {
  const out = [];
  store.list('events').forEach((e) => {
    if (e.date === date) out.push(e);
    if (e.repeat && e.repeat !== 'none' && e.date && e.date < date) {
      const step = e.repeat === 'weekly' ? 7 : e.repeat === 'biweekly' ? 14 : 0;
      if (step) {
        const diff = Math.round((parseYmd(date) - parseYmd(e.date)) / 86400000);
        if (diff > 0 && diff % step === 0) out.push(Object.assign({}, e, { id: e.id, virtual: true }));
      } else if (e.repeat === 'monthly') {
        const a = parseYmd(e.date), b = parseYmd(date);
        if (b.getDate() === a.getDate() && b > a) out.push(Object.assign({}, e, { virtual: true }));
      }
    }
  });
  store.list('submissions').forEach((s) => { if (s.due === date) out.push({ id: s.id, title: s.title, type: 'submission', date, projectId: s.projectId, virtual: true, fromSub: true }); });
  store.list('tasks').forEach((t) => { if (t.due === date && t.status !== 'done') out.push({ id: t.id, title: t.title, type: 'task', date, projectId: t.projectId, virtual: true, fromTask: true }); });
  return out.sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'));
}

function dayCell(d, c, sel) {
  const iso = ymd(d);
  const evs = eventsOn(iso);
  const inMonth = iso.slice(0, 7) === c.ym;
  const dots = evs.slice(0, 3).map((e) => '<i' + (e.type === 'critique' ? ' class="c"' : '') + '></i>').join('');
  return '<button class="cal-d' + (inMonth ? '' : ' off') + (iso === today() ? ' today' : '') + (iso === sel ? ' sel' : '') + '" type="button" data-cday="' + iso + '" aria-label="' + esc(fmtDate(iso, { long: true })) + '">' +
    d.getDate() + (dots ? '<span class="dots">' + dots + '</span>' : '') + '</button>';
}

export function render() {
  const c = calState();
  const [y, m] = c.ym.split('-').map(Number);
  const monthEvents = store.list('events').filter((e) => (e.date || '').slice(0, 7) === c.ym);
  const subs = store.list('submissions').filter((s) => (s.due || '').slice(0, 7) === c.ym);
  const tk = store.list('tasks').filter((t) => (t.due || '').slice(0, 7) === c.ym && t.status !== 'done');
  const head = '<div class="page-head"><p class="eyebrow">Calendar</p>' +
    '<h1 class="page-title">Deadlines, crits, <em>everything dated</em></h1>' +
    '<p class="page-sub">' + (monthEvents.length + subs.length + tk.length) + ' items this month: events, submissions and open task deadlines.</p></div>' +
    '<div class="pill-row" style="margin-bottom:12px">' + VIEWS.map((v) =>
      '<button class="chip' + (c.view === v.v ? ' on' : '') + '" type="button" data-cview="' + v.v + '">' + v.l + '</button>').join('') + '</div>';

  if (c.view === 'month') {
    const cells = monthMatrix(y, m - 1);
    return head +
      '<section class="card">' +
        '<div class="cal-head"><button class="icon-btn" type="button" data-cnav="-1" aria-label="Previous month">' + icon('chevronL') + '</button>' +
        '<div class="m">' + esc(monthName(m - 1, store.state.settings.lang)) + ' ' + y + '</div>' +
        '<button class="icon-btn" type="button" data-cnav="1" aria-label="Next month">' + icon('chevronR') + '</button></div>' +
        '<div class="cal-grid">' + [1, 2, 3, 4, 5, 6, 0].map((d) => '<div class="cal-wd">' + esc(weekdayShort(new Date(2024, 0, 7 + d), store.state.settings.lang).slice(0, 3)) + '</div>').join('') +
          cells.map((d) => dayCell(d, c, c.day)).join('') + '</div>' +
        '<div class="legend"><span><i></i> Deadline, crit, exam</span><span><i class="c"></i> Critique</span></div>' +
      '</section>' +
      '<section class="card" style="margin-top:12px"><div class="spread"><h3>' + esc(fmtDate(c.day, { long: true })) + '</h3>' +
        '<button class="btn sm ghost" type="button" data-add-event="' + c.day + '">' + icon('plus') + ' Event</button></div>' +
        dayList(c.day) + '</section>';
  }

  if (c.view === 'week') {
    const start = addDays(c.day, -((parseYmd(c.day).getDay() + 6) % 7));
    const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
    return head + '<section class="card"><div class="cal-head"><button class="icon-btn" type="button" data-cnav="-7">' + icon('chevronL') + '</button>' +
      '<div class="m">' + esc(fmtDate(days[0], { dayMonth: true })) + ' – ' + esc(fmtDate(days[6], { dayMonth: true })) + '</div>' +
      '<button class="icon-btn" type="button" data-cnav="7">' + icon('chevronR') + '</button></div>' +
      '<div class="stack">' + days.map((d) => {
        const evs = eventsOn(d);
        return '<div><div class="sec-title" style="margin:6px 0 4px">' + esc(fmtDate(d, { long: true })) + (d === today() ? ' · today' : '') + '</div>' +
          (evs.length ? evs.map((e) => '<div class="li"><span class="body"><span class="ttl" style="font-size:13.5px">' + esc(e.title) + '</span>' +
            '<span class="meta"><span class="tag ' + (e.fromTask ? 'task' : e.fromSub ? 'sub' : 'ev') + '">' + esc(model.typeLabel(e.type)) + '</span>' + (e.time ? '<span>· ' + esc(e.time) + '</span>' : '') + '</span></span></div>').join('') : '<p class="tiny dim" style="margin:2px 0 6px">—</p>') +
          '</div>';
      }).join('') + '</div></section>';
  }

  if (c.view === 'day') {
    return head + '<section class="card"><div class="cal-head"><button class="icon-btn" type="button" data-cnav="-1">' + icon('chevronL') + '</button>' +
      '<div class="m">' + esc(fmtDate(c.day, { long: true })) + '</div>' +
      '<button class="icon-btn" type="button" data-cnav="1">' + icon('chevronR') + '</button></div>' +
      '<div class="row" style="margin-bottom:10px"><button class="btn sm" type="button" data-add-event="' + c.day + '">' + icon('plus') + ' Event</button>' +
      '<button class="btn sm ghost" type="button" data-gotoday="1">Today</button></div>' +
      dayList(c.day) + '</section>';
  }

  const up = model.deadlines().filter((d) => d.due >= today()).slice(0, 20);
  return head + '<section class="card"><h3>Agenda</h3>' +
    (up.length ? '<div class="list" style="margin-top:6px">' + up.map((d) => '<div class="li"><span class="body">' +
      '<span class="ttl">' + esc(d.title) + '</span><span class="meta"><span>' + esc(fmtDate(d.due, { long: true })) + '</span><span>·</span><span>' + esc(relativeDay(d.due)) + '</span>' +
      (d.course ? '<span>·</span><span>' + esc(d.course) + '</span>' : '') + '</span></span>' +
      '<span class="chip ' + (model.urgencyOf(d.due).level === 'hot' ? 'terra' : 'sand') + '">' + esc(model.typeLabel(d.kind)) + '</span></div>').join('') + '</div>'
      : '<div class="empty" style="margin-top:8px">Nothing dated ahead. Add an event or a submission.</div>') + '</section>';
}

function dayList(date) {
  const evs = eventsOn(date);
  if (!evs.length) return '<div class="empty" style="margin-top:8px">Nothing on this day.</div>';
  return '<div class="list">' + evs.map((e) =>
    '<div class="li"><span class="body"><span class="ttl">' + esc(e.title) + '</span>' +
    '<span class="meta"><span>' + esc(model.typeLabel(e.type)) + '</span>' + (e.time ? '<span>· ' + esc(e.time) + '</span>' : '') +
    (e.projectId ? '<span>· ' + esc(model.projectTitle(e.projectId)) + '</span>' : '') + (e.virtual ? '<span>· recurring</span>' : '') + '</span></span>' +
    (e.virtual ? '' : '<span class="act"><button class="mini-btn" type="button" data-edit-event="' + e.id + '">' + icon('edit') + '</button></span>') + '</div>').join('') + '</div>';
}

export function mount() {
  const view = document.getElementById('view');
  view.addEventListener('click', (ev) => {
    const cv = ev.target.closest('[data-cview]');
    if (cv) { calState().view = cv.getAttribute('data-cview'); refresh(); return; }
    const cn = ev.target.closest('[data-cnav]');
    if (cn) {
      const c = calState();
      const step = Number(cn.getAttribute('data-cnav'));
      if (c.view === 'month') {
        const [y, m] = c.ym.split('-').map(Number);
        const d = new Date(y, m - 1 + (step > 0 ? 1 : -1), 1);
        c.ym = ymd(d).slice(0, 7);
      } else {
        c.day = addDays(c.day, step);
        c.ym = c.day.slice(0, 7);
      }
      refresh(); return;
    }
    const cd = ev.target.closest('[data-cday]');
    if (cd) { const c = calState(); c.day = cd.getAttribute('data-cday'); c.ym = c.day.slice(0, 7); refresh(); return; }
    if (ev.target.closest('[data-gotoday]')) { const c = calState(); c.day = today(); c.ym = today().slice(0, 7); refresh(); return; }
    const ae = ev.target.closest('[data-add-event]');
    if (ae) { openEventForm(null, { date: ae.getAttribute('data-add-event') }, refresh); return; }
    const ee = ev.target.closest('[data-edit-event]');
    if (ee) {
      const e = store.byId('events', ee.getAttribute('data-edit-event'));
      if (e) openSheet(sheetHead('Event') + '<p class="muted tiny">' + esc(e.title) + '</p>' +
        '<div class="stack"><button class="btn block" type="button" id="edEv">Edit</button><button class="btn block danger" type="button" id="delEv">Delete</button></div>');
      const ed = document.getElementById('edEv'), dl = document.getElementById('delEv');
      if (ed) ed.addEventListener('click', () => { closeSheet(); openEventForm(e, {}, refresh); });
      if (dl) dl.addEventListener('click', () => { closeSheet(); confirmSheet('Delete event?', 'It is removed from the calendar.', 'Delete', async () => { await store.remove('events', e.id, false); toast('Deleted'); refresh(); }, true); });
      return;
    }
  });
}
