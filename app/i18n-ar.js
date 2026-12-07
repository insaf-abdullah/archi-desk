/* Archi Desk — Arabic body copy for the module screens.
   The shell (nav, groups, common actions) is translated in store.js.
   This file translates the visible body text of Home, Projects, Tasks, Calendar and Critiques.
   Matching is exact on a trimmed text node, plus a few numeric patterns, so English never leaks
   into a translated screen by accident and untranslated strings simply stay English. */

export const AR = {
  /* ---- home ---- */
  'Next deadline': 'أقرب تسليم',
  'NEXT DEADLINE': 'أقرب تسليم',
  'Done': 'مكتمل',
  'Left': 'متبقٍ',
  'Focus': 'تركيز',
  'Streak': 'السلسلة',
  "Today's tasks": 'مهام اليوم',
  'Start my day': 'ابدأ يومي',
  'End my day': 'أنهِ يومي',
  'Create a project': 'أنشئ مشروعًا',
  'Add': 'إضافة',
  'Nothing scheduled for today.': 'لا شيء مجدول اليوم.',
  'Nothing due yet. Add a project or a deadline to begin.': 'لا شيء مستحق بعد. أضف مشروعًا أو موعدًا للبدء.',
  'This week': 'هذا الأسبوع',
  'Workload': 'حجم العمل',

  /* ---- projects ---- */
  'Projects this term': 'مشاريع الفصل',
  'Active': 'نشط',
  'Paused': 'متوقف',
  'Complete': 'مكتمل',
  'All': 'الكل',
  'New project': 'مشروع جديد',
  'No projects in this filter. Create one to start organising the work.': 'لا مشاريع في هذا التصنيف. أنشئ مشروعًا لتبدأ تنظيم العمل.',
  'Overview': 'نظرة عامة',
  'Phases': 'المراحل',
  'Board': 'اللوحة',
  'Timeline': 'الجدول الزمني',
  'Notes': 'ملاحظات',
  'Next tasks': 'المهام التالية',
  'No open tasks.': 'لا مهام مفتوحة.',
  'Submissions': 'التسليمات',
  'No submission recorded.': 'لا يوجد تسليم مسجّل.',
  'Critiques': 'الملاحظات',
  'No critique recorded yet.': 'لا ملاحظات مسجّلة بعد.',
  'Portfolio': 'البورتفوليو',
  'Not documented yet.': 'لم يُوثّق بعد.',
  'Open portfolio': 'افتح البورتفوليو',
  'Calculated from': 'محسوب من',
  'Manual progress — add tasks to calculate it': 'تقدّم يدوي — أضف مهامًا ليُحسب تلقائيًا',
  'Not started': 'لم تبدأ',
  'In progress': 'قيد العمل',
  'Done': 'منجزة',
  'Phase': 'المرحلة',
  'Add task to phase': 'أضف مهمة إلى المرحلة',
  'Edit phase': 'تعديل المرحلة',
  'Delete phase?': 'حذف المرحلة؟',
  'New phase': 'مرحلة جديدة',
  'Phase name': 'اسم المرحلة',
  'Phase template': 'قالب المراحل',
  'Project title': 'عنوان المشروع',
  'Course': 'المقرر',
  'Project type': 'نوع المشروع',
  'Start date': 'تاريخ البدء',
  'Final due date': 'تاريخ التسليم النهائي',
  'Priority': 'الأولوية',
  'Estimated total hours': 'الساعات التقديرية',
  'Manual progress % (optional)': 'نسبة التقدّم اليدوية (اختياري)',
  'Status': 'الحالة',
  'Notes (optional)': 'ملاحظات (اختياري)',
  'Edit project': 'تعديل المشروع',
  'Delete this project?': 'حذف هذا المشروع؟',
  'Order': 'الترتيب',

  /* ---- tasks ---- */
  'Everything in flight': 'كل ما هو قيد التنفيذ',
  'Today': 'اليوم',
  'Next 7 days': 'الأيام السبعة القادمة',
  'Overdue': 'متأخر',
  'All open': 'كل المفتوح',
  'Completed': 'المكتمل',
  'Nothing here. Add a task, or change the filter.': 'لا شيء هنا. أضف مهمة أو غيّر التصنيف.',
  'Task': 'مهمة',
  'Due (optional)': 'الاستحقاق (اختياري)',
  'Estimate (minutes) (optional)': 'التقدير بالدقائق (اختياري)',
  'Category (optional)': 'التصنيف (اختياري)',
  'Project (optional)': 'المشروع (اختياري)',
  'Mark done': 'أنجزت',
  'Overdue tasks': 'مهام متأخرة',

  /* ---- calendar ---- */
  'Month': 'شهر',
  'Week': 'أسبوع',
  'Day': 'يوم',
  'Agenda': 'الأجندة',
  'Event': 'موعد',
  'Nothing on this day.': 'لا شيء في هذا اليوم.',
  'Nothing dated ahead. Add an event or a submission.': 'لا مواعيد قادمة. أضف موعدًا أو تسليمًا.',
  'Delete event?': 'حذف الموعد؟',
  'It is removed from the calendar.': 'سيُحذف من التقويم.',
  'Review date': 'تاريخ المراجعة',
  'Target date': 'التاريخ المستهدف',
  'Submission': 'تسليم',
  'Project deadline': 'تسليم مشروع',

  /* ---- critiques ---- */
  'What they told you, kept': 'ما قالوه لك، محفوظ',
  'Record a critique': 'سجّل ملاحظة',
  'New critique': 'ملاحظة جديدة',
  'Edit critique': 'تعديل الملاحظة',
  'Lessons learned': 'دروس مستفادة',
  'Lesson': 'درس',
  'Mistakes you keep repeating, written once so they stop repeating.': 'أخطاء تتكرر، تُكتب مرة واحدة لتتوقف.',
  'Correction': 'تصحيح',
  'New correction': 'تصحيح جديد',
  'What must change': 'ما يجب تغييره',
  'Follow-up date': 'تاريخ المتابعة',
  'Reviewer': 'المراجع',
  'Review type': 'نوع المراجعة',
  'General feedback': 'الملاحظات العامة',
  'What worked': 'ما نجح',
  'What did not': 'ما لم ينجح',
  'Your reflection': 'تأمّلك',
  'Desk crit': 'مراجعة مكتبية',
  'Jury / review': 'لجنة / مراجعة',
  'Pin-up': 'عرض جداري',
  'Tutorial': 'درس فردي',
  'Peer review': 'مراجعة زميل',
  'Self review': 'مراجعة ذاتية',
  'Delete this critique?': 'حذف هذه الملاحظة؟',
  'The record and its corrections go. This cannot be undone.': 'سيُحذف السجل وتصحيحاته. لا يمكن التراجع.',
  'One change the reviewer asked for.': 'تغيير واحد طلبه المراجع.',
  'Critique is data, not judgement.': 'الملاحظة بيانات، ليست حكمًا.',

  /* ---- common ---- */
  'Save': 'حفظ',
  'Cancel': 'إلغاء',
  'Delete': 'حذف',
  'Edit': 'تعديل',
  'Close': 'إغلاق',
  'Optional': 'اختياري',
  'Details': 'التفاصيل',
  'No notes yet.': 'لا ملاحظات بعد.',
  'No date': 'بدون تاريخ',
  'No project': 'بدون مشروع',
  'No course': 'بدون مقرر',
  'days left': 'يومًا متبقيًا',
  'due today': 'يستحق اليوم',
  'Due today': 'يستحق اليوم',
  'Phase added': 'أُضيفت المرحلة',
  'Phase updated': 'حُدّثت المرحلة',
  'Phase deleted': 'حُذفت المرحلة',
  'Project created': 'أُنشئ المشروع',
  'Project updated': 'حُدّث المشروع',
  'Project deleted': 'حُذف المشروع',
  'Task saved': 'حُفظت المهمة',
  'Critique recorded': 'سُجّلت الملاحظة',
  'Critique updated': 'حُدّثت الملاحظة',
  'Correction added': 'أُضيف التصحيح',
  'Correction closed': 'أُغلق التصحيح',
  'Reopened': 'أُعيد فتحه',
  'Lesson saved': 'حُفظ الدرس',
  'Day closed. Everything is saved.': 'أُغلق اليوم. كل شيء محفوظ.',
  'Leave the desk with the next step written down.': 'اترك المكتب والخطوة التالية مكتوبة.',
  'One section a day beats a heroic night.': 'قسم واحد كل يوم أفضل من ليلة بطولية.',
  'Read the brief twice. Half the marks are in it.': 'اقرأ الموجز مرتين. نصف الدرجات فيه.',
  'A model at 1:200 explains more than a paragraph.': 'المجسّم بمقياس ١:٢٠٠ يشرح أكثر من فقرة.',
  'A drawing gets better in passes, not in one perfect line.': 'الرسم يتحسن بالمرور، لا بخط واحد مثالي.',
  'Decide the big move first. Detail later, always.': 'احسم الفكرة الكبرى أولًا، ثم التفاصيل.',
  'The site is an argument. Make yours before you draw.': 'الموقع حجّة. اصنع حجّتك قبل أن ترسم.',
  /* ---- eyebrows and page titles (titles are matched as one block, so <em> styling does not block the match) ---- */
  'Home': 'الرئيسية',
  'Projects': 'المشاريع',
  'Tasks': 'المهام',
  'Calendar': 'التقويم',
  'Critiques': 'الملاحظات',
  'The work itself': 'العمل نفسه',
  'Everything in flight': 'كل ما هو قيد التنفيذ',
  'Deadlines, crits, everything dated': 'المواعيد والمراجعات، كل ما له تاريخ',
  'What they told you, kept': 'ما قالوه لك، محفوظ',
  'Nothing here. Add a task, or change the filter.': 'لا شيء هنا. أضف مهمة أو غيّر التصنيف.'
};


const RULES = [
  [/(\d+) items? · ([\d.]+)h of estimated work\..*/, (m) => m[1] + ' عناصر · ' + m[2] + ' ساعة تقديرية.'],
  [/(\d+) active · (\d+) total\..*/, (m) => m[1] + ' نشط · ' + m[2] + ' الإجمالي.'],
  [/(\d+) items? this month.*/, (m) => m[1] + ' عناصر هذا الشهر: مواعيد وتسليمات ومهام مفتوحة.'],
  [/(\d+) of (\d+) tasks and (\d+) of (\d+) phases/, (m) => m[1] + ' من ' + m[2] + ' مهام و' + m[3] + ' من ' + m[4] + ' مراحل'],
  [/(\d+)h of focus logged on this project · (\d+)h estimated/, (m) => m[1] + ' ساعة تركيز على هذا المشروع · ' + m[2] + ' ساعة تقديرية'],
  [/(\d+) open · (\d+) submitted\..*/, (m) => m[1] + ' مفتوح · ' + m[2] + ' مُسلّم.'],
  [/(\d+) reviews? · (\d+) corrections? still open\..*/, (m) => m[1] + ' مراجعة · ' + m[2] + ' تصحيح مفتوح.'],
  [/(\d+) tasks? · (\d+) done/, (m) => m[1] + ' مهام · ' + m[2] + ' منجزة'],
  [/(\d+)% complete\./, (m) => 'مكتمل ' + m[1] + '٪.'],
  [/(\d+) days? left/, (m) => m[1] + ' يومًا متبقيًا']
];

function arText(s) {
  const t = s.trim();
  if (!t) return null;
  if (AR[t]) return s.replace(t, AR[t]);
  for (const [re, fn] of RULES) {
    const m = t.match(re);
    if (m) return s.replace(t, fn(m));
  }
  return null;
}

const ATTRS = ['placeholder', 'aria-label', 'title'];

export function translateTree(root) {
  if (!root) return;
  // whole-block matches first: page titles carry <em> around their last words
  root.querySelectorAll('h1.page-title, p.page-sub, .page-head .eyebrow').forEach((el) => {
    const whole = el.textContent.replace(/\s+/g, ' ').trim();
    if (AR[whole]) el.textContent = AR[whole];
  });
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const out = arText(n.nodeValue);
    if (out != null) n.nodeValue = out;
  }
  root.querySelectorAll('input,textarea,[aria-label],[title]').forEach((el) => {
    ATTRS.forEach((a) => {
      const v = el.getAttribute(a);
      if (!v) return;
      const out = arText(v);
      if (out != null) el.setAttribute(a, out);
    });
  });
}
