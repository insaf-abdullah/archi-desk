/* Archi Desk — local database. IndexedDB, no dependencies, no network. */
const DB_NAME = 'archidesk';
const DB_VER = 1;

export const STORES = {
  settings: { key: 'id', idx: [] },
  projects: { key: 'id', idx: [['status', 'status'], ['due', 'due']] },
  phases: { key: 'id', idx: [['projectId', 'projectId'], ['order', 'order']] },
  tasks: { key: 'id', idx: [['due', 'due'], ['projectId', 'projectId'], ['status', 'status'], ['doneAt', 'doneAt']] },
  critiques: { key: 'id', idx: [['projectId', 'projectId'], ['date', 'date']] },
  lessons: { key: 'id', idx: [['date', 'date']] },
  skills: { key: 'id', idx: [['category', 'category']] },
  practice: { key: 'id', idx: [['skillId', 'skillId'], ['date', 'date']] },
  reading: { key: 'id', idx: [['status', 'status'], ['category', 'category']] },
  events: { key: 'id', idx: [['date', 'date'], ['type', 'type'], ['projectId', 'projectId']] },
  goals: { key: 'id', idx: [['period', 'period'], ['category', 'category']] },
  habits: { key: 'id', idx: [] },
  habitLogs: { key: 'id', idx: [['habitId', 'habitId'], ['date', 'date']] },
  sessions: { key: 'id', idx: [['start', 'start'], ['kind', 'kind'], ['refId', 'refId']] },
  submissions: { key: 'id', idx: [['projectId', 'projectId'], ['due', 'due'], ['status', 'status']] },
  theory: { key: 'id', idx: [['area', 'area'], ['status', 'status']] },
  language: { key: 'id', idx: [['date', 'date'], ['lang', 'lang']] },
  portfolio: { key: 'id', idx: [['projectId', 'projectId']] },
  reviews: { key: 'id', idx: [['period', 'period']] }
};

let _db = null;
let _openPromise = null;

export function openDB() {
  if (_db) return Promise.resolve(_db);
  if (_openPromise) return _openPromise;
  _openPromise = new Promise((resolve, reject) => {
    let req;
    try { req = indexedDB.open(DB_NAME, DB_VER); }
    catch (e) { reject(e); return; }
    req.onupgradeneeded = (ev) => {
      const db = req.result;
      Object.keys(STORES).forEach((name) => {
        const def = STORES[name];
        let os;
        if (!db.objectStoreNames.contains(name)) os = db.createObjectStore(name, { keyPath: def.key });
        else os = req.transaction.objectStore(name);
        def.idx.forEach(([ixName, path]) => {
          if (!os.indexNames.contains(ixName)) os.createIndex(ixName, path, { unique: false });
        });
      });
      const st = req.transaction.objectStore('settings');
      if (!st) return;
      void ev;
    };
    req.onsuccess = () => {
      _db = req.result;
      _db.onversionchange = () => { try { _db.close(); } catch (e) {} _db = null; _openPromise = null; };
      resolve(_db);
    };
    req.onerror = () => { _openPromise = null; reject(req.error); };
    req.onblocked = () => { /* another tab holds an older version */ };
  });
  return _openPromise;
}

function tx(name, mode) {
  return openDB().then((db) => db.transaction(name, mode).objectStore(name));
}
function wrap(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export const uid = (p = 'id') => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export async function get(store, id) { return wrap((await tx(store, 'readonly')).get(id)); }
export async function all(store) { return wrap((await tx(store, 'readonly')).getAll()); }
export async function put(store, obj) {
  if (!obj.id) obj.id = uid(store);
  await wrap((await tx(store, 'readwrite')).put(obj));
  return obj;
}
export async function bulkPut(store, arr) {
  if (!arr.length) return arr;
  const db = await openDB();
  await new Promise((resolve, reject) => {
    const t = db.transaction(store, 'readwrite');
    const os = t.objectStore(store);
    arr.forEach((o) => { if (!o.id) o.id = uid(store); os.put(o); });
    t.oncomplete = resolve;
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
  return arr;
}
export async function del(store, id) { await wrap((await tx(store, 'readwrite')).delete(id)); }
export async function clear(store) { await wrap((await tx(store, 'readwrite')).clear()); }
export async function byIndex(store, index, value) {
  const os = await tx(store, 'readonly');
  return wrap(os.index(index).getAll(value));
}
export async function count(store) {
  return wrap((await tx(store, 'readonly')).count());
}

/* ---- settings ---- */
export const DEFAULT_SETTINGS = {
  id: 'app',
  version: 1,
  name: '',
  onboarded: false,
  lang: 'en',
  theme: 'liwan',
  level: '',
  degree: '',
  university: '',
  academicYear: '',
  term: 'Semester',
  termStart: '',
  termEnd: '',
  workDays: [1, 2, 3, 4, 5],
  workStart: '09:00',
  workEnd: '18:00',
  demoLoaded: false,
  modulesOff: [],
  focusPreset: 25,
  breakShort: 5,
  breakLong: 15,
  cycles: 4,
  prayerEnabled: false,
  prayerTimes: { fajr: '05:00', dhuhr: '12:30', asr: '15:30', maghrib: '17:30', isha: '19:00' },
  prayerLog: {},
  createdAt: null
};

export async function getSettings() {
  const s = await get('settings', 'app');
  return Object.assign({}, DEFAULT_SETTINGS, s || {});
}
export async function saveSettings(patch) {
  const cur = await getSettings();
  const next = Object.assign({}, cur, patch, { id: 'app' });
  await put('settings', next);
  return next;
}

/* ---- backup ---- */
export async function exportAll() {
  const out = { app: 'ArchiDesk', schema: DB_VER, exportedAt: new Date().toISOString(), data: {} };
  for (const name of Object.keys(STORES)) out.data[name] = await all(name);
  return out;
}

export function validateBackup(obj) {
  if (!obj || typeof obj !== 'object') return 'The file is not a JSON object.';
  if (obj.app !== 'ArchiDesk') return 'This file was not made by Archi Desk.';
  if (typeof obj.schema !== 'number') return 'The backup has no schema version.';
  if (obj.schema > DB_VER) return 'This backup comes from a newer version of Archi Desk than this one.';
  if (!obj.data || typeof obj.data !== 'object') return 'The backup has no data section.';
  const unknown = Object.keys(obj.data).filter((k) => !STORES[k]);
  if (unknown.length) return 'The backup contains unknown tables: ' + unknown.join(', ') + '.';
  for (const k of Object.keys(obj.data)) {
    if (!Array.isArray(obj.data[k])) return 'The table "' + k + '" is not a list.';
    for (const rec of obj.data[k]) {
      if (!rec || typeof rec !== 'object' || typeof rec.id !== 'string') return 'A record in "' + k + '" has no id.';
    }
  }
  return null;
}

export async function importAll(obj, mode = 'merge') {
  const err = validateBackup(obj);
  if (err) throw new Error(err);
  const report = { added: 0, replaced: 0, skipped: 0, tables: {} };
  for (const name of Object.keys(obj.data)) {
    const rows = obj.data[name];
    if (!rows.length) continue;
    let existing = [];
    if (mode === 'merge') existing = (await all(name)).map((r) => r.id);
    const have = new Set(existing);
    const toWrite = [];
    rows.forEach((r) => {
      if (have.has(r.id)) { report.skipped++; return; }
      toWrite.push(r); have.add(r.id);
      if (mode === 'replace') report.replaced++; else report.added++;
    });
    await bulkPut(name, toWrite);
    report.tables[name] = toWrite.length;
  }
  return report;
}

export async function wipeAll() {
  for (const name of Object.keys(STORES)) await clear(name);
}
