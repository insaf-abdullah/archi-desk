/* Archi Desk — focus timer engine. Survives navigation and reloads; never fakes a session. */
import * as store from './store.js';
import { toast, uid } from './ui.js';

const KEY = 'archidesk.timer.v1';
const listeners = new Set();

export const timer = {
  mode: 'focus',            // focus | short | long | stopwatch
  running: false,
  endsAt: 0,
  remaining: 25 * 60000,    // ms left while paused
  startedAt: 0,             // ms epoch of the current run segment
  accumulated: 0,           // ms worked in this session before the current segment
  planned: 25 * 60000,
  refId: '',
  refType: '',
  label: ''
};

let interval = null;

export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit() { listeners.forEach((f) => { try { f(timer); } catch (e) { console.error(e); } }); persist(); }

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(timer)); } catch (e) {}
}

export function restoreTimer() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    Object.assign(timer, saved);
    if (timer.running && timer.mode !== 'stopwatch' && Date.now() >= timer.endsAt) {
      // The countdown ran out while the app was closed: record the planned block.
      finishBlock(true);
      return;
    }
    if (timer.running) startTicking();
  } catch (e) { console.error(e); }
  emit();
}

export function elapsedMs() {
  if (timer.mode === 'stopwatch') return timer.accumulated + (timer.running ? Date.now() - timer.startedAt : 0);
  if (timer.running) return Math.max(0, timer.planned - Math.max(0, timer.endsAt - Date.now()));
  return timer.planned - timer.remaining;
}

export function remainingMs() {
  if (timer.mode === 'stopwatch') return elapsedMs();
  return Math.max(0, timer.remaining - (timer.running ? Date.now() - timer.startedAt : 0));
}

export function configure({ mode = 'focus', minutes, refId = '', refType = '', label = '' }) {
  const s = store.state.settings;
  const mins = minutes || (mode === 'short' ? s.breakShort : mode === 'long' ? s.breakLong : s.focusPreset);
  timer.mode = mode;
  timer.running = false;
  timer.planned = mins * 60000;
  timer.remaining = mins * 60000;
  timer.accumulated = 0;
  timer.startedAt = 0;
  timer.endsAt = 0;
  timer.refId = refId;
  timer.refType = refType;
  timer.label = label;
  stopTicking();
  emit();
}

export function start() {
  if (timer.running) return;
  if (timer.mode !== 'stopwatch' && timer.remaining <= 0) timer.remaining = timer.planned;
  timer.running = true;
  timer.startedAt = Date.now();
  timer.endsAt = Date.now() + (timer.mode === 'stopwatch' ? 0 : timer.remaining);
  startTicking();
  emit();
}

export function pause() {
  if (!timer.running) return;
  if (timer.mode === 'stopwatch') {
    timer.accumulated += Date.now() - timer.startedAt;
  } else {
    timer.remaining = Math.max(0, timer.endsAt - Date.now());
  }
  timer.running = false;
  timer.startedAt = 0;
  timer.endsAt = 0;
  stopTicking();
  emit();
}

export function toggle() { timer.running ? pause() : start(); }

export function reset() {
  timer.running = false;
  timer.accumulated = 0;
  timer.startedAt = 0;
  timer.endsAt = 0;
  timer.remaining = timer.planned;
  stopTicking();
  emit();
}

function startTicking() {
  stopTicking();
  interval = setInterval(tick, 1000);
}
function stopTicking() {
  if (interval) { clearInterval(interval); interval = null; }
}

function tick() {
  if (timer.running && timer.mode !== 'stopwatch' && Date.now() >= timer.endsAt) {
    finishBlock(false);
    return;
  }
  emit();
}

async function finishBlock(whileClosed) {
  const plannedMin = Math.round(timer.planned / 60000);
  const workedMin = Math.max(1, Math.round((timer.planned) / 60000));
  const s = store.state.settings;
  if (timer.mode === 'focus' || timer.mode === 'stopwatch') {
    await store.save('sessions', {
      id: uid('ses'),
      start: timer.startedAt || Date.now() - timer.planned,
      end: Date.now(),
      minutes: timer.mode === 'stopwatch' ? Math.max(1, Math.round(elapsedMs() / 60000)) : workedMin,
      planned: plannedMin,
      kind: timer.mode,
      refId: timer.refId,
      refType: timer.refType,
      label: timer.label,
      closedWhileAway: !!whileClosed
    });
  }
  timer.running = false;
  timer.startedAt = 0;
  timer.endsAt = 0;
  timer.accumulated = 0;
  const nextMode = timer.mode === 'focus' ? 'short' : 'focus';
  const mins = nextMode === 'short' ? s.breakShort : s.focusPreset;
  timer.mode = nextMode;
  timer.planned = mins * 60000;
  timer.remaining = mins * 60000;
  stopTicking();
  emit();
  toast(whileClosed ? 'A focus block finished while you were away. It is logged.' : 'Block complete. Take the break.');
  try { if (navigator.vibrate) navigator.vibrate([120, 80, 120]); } catch (e) {}
}

export async function stopAndLog() {
  const worked = elapsedMs();
  if (worked < 20000) { reset(); return 0; }
  const mins = Math.max(1, Math.round(worked / 60000));
  await store.save('sessions', {
    id: uid('ses'),
    start: timer.startedAt ? timer.startedAt - timer.accumulated : Date.now() - worked,
    end: Date.now(),
    minutes: mins,
    planned: Math.round(timer.planned / 60000),
    kind: timer.mode === 'stopwatch' ? 'stopwatch' : timer.mode,
    refId: timer.refId,
    refType: timer.refType,
    label: timer.label
  });
  reset();
  return mins;
}

export function summaryToday() {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  const t0 = d.getTime();
  const rows = store.list('sessions').filter((s) => (s.start || 0) >= t0);
  return rows.reduce((n, s) => n + (s.minutes || 0), 0);
}
