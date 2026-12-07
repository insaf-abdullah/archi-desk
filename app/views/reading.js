/* Archi Desk — Reading: an organising tool, not a library. */
import * as store from '../store.js';
import * as model from '../model.js';
import { esc, icon, today, fmtDate, toast, openSheet, closeSheet, sheetHead, confirmSheet, uid, hours } from '../ui.js';
import { openForm } from '../forms.js';
import { emptyBox } from '../parts.js';
import { refresh } from '../app.js';

const STATUS = [{ v: 'to-read', l: 'To read' }, { v: 'reading', l: 'Reading' }, { v: 'done', l: 'Completed' }, { v: 'archived', l: 'Archived' }];
const KINDS = [{ v: 'book', l: 'Book' }, { v: 'article', l: 'Article' }, { v: 'paper', l: 'Paper' }, { v: 'case', l: 'Case study' },
  { v: 'project', l: 'Built project' }, { v: 'site', l: 'Website' }, { v: 'video', l: 'Video or lecture' }];

function openReadingForm(existing, onDone) {
  const r = existing || {};
  openForm({
    title: existing ? 'Edit item' : 'Add to reading list',
    values: { title: r.title || '', author: r.author || '', kind: r.kind || 'book', status: r.status || 'to-read',
      url: r.url || '', estMin: r.estMin || '', rating: r.rating || '', notes: r.notes || '', insights: r.insights || '' },
    fields: [
      { k: 'title', label: 'Title', type: 'text', required: true },
      { k: 'author', label: 'Author', type: 'text' },
      { k: 'kind', label: 'Kind', type: 'select', options: KINDS },
      { k: 'status', label: 'Status', type: 'select', options: STATUS },
      { k: 'url', label: 'Link', type: 'url', placeholder: 'https://' },
      { k: 'estMin', label: 'Estimated minutes', type: 'number', min: 0, step: 5 },
      { k: 'rating', label: 'Your rating (1–5)', type: 'number', min: 0, max: 5 },
      { k: 'notes', label: 'Notes', type: 'textarea', rows: 2 },
      { k: 'insights', label: 'Key insights', type: 'textarea', rows: 2 }
    ],
    onSubmit: async (v) => {
      const rec = Object.assign({}, r, v, { estMin: v.estMin === '' ? 0 : Number(v.estMin), rating: v.rating === '' ? 0 : Number(v.rating) });
      if (!rec.id) { rec.id = uid('rdg'); rec.addedAt = Date.now(); }
      await store.save('reading', rec);
      toast(existing ? 'Updated' : 'Added to reading');
      if (onDone) onDone(rec);
    }
  });
}

export function render() {
  const f = store.state.filters.reading || 'all';
  const all = store.list('reading');
  const rows = all.filter((r) => f === 'all' || r.status === f);
  const reading = all.filter((r) => r.status === 'reading').length;
  const done = all.filter((r) => r.status === 'done').length;
  const est = all.filter((r) => r.status === 'to-read').reduce((n, r) => n + (r.estMin || 0), 0);

  return '<div class="page-head"><p class="eyebrow">Reading</p>' +
    '<h1 class="page-title">What you read, <em>and what it gave you</em></h1>' +
    '<p class="page-sub">' + reading + ' in progress · ' + done + ' finished · ' + hours(est) + ' queued. Titles and notes only — nothing is hosted here.</p></div>' +
    '<div class="spread" style="margin-bottom:12px"><div class="pill-row">' +
      [{ v: 'all', l: 'All' }].concat(STATUS).map((s) => '<button class="chip' + (f === s.v ? ' on' : '') + '" type="button" data-rfilter="' + s.v + '">' + s.l + '</button>').join('') +
    '</div><button class="btn primary sm" type="button" data-add-reading="1">' + icon('plus') + ' Item</button></div>' +
    (rows.length ? '<div class="grid g2">' + rows.map((r) =>
      '<section class="card"><div class="spread"><span class="tag">' + esc((KINDS.find((k) => k.v === r.kind) || KINDS[0]).l) + '</span>' +
      '<span class="chip ' + (r.status === 'done' ? 'olive' : r.status === 'reading' ? 'sand' : '') + '">' + esc((STATUS.find((s) => s.v === r.status) || STATUS[0]).l) + '</span></div>' +
      '<h3 style="margin:7px 0 2px;font-size:15px">' + esc(r.title) + '</h3>' +
      '<div class="tiny dim">' + esc(r.author || 'Unknown author') + (r.estMin ? ' · ' + r.estMin + ' min' : '') + (r.rating ? ' · ' + '★'.repeat(r.rating) : '') + '</div>' +
      (r.insights ? '<p class="tiny muted" style="margin:8px 0 0">' + esc(r.insights) + '</p>' : '') +
      '<div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap">' +
        (r.status !== 'done' ? '<button class="btn sm" type="button" data-finish-reading="' + r.id + '">Finish</button>' : '') +
        (r.url ? '<a class="btn sm ghost" href="' + esc(r.url) + '" target="_blank" rel="noopener">Open</a>' : '') +
        '<button class="btn sm ghost" type="button" data-edit-reading="' + r.id + '">Edit</button>' +
      '</div></section>').join('') + '</div>'
      : emptyBox('Nothing in this list yet.', 'Add an item', 'data-add-reading="1"'));
}

export function mount() {
  const view = document.getElementById('view');
  view.addEventListener('click', (ev) => {
    const rf = ev.target.closest('[data-rfilter]');
    if (rf) { store.state.filters.reading = rf.getAttribute('data-rfilter'); refresh(); return; }
    if (ev.target.closest('[data-add-reading]')) { openReadingForm(null, refresh); return; }
    const er = ev.target.closest('[data-edit-reading]');
    if (er) { const r = store.byId('reading', er.getAttribute('data-edit-reading')); if (r) openReadingForm(r, refresh); return; }
    const fr = ev.target.closest('[data-finish-reading]');
    if (fr) {
      const r = store.byId('reading', fr.getAttribute('data-finish-reading'));
      store.save('reading', Object.assign({}, r, { status: 'done', finishedAt: Date.now() })).then(() => { toast('Marked finished'); refresh(); });
    }
  });
}
