/* Archi Desk — Arabic for the strings that live outside the page body:
   toasts, sheets and dialogs, form labels, placeholders, select options,
   weekdays and months, and the small dynamic counters.
   Same idea as the other two dictionaries: exact match on a trimmed text node,
   so anything not listed simply stays English instead of breaking. */

export const MORE = {
  /* ---- weekdays and months ---- */
  'Monday': 'الاثنين', 'Tuesday': 'الثلاثاء', 'Wednesday': 'الأربعاء', 'Thursday': 'الخميس',
  'Friday': 'الجمعة', 'Saturday': 'السبت', 'Sunday': 'الأحد',
  'Mon': 'الاثنين', 'Tue': 'الثلاثاء', 'Wed': 'الأربعاء', 'Thu': 'الخميس', 'Fri': 'الجمعة', 'Sat': 'السبت', 'Sun': 'الأحد',
  'January': 'يناير', 'February': 'فبراير', 'March': 'مارس', 'April': 'أبريل', 'May': 'مايو', 'June': 'يونيو',
  'July': 'يوليو', 'August': 'أغسطس', 'September': 'سبتمبر', 'October': 'أكتوبر', 'November': 'نوفمبر', 'December': 'ديسمبر',
  'Jan': 'يناير', 'Feb': 'فبراير', 'Mar': 'مارس', 'Apr': 'أبريل', 'Jun': 'يونيو', 'Jul': 'يوليو',
  'Aug': 'أغسطس', 'Sep': 'سبتمبر', 'Oct': 'أكتوبر', 'Nov': 'نوفمبر', 'Dec': 'ديسمبر',
  'Today': 'اليوم', 'Yesterday': 'أمس', 'Tomorrow': 'غداً', 'just now': 'الآن',
  'unknown date': 'تاريخ غير معروف',
  'Previous month': 'الشهر السابق', 'Next month': 'الشهر التالي',

  /* ---- toasts and status lines ---- */
  'Task added': 'أُضيفت المهمة',
  'Task updated': 'حُدّثت المهمة',
  'Task deleted': 'حُذفت المهمة',
  'Task done': 'أُنجزت المهمة',
  'Task done · project': 'أُنجزت المهمة · المشروع',
  'Deleted': 'محذوف',
  'Event added': 'أُضيف الموعد',
  'Event updated': 'حُدّث الموعد',
  'Project created with': 'أُنشئ المشروع مع',
  'Project reactivated': 'أُعيد تنشيط المشروع',
  'Portfolio ready.': 'البورتفوليو جاهز.',
  'Start a focus block': 'ابدأ فترة تركيز',
  'Block complete. Take the break.': 'انتهت الفترة. خذ استراحة.',
  'A focus block finished while you were away. It is logged.': 'انتهت فترة تركيز أثناء غيابك، وسُجّلت.',
  'already present.': 'موجود بالفعل.',
  'is required': 'مطلوب',
  'no estimate': 'بلا تقدير',
  'no streak': 'لا سلسلة',
  'no streak yet': 'لا سلسلة بعد',
  'Demo student': 'طالب تجريبي',

  /* ---- form labels, buttons, sheet titles ---- */
  'New task': 'مهمة جديدة',
  'New event': 'موعد جديد',
  'Edit task': 'تعديل المهمة',
  'Edit event': 'تعديل الموعد',
  'Search tasks': 'ابحث في المهام',
  'Reactivate': 'أعد التنشيط',
  'Repeats': 'التكرار',
  'Type': 'النوع',
  'Time': 'الوقت',
  'Due': 'الاستحقاق',
  'Review': 'المراجعة',
  'Draft': 'مسودة',
  'Phase status': 'حالة المرحلة',
  'Start focus': 'ابدأ التركيز',
  'Start focus on this task': 'ابدأ التركيز على هذه المهمة',
  'Record what was said, then the changes it asks for as separate items.': 'سجّل ما قيل، ثم التغييرات المطلوبة كعناصر منفصلة.',
  'Every week': 'كل أسبوع',
  'Every two weeks': 'كل أسبوعين',
  'Every month': 'كل شهر',
  'Does not repeat': 'لا يتكرر',
  'Personal': 'شخصي',
  'Personal task': 'مهمة شخصية',
  'Other': 'أخرى',
  'General': 'عام',
  'Admin': 'إداري',
  'Question': 'سؤال',
  'Academic meeting': 'اجتماع أكاديمي',
  'Project milestone': 'محطة مشروع',
  'Skill practice': 'تدريب مهارة',
  'Workshop': 'ورشة',
  'Lecture': 'محاضرة',
  'Examination': 'فحص',
  'Final submission': 'التسليم النهائي',
  'Final paper': 'الورقة النهائية',

  /* ---- project phases and studio vocabulary ---- */
  'Brief': 'الموجز',
  'Brief analysis': 'تحليل الموجز',
  'Case studies': 'دراسات حالة',
  'Site & context': 'الموقع والسياق',
  'Site study': 'دراسة الموقع',
  'Site survey': 'مسح الموقع',
  'Site measure': 'قياس الموقع',
  'Site plan': 'مخطط الموقع',
  'Precedents': 'أمثلة سابقة',
  'Concept': 'الفكرة',
  'Schematic design': 'التصميم المبدئي',
  'Design development': 'تطوير التصميم',
  'Program': 'البرنامج',
  'Programming': 'البرمجة',
  'Zoning': 'تقسيم المناطق',
  'Circulation': 'الحركة',
  'Masterplan': 'المخطط العام',
  'Plans': 'المساقط',
  'Sections & elevations': 'المقاطع والواجهات',
  'Facade': 'الواجهة',
  'Detail drawings': 'رسومات تفصيلية',
  'Technical drawings': 'رسومات تقنية',
  'Model': 'المجسّم',
  'Model making': 'صناعة المجسّم',
  'Visualization': 'الإظهار',
  'Boards': 'اللوحات',
  'Layout': 'التوزيع',
  'Documentation': 'التوثيق',
  'Phasing': 'المراحل التنفيذية',
  'Strategy': 'الاستراتيجية',
  'Method': 'المنهج',
  'Findings': 'النتائج',
  'Analysis': 'تحليل',
  'Design work': 'عمل التصميم',
  'Data collection': 'جمع البيانات',
  'Literature': 'الأدبيات',
  'The lesson': 'الدرس',
  'Lesson learned': 'الدرس المستفاد',
  'desk crit': 'نقد مكتبي',
  'Competition brief': 'موجز مسابقة',

  /* ---- workload words ---- */
  'Critical': 'حرج',
  'Heavy': 'ثقيل',
  'Moderate': 'متوسط',
  'Manageable': 'معقول',
  'Calm': 'هادئ',
  '1 · Beginner': '1 · مبتدئ',
  '2 · Basic': '2 · أساسي',
  '3 · Intermediate': '3 · متوسط',
  '4 · Advanced': '4 · متقدم',
  '5 · Professional': '5 · محترف',

  /* ---- empty states and explanations ---- */
  'A template fills in phases you can rename or remove.': 'قالب يملأ المراحل، ويمكنك تسميتها أو حذفها.',
  'No estimated hours on open tasks yet. Add time estimates and this becomes useful.': 'لا ساعات تقديرية على المهام المفتوحة بعد. أضف تقديرات ليصبح هذا مفيداً.',
  'Nothing archived yet. Mark a project complete and it lands here with its history.': 'لا شيء في الأرشيف بعد. أنهِ مشروعاً فيصل إلى هنا بتاريخه.',
  'No critiques recorded. Add the last one you remember — the corrections are the useful part.': 'لا ملاحظات مسجّلة. أضف آخر ما تتذكره، فالتصحيحات هي المفيد.',
  'No topics yet. Add what your history or technology course actually asks for.': 'لا موضوعات بعد. أضف ما يطلبه مقرر التاريخ أو التقنية فعلاً.',
  'Streaks count days, not perfection. A missed day does not erase the record.': 'السلسلة تعدّ الأيام لا الكمال. يوم فائت لا يمحو السجل.',
  'Tasks in it stay in the project without a phase.': 'المهام فيه تبقى في المشروع بلا مرحلة.',
  'It is removed from the project and the calendar. This cannot be undone.': 'سيُحذف من المشروع والتقويم. لا يمكن التراجع.',
  'Its tasks, phases, critiques and submissions go with it. Archived projects are safer if you want the history.': 'ستُحذف معه مهامه ومراحله وملاحظاته وتسليماته. أرشفته أأمن إذا أردت التاريخ.',
  'Every project, task, critique, session and setting on this device is erased. Export a backup first if you might want it back.': 'سيُمحى كل مشروع ومهمة وملاحظة وجلسة وإعداد على هذا الجهاز. صدّر نسخة احتياطية أولاً إن أردت استعادتها.',

  /* ---- placeholders ---- */
  'e.g. 10 perspective sketches of the stair': 'مثال: 10 اسكتشات منظورية للسلم',
  'e.g. 12 sketchbook pages': 'مثال: 12 صفحة سكتش',
  'e.g. 20 minutes of sketching': 'مثال: 20 دقيقة رسم',
  'e.g. Architectural Design Studio III': 'مثال: استوديو التصميم المعماري 3',
  'e.g. Community cultural centre': 'مثال: مركز ثقافي مجتمعي',
  'e.g. Final boards': 'مثال: اللوحات النهائية',
  'e.g. Studio review, week 9': 'مثال: مراجعة الاستوديو، الأسبوع 9',
  'e.g. Year 2': 'مثال: السنة الثانية',
  'B.Arch': 'بكالوريوس عمارة'
};

const RULES = [
  [/^(\d+)\s*d ago$/, (m) => 'قبل ' + m[1] + ' يوم'],
  [/^(\d+)\s*h ago$/, (m) => 'قبل ' + m[1] + ' ساعة'],
  [/^(\d+)\s*m ago$/, (m) => 'قبل ' + m[1] + ' دقيقة'],
  [/^(\d+)\s+days? overdue$/, (m) => 'متأخر ' + m[1] + ' يوم'],
  [/^(\d+)[- ]day streak$/, (m) => m[1] + ' يوم متتابع'],
  [/^(\d+)\s+open tasks?, with\s+(.*)$/, (m) => m[1] + ' مهمة مفتوحة، مع ' + m[2]],
  [/^(.+)\s+·\s+due\s+(.+)$/, (m) => m[1] + ' · الاستحقاق ' + m[2]],
  [/^(.+)\s+·\s+made\s+(.+)$/, (m) => m[1] + ' · أُنشئ ' + m[2]],
  [/^(.+)\s+·\s+today$/, (m) => m[1] + ' · اليوم']
];

function arText(s) {
  const t = s.trim();
  if (!t) return null;
  if (MORE[t]) return s.replace(t, MORE[t]);
  for (const [re, fn] of RULES) {
    const m = t.match(re);
    if (m) return s.replace(t, fn(m));
  }
  return null;
}

export function translateMore(root) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const out = arText(n.nodeValue);
    if (out != null) n.nodeValue = out;
  }
  root.querySelectorAll('input,textarea,[aria-label],[title],select,option').forEach((el) => {
    ['placeholder', 'aria-label', 'title'].forEach((a) => {
      const v = el.getAttribute(a);
      if (!v) return;
      const out = arText(v);
      if (out != null) el.setAttribute(a, out);
    });
    if (el.tagName === 'OPTION') {
      const k = el.textContent.trim();
      if (MORE[k]) el.textContent = MORE[k];
    }
  });
}
