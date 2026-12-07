/* Archi Desk — in-memory dataset with write-through to IndexedDB. */
import * as db from './db.js';

export const TABLES = ['projects', 'phases', 'tasks', 'critiques', 'lessons', 'skills', 'practice', 'reading', 'events', 'goals', 'habits', 'habitLogs', 'sessions', 'submissions', 'theory', 'language', 'portfolio', 'reviews'];

export const state = {
  settings: { ...db.DEFAULT_SETTINGS },
  route: 'home',
  param: '',
  ready: false,
  filters: {},
  timer: { mode: 'focus', running: false, endsAt: 0, remaining: 0, startedAt: 0, refId: '', refType: '', label: '' },
  bootError: null
};

TABLES.forEach((t) => { state[t] = []; });

const subs = [];
export function subscribe(fn) { subs.push(fn); return () => { const i = subs.indexOf(fn); if (i >= 0) subs.splice(i, 1); }; }
export function emit(what) { subs.forEach((f) => { try { f(what); } catch (e) { console.error(e); } }); }

export async function load() {
  await db.openDB();
  state.settings = await db.getSettings();
  for (const t of TABLES) state[t] = await db.all(t);
  // repair records written by earlier builds: projects must carry a status or filters skip them
  for (const p of state.projects) {
    if (!p.status) { p.status = 'active'; try { await db.put('projects', p); } catch (e) {} }
    if (typeof p.manualProgress !== 'number' || !isFinite(p.manualProgress)) p.manualProgress = null;
  }
  state.ready = true;
  emit('load');
}

export const exportAll = db.exportAll;
export function list(table) { return state[table] || []; }

export function byId(table, id) { return (state[table] || []).find((r) => r.id === id) || null; }

export async function save(table, obj, opts = {}) {
  if (!obj.id) obj.id = db.uid(table.slice(0, 3));
  obj.updatedAt = Date.now();
  await db.put(table, obj);
  const arr = state[table];
  const i = arr.findIndex((r) => r.id === obj.id);
  if (i >= 0) arr[i] = obj; else arr.push(obj);
  if (!opts.quiet) emit('save:' + table);
  return obj;
}

export async function saveMany(table, objs) {
  await db.bulkPut(table, objs);
  objs.forEach((o) => {
    const arr = state[table];
    const i = arr.findIndex((r) => r.id === o.id);
    if (i >= 0) arr[i] = o; else arr.push(o);
  });
  emit('save:' + table);
}

export async function remove(table, id, cascade = true) {
  await db.del(table, id);
  state[table] = state[table].filter((r) => r.id !== id);
  if (cascade) {
    if (table === 'projects') {
      for (const t of ['tasks', 'critiques', 'phases', 'submissions', 'portfolio']) {
        const gone = state[t].filter((r) => r.projectId === id).map((r) => r.id);
        for (const g of gone) { await db.del(t, g); }
        state[t] = state[t].filter((r) => r.projectId !== id);
      }
      state.events = state.events.map((e) => (e.projectId === id ? { ...e, projectId: '' } : e));
      await db.bulkPut('events', state.events.filter((e) => e.projectId === ''));
    }
    if (table === 'skills') {
      const gone = state.practice.filter((p) => p.skillId === id).map((p) => p.id);
      for (const g of gone) await db.del('practice', g);
      state.practice = state.practice.filter((p) => p.skillId !== id);
    }
    if (table === 'habits') {
      const gone = state.habitLogs.filter((l) => l.habitId === id).map((l) => l.id);
      for (const g of gone) await db.del('habitLogs', g);
      state.habitLogs = state.habitLogs.filter((l) => l.habitId !== id);
    }
  }
  emit('remove:' + table);
}

export async function setSettings(patch) {
  state.settings = await db.saveSettings(patch);
  emit('settings');
  return state.settings;
}

export function t(key, fallback) {
  const lang = state.settings.lang || 'en';
  const pack = STRINGS[lang] || STRINGS.en;
  return (pack && pack[key]) || STRINGS.en[key] || fallback || key;
}

export const STRINGS = {
  en: {
    'nav.home': 'Home', 'nav.projects': 'Projects', 'nav.calendar': 'Calendar', 'nav.skills': 'Skills', 'nav.progress': 'Progress',
    'nav.tasks': 'Tasks', 'nav.critiques': 'Critiques', 'nav.reading': 'Reading', 'nav.theory': 'Theory', 'nav.language': 'Language',
    'nav.portfolio': 'Portfolio', 'nav.focus': 'Focus timer', 'nav.goals': 'Goals & habits', 'nav.submissions': 'Submissions',
    'nav.archive': 'Archive', 'nav.settings': 'Settings', 'nav.backup': 'Backup & data', 'nav.onboarding': 'Welcome',
    'group.work': 'Work', 'group.study': 'Study', 'group.grow': 'Growth', 'group.system': 'System',
    'app.localNote': 'Everything stays on this device.',
    'home.greet.morning': 'Good morning', 'home.greet.afternoon': 'Good afternoon', 'home.greet.evening': 'Good evening',
    'home.startDay': 'Start my day', 'home.nextDeadline': 'Next deadline', 'home.today': "Today's tasks",
    'home.noTasks': 'Nothing scheduled for today.', 'home.addTask': 'Add a task', 'home.workload': 'Workload',
    'home.stats': 'Today', 'home.focus': 'Focus', 'home.done': 'Done', 'home.left': 'Left', 'home.streak': 'Streak', 'home.of': 'of', 'home.openLbl': 'open', 'home.est': 'estimated',
    'home.week': 'This week', 'home.none': 'Nothing due yet. Add a project or a deadline to begin.',
    'home.dayStarted': 'Day started', 'home.begin': 'Begin the first task', 'home.endDay': 'Close the day',
    'common.openBtn': 'Open', 'common.save': 'Save', 'common.cancel': 'Cancel', 'common.delete': 'Delete', 'common.edit': 'Edit', 'common.add': 'Add',
    'common.close': 'Close', 'common.back': 'Back', 'common.title': 'Title', 'common.notes': 'Notes', 'common.date': 'Date',
    'common.due': 'Due', 'common.status': 'Status', 'common.priority': 'Priority', 'common.category': 'Category',
    'common.project': 'Project', 'common.none': 'None', 'common.open': 'Open', 'common.done': 'Done', 'common.empty': 'Nothing here yet.',
    'common.optional': 'optional', 'common.required': 'Required', 'common.saved': 'Saved', 'common.deleted': 'Deleted',
    'common.minutes': 'min', 'common.hours': 'hours', 'common.today': 'Today', 'common.week': 'Week', 'common.month': 'Month',
    'common.overdue': 'Overdue', 'common.all': 'All', 'common.search': 'Search', 'common.confirm': 'Are you sure?'
  },
  ar: {
    'nav.home': 'الرئيسية', 'nav.projects': 'المشاريع', 'nav.calendar': 'التقويم', 'nav.skills': 'المهارات', 'nav.progress': 'التقدّم',
    'nav.tasks': 'المهام', 'nav.critiques': 'الملاحظات', 'nav.reading': 'القراءة', 'nav.theory': 'النظري', 'nav.language': 'اللغة',
    'nav.portfolio': 'البورتفوليو', 'nav.focus': 'مؤقّت التركيز', 'nav.goals': 'الأهداف والعادات', 'nav.submissions': 'التسليمات',
    'nav.archive': 'الأرشيف', 'nav.settings': 'الإعدادات', 'nav.backup': 'النسخ والبيانات', 'nav.onboarding': 'مرحبًا',
    'group.work': 'العمل', 'group.study': 'الدراسة', 'group.grow': 'التطوّر', 'group.system': 'النظام',
    'app.localNote': 'كل شيء يبقى على هذا الجهاز.',
    'home.greet.morning': 'صباح الخير', 'home.greet.afternoon': 'نهارك سعيد', 'home.greet.evening': 'مساء الخير',
    'home.startDay': 'ابدأ يومي', 'home.nextDeadline': 'أقرب تسليم', 'home.today': 'مهام اليوم',
    'home.noTasks': 'لا شيء مجدول اليوم.', 'home.addTask': 'أضف مهمة', 'home.workload': 'حجم العمل',
    'home.stats': 'اليوم', 'home.focus': 'تركيز', 'home.done': 'مكتمل', 'home.left': 'متبقٍ', 'home.streak': 'السلسلة', 'home.of': 'من', 'home.openLbl': 'مفتوحة', 'home.est': 'تقديرية',
    'home.week': 'هذا الأسبوع', 'home.none': 'لا شيء مستحق بعد. أضف مشروعًا أو موعدًا للبدء.',
    'home.dayStarted': 'بدأ اليوم', 'home.begin': 'ابدأ بالمهمة الأولى', 'home.endDay': 'أنهِ اليوم',
    'common.openBtn': 'افتح', 'common.save': 'حفظ', 'common.cancel': 'إلغاء', 'common.delete': 'حذف', 'common.edit': 'تعديل', 'common.add': 'إضافة',
    'common.close': 'إغلاق', 'common.back': 'رجوع', 'common.title': 'العنوان', 'common.notes': 'ملاحظات', 'common.date': 'التاريخ',
    'common.due': 'الاستحقاق', 'common.status': 'الحالة', 'common.priority': 'الأولوية', 'common.category': 'الفئة',
    'common.project': 'المشروع', 'common.none': 'بدون', 'common.open': 'مفتوح', 'common.done': 'منجز', 'common.empty': 'لا شيء بعد.',
    'common.optional': 'اختياري', 'common.required': 'مطلوب', 'common.saved': 'تم الحفظ', 'common.deleted': 'تم الحذف',
    'common.minutes': 'دقيقة', 'common.hours': 'ساعات', 'common.today': 'اليوم', 'common.week': 'الأسبوع', 'common.month': 'الشهر',
    'common.overdue': 'متأخر', 'common.all': 'الكل', 'common.search': 'بحث', 'common.confirm': 'هل أنت متأكد؟'
  }
};
