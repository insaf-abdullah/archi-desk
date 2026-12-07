/* Archi Desk — form sheets built from field definitions. */
import { esc, openSheet, closeSheet, sheetHead, toast } from './ui.js';
import * as store from './store.js';

let formSeq = 0;

export function fieldHtml(f, val) {
  const id = 'f' + (++formSeq);
  const v = val == null ? '' : val;
  const label = '<label for="' + id + '">' + esc(f.label) + (f.required ? '' : ' <span class="dim tiny">(' + store.t('common.optional') + ')</span>') + '</label>';
  const req = f.required ? ' required' : '';
  let input = '';
  if (f.type === 'textarea') {
    input = '<textarea class="input" id="' + id + '" data-k="' + f.k + '" rows="' + (f.rows || 3) + '" placeholder="' + esc(f.placeholder || '') + '"' + req + '>' + esc(v) + '</textarea>';
  } else if (f.type === 'select') {
    input = '<select class="input" id="' + id + '" data-k="' + f.k + '"' + req + '>' +
      f.options.map((o) => '<option value="' + esc(o.v) + '"' + (String(o.v) === String(v) ? ' selected' : '') + '>' + esc(o.l) + '</option>').join('') + '</select>';
  } else if (f.type === 'checkbox') {
    return '<label class="check" style="border:0;padding:4px 0"><input type="checkbox" id="' + id + '" data-k="' + f.k + '"' + (v ? ' checked' : '') + '><span class="t">' + esc(f.label) + '</span></label>';
  } else if (f.type === 'chips') {
    return '<div class="field" data-field="' + f.k + '"><label>' + esc(f.label) + '</label><div class="chips" data-chips="' + f.k + '">' +
      f.options.map((o) => '<button type="button" class="chip' + (String(o.v) === String(v) ? ' on' : '') + '" data-val="' + esc(o.v) + '">' + esc(o.l) + '</button>').join('') +
      '</div><input type="hidden" data-k="' + f.k + '" value="' + esc(v) + '"></div>';
  } else {
    const type = f.type === 'number' ? 'number' : (f.type === 'date' ? 'date' : (f.type === 'time' ? 'time' : (f.type === 'url' ? 'url' : 'text')));
    input = '<input class="input" type="' + type + '" id="' + id + '" data-k="' + f.k + '" value="' + esc(v) + '" placeholder="' + esc(f.placeholder || '') + '"' +
      (f.min != null ? ' min="' + f.min + '"' : '') + (f.max != null ? ' max="' + f.max + '"' : '') + (f.step ? ' step="' + f.step + '"' : '') + req + '>';
  }
  return '<div class="field" data-field="' + f.k + '">' + label + input + (f.hint ? '<span class="tiny dim">' + esc(f.hint) + '</span>' : '') + '</div>';
}

export function openForm(opts) {
  const values = opts.values || {};
  const fields = opts.fields.filter((f) => !f.when || f.when(values));
  const body = fields.map((f) => fieldHtml(f, values[f.k])).join('');
  const p = openSheet(
    sheetHead(opts.title, opts.sub) +
    '<form id="frm" novalidate>' + body + '</form>' +
    '<div class="sheet-actions">' + (opts.extra || '') +
    '<button class="btn ghost" type="button" data-close>' + esc(store.t('common.cancel')) + '</button>' +
    '<button class="btn primary" type="submit" form="frm">' + esc(opts.submitLabel || store.t('common.save')) + '</button></div>'
  );
  p.querySelectorAll('[data-chips]').forEach((wrap) => {
    wrap.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-val]');
      if (!b) return;
      wrap.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c === b));
      const hidden = wrap.parentElement.querySelector('input[type=hidden]');
      if (hidden) hidden.value = b.getAttribute('data-val');
    });
  });
  const form = p.querySelector('#frm');
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const out = {};
    fields.forEach((f) => {
      if (f.type === 'checkbox') {
        const inp = form.querySelector('[data-k="' + f.k + '"]');
        out[f.k] = !!(inp && inp.checked);
      } else {
        const inp = form.querySelector('[data-k="' + f.k + '"]');
        let v = inp ? inp.value : '';
        if (typeof v === 'string') v = v.trim();
        if (f.type === 'number') v = v === '' ? '' : Number(v);
        out[f.k] = v;
      }
      if (f.required && (out[f.k] === '' || out[f.k] == null)) {
        out.__invalid = f;
      }
    });
    if (out.__invalid) {
      const f = out.__invalid;
      const inp = form.querySelector('[data-k="' + f.k + '"]');
      if (inp) { inp.focus(); inp.style.borderColor = 'var(--terra)'; }
      toast(f.label + ' is required');
      return;
    }
    delete out.__invalid;
    const btn = p.querySelector('button[type=submit]');
    if (btn) { btn.disabled = true; }
    try {
      const keep = await opts.onSubmit(out);
      if (keep !== false) closeSheet();
    } catch (e) {
      console.error(e);
      toast('Could not save: ' + (e.message || e));
      if (btn) btn.disabled = false;
    }
  });
  return p;
}

export function projectOptions(extraNone) {
  const opts = store.list('projects').filter((p) => p.status !== 'archived')
    .map((p) => ({ v: p.id, l: p.title }));
  return (extraNone ? [{ v: '', l: extraNone }] : []).concat(opts);
}

export function selectFrom(rows, labelKey, extraNone) {
  const opts = rows.map((r) => ({ v: r.id, l: r[labelKey] }));
  return (extraNone ? [{ v: '', l: extraNone }] : []).concat(opts);
}
