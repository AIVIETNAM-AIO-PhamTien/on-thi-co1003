/* Ôn thi trắc nghiệm – engine
 * Môn học được khai báo trong subjects/index.js bằng QB.subject({...}).
 * Mỗi bộ câu hỏi là một file JS gọi QB.set({...}) với văn bản câu hỏi theo định dạng @ (xem trang Thêm câu hỏi).
 */
(function () {
'use strict';
const DAY = 864e5, MIN = 6e4;
const LET = 'ABCDEF';
const QB = window.QB = { _subjects: [], _pending: [] };

/* ---------- utils ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const ld = k => { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } };
const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { toast('Không lưu được: bộ nhớ trình duyệt đầy hoặc bị chặn') } };
const today = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') };
const dayStart = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2400) }
function download(name, text, type = 'application/json') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000) }

const ICON = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  learn: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  exam: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  wrong: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  mark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  lib: '<path d="M4 4h5v16H4zM10 4h5v16h-5zM16 5l4 1-3 14-4-1"/>',
  add: '<path d="M12 5v14M5 12h14"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>', left: '<path d="M15 18l-6-6 6-6"/>', right: '<path d="M9 18l6-6-6-6"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- C syntax highlight ---------- */
const KW = new Set('if else for while do switch case default break continue return goto sizeof typedef struct enum union extern inline'.split(' '));
const TY = new Set('int char float double void long short unsigned signed const static FILE size_t bool auto register'.split(' '));
function hl(src) {
  const re = /(\/\/.*$|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(^\s*#\s*\w+)|\b(0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][-+]?\d+)?[fFuUlL]*)\b|([A-Za-z_]\w*)/gm;
  let out = '', last = 0, m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index)); last = re.lastIndex;
    const t = esc(m[0]);
    if (m[1]) out += `<span class="cm">${t}</span>`;
    else if (m[2]) out += `<span class="st">${t}</span>`;
    else if (m[3]) out += `<span class="pp">${t}</span>`;
    else if (m[4]) out += `<span class="nu">${t}</span>`;
    else if (KW.has(m[5])) out += `<span class="kw">${t}</span>`;
    else if (TY.has(m[5])) out += `<span class="ty">${t}</span>`;
    else out += t;
  }
  return out + esc(src.slice(last));
}
const codeBlock = lines => lines.length ? `<pre class="code"><code>${hl(lines.join('\n'))}</code></pre>` : '';

/* ---------- parser ---------- */
function parse(raw, set) {
  // Trong file .js, dấu ` được viết là \` và dấu \ đứng ngay trước ` được viết là \
  raw = String(raw || '').replace(/\r/g, '').replace(/\\`/g, '`').replace(/\\u005c/g, '\\');
  const qs = [], errs = [];
  const blocks = raw.split(/^@/m);
  if (blocks[0].trim()) errs.push('Có văn bản trước câu đầu tiên; mỗi câu phải bắt đầu bằng dòng @ID | L.O | Đáp án | Giải thích.');
  blocks.slice(1).forEach(b => {
    const L = b.split('\n'), h = L[0].split('|').map(s => s.trim());
    const id = h[0];
    if (h.length < 3 || !id) { errs.push(`Dòng tiêu đề "@${L[0].slice(0, 40)}" thiếu phần, cần: @ID | L.O | Đáp án | Giải thích`); return }
    const q = { id, lo: h[1], ex: h.slice(3).join(' | '), text: [], code: [], opts: [], model: [], ch: set.ch || 0, ref: '', set: set.id };
    for (const l of L.slice(1)) {
      if (/^Q:/.test(l)) q.text.push(l.slice(2).trim());
      else if (/^>( |$)/.test(l)) q.code.push(l.slice(2));
      else if (/^[A-F]\. /.test(l)) q.opts.push(l.slice(3));
      else if (/^E:/.test(l)) q.ex += (q.ex ? '\n' : '') + l.slice(2).trim();
      else if (/^T:/.test(l)) q.ch = +l.slice(2).trim() || q.ch;
      else if (/^S:/.test(l)) q.ref = l.slice(2).trim();
      else if (/^V:/.test(l)) q.ai = /claude|ai/i.test(l);
      else if (/^=>/.test(l)) q.model.push({ c: l.replace(/^=> ?/, '') });
      else if (/^=/.test(l)) q.model.push({ t: l.slice(1).trim() });
    }
    q.text = q.text.join('\n');
    const a = h[2].toUpperCase();
    if (a === '*') q.type = 'essay'; else if (a === '~') q.type = 'card'; else { q.type = 'mc'; q.ans = LET.indexOf(a) }
    q.key = set.id + ':' + id;
    let bad = '';
    if (!q.text) bad = 'thiếu dòng Q:';
    else if (q.type === 'mc' && q.opts.length < 2) bad = 'cần ít nhất 2 phương án A. B. …';
    else if (q.type === 'mc' && (q.ans < 0 || q.ans >= q.opts.length)) bad = `đáp án "${h[2]}" không khớp với phương án nào`;
    else if (q.type !== 'mc' && !q.model.length) bad = 'câu tự luận/thẻ cần ít nhất một dòng = đáp án mẫu';
    if (bad) errs.push(`Câu ${id}: ${bad}`); else qs.push(q);
  });
  return { qs, errs };
}
QB.parse = parse;

/* ---------- registry ---------- */
QB.subject = s => QB._subjects.push(s);
QB.set = s => QB._pending.push(s);
const KIND = { bank: 'Ngân hàng câu hỏi', theory: 'Lý thuyết từ slide', exam: 'Đề thi', cards: 'Flashcard', custom: 'Bạn thêm' };

let SET = ld('qb.settings') || {};
SET = Object.assign({ goal: 30, size: 15, theme: 'auto', remindAt: '20:00', examDate: {} }, SET);
const saveSet = () => sv('qb.settings', SET);
let SUBJ = null, SETS = {}, QS = {}, P = null;

function allSubjects() {
  const custom = (ld('qb.subjects') || []).map(s => Object.assign({ custom: true, files: [], chapters: {} }, s));
  return QB._subjects.concat(custom);
}
// Mã phiên bản lấy từ app.js?v=… trong index.html; đổi số này mỗi lần cập nhật để trình duyệt tải file mới
const APPV = (document.currentScript && new URL(document.currentScript.src).searchParams.get('v')) || '1';
function loadScript(src) {
  return new Promise(res => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { console.warn('Không tải được', src); res() }; document.body.appendChild(s) });
}
async function openSubject(id) {
  const list = allSubjects();
  SUBJ = list.find(s => s.id === id) || list[0];
  if (!SUBJ) { SUBJ = { id: 'mon-moi', name: 'Môn học mới', code: '', chapters: {}, files: [], custom: true }; }
  SET.subject = SUBJ.id; saveSet();
  QB._pending = [];
  for (const f of SUBJ.files || []) await loadScript('subjects/' + f + '?v=' + APPV + '.' + (SUBJ.version || 1));
  SETS = {}; QS = {};
  const add = (meta, custom) => {
    const set = Object.assign({ kind: 'bank', ch: 0 }, meta, { custom });
    const { qs } = parse(meta.raw, set);
    set.qs = qs; SETS[set.id] = set;
    qs.forEach(q => { q.kind = set.kind; q.verified = set.verified !== false && !q.ai; QS[q.key] = q });
  };
  QB._pending.filter(s => s.subject === SUBJ.id).forEach(s => add(s, false));
  (ld('qb.c.' + SUBJ.id) || []).forEach(s => add(s, true));
  P = Object.assign({ srs: {}, bm: {}, hist: {}, exams: [], run: null, notes: {} }, ld('qb.p.' + SUBJ.id) || {});
}
const saveP = () => sv('qb.p.' + SUBJ.id, P);
const chName = c => (SUBJ.chapters || {})[c] || (c ? 'Chương ' + c : 'Khác');
const chapters = () => [...new Set(Object.values(QS).map(q => q.ch))].filter(Boolean).sort((a, b) => a - b);

/* ---------- spaced repetition ----------
 * Mỗi câu có: n (số lần nhớ liên tiếp), e (độ dễ), i (khoảng ôn, ngày), d (hạn ôn), l (số lần quên).
 * Đúng: khoảng ôn tăng 1 → 3 → i·e ngày. Sai: về 0, ôn lại sau 10 phút, độ dễ giảm.
 * Ước tính trí nhớ theo đường cong quên: R = 0.9^(t / i) – tới hạn ôn thì còn khoảng 90%.
 */
function grade(key, ok, now = Date.now()) {
  const s = P.srs[key] || { n: 0, e: 2.5, i: 0, d: 0, l: 0, c: 0, w: 0 };
  s.seen = (s.seen || 0) + 1;
  if (ok) {
    s.i = s.n === 0 ? 1 : s.n === 1 ? 3 : Math.round(s.i * s.e * 10) / 10;
    s.n++; s.e = Math.min(3, s.e + 0.05); s.c++; s.w = 1;
    s.d = dayStart(now) + s.i * DAY + 4 * 3600e3; // sáng sớm ngày đến hạn
  } else {
    s.n = 0; s.l++; s.e = Math.max(1.3, s.e - 0.2); s.i = 0; s.w = 0; s.d = now + 10 * MIN;
  }
  s.t = now; P.srs[key] = s;
  const d = today(now); P.hist[d] = (P.hist[d] || 0) + 1;
  saveP();
}
const st = q => P.srs[q.key];
const isNew = q => !st(q);
const isDue = (q, now = Date.now()) => { const s = st(q); return s && s.d <= now };
const isMastered = q => { const s = st(q); return s && s.i >= 7 && s.w };
const recall = (q, now = Date.now()) => { const s = st(q); if (!s) return 0; if (!s.i) return s.w ? .9 : .3; return Math.pow(.9, (now - s.t) / (s.i * DAY)) };
const studyQs = () => Object.values(QS).filter(q => q.type !== 'essay');
const dueList = () => studyQs().filter(q => isDue(q)).sort((a, b) => st(a).d - st(b).d);
const wrongList = () => Object.values(QS).filter(q => { const s = st(q); return s && s.l > 0 && !isMastered(q) });
function streak() { let n = 0, t = Date.now(); if (!P.hist[today(t)]) t -= DAY; while (P.hist[today(t)]) { n++; t -= DAY } return n }

/* ---------- router ---------- */
const routes = {};
const go = h => { if (location.hash === h) render(); else location.hash = h };
function render() {
  stopTimer();
  const [path, qs] = location.hash.slice(2).split('?');
  const parts = (path || 'home').split('/');
  const arg = Object.fromEntries(new URLSearchParams(qs || ''));
  const fn = routes[parts[0]] || routes.home;
  nav(parts[0] || 'home');
  window.onkeydown = null;
  $('#view').innerHTML = '';
  fn(parts.slice(1), arg);
  window.scrollTo(0, 0);
}
function nav(cur) {
  const due = dueList().length, wr = wrongList().length;
  const items = [['home', 'Trang chủ', 'home'], ['learn', 'Luyện tập', 'learn', due], ['exams', 'Thi thử', 'exam'], ['cards', 'Flashcard', 'cards'], ['wrong', 'Câu làm sai', 'wrong', wr], ['marked', 'Đã đánh dấu', 'mark']];
  const subs = allSubjects();
  const ed = SET.examDate[SUBJ.id];
  const left = ed ? Math.ceil((dayStart(new Date(ed + 'T00:00')) - dayStart()) / DAY) : null;
  $('#side').innerHTML = `<div class="brand"><b>Ô</b>Ôn thi</div>
    <select class="subj" id="subjSel" aria-label="Chọn môn học">${subs.map(s => `<option value="${esc(s.id)}"${s.id === SUBJ.id ? ' selected' : ''}>${esc(s.code ? s.code + ' · ' : '')}${esc(s.name)}</option>`).join('')}<option value="__new">+ Thêm môn học…</option></select>
    ${items.map(([r, t, i, n]) => `<a class="nav${cur === r ? ' on' : ''}" href="#/${r}">${ic(i)}${t}${n ? `<span class="n">${n}</span>` : ''}</a>`).join('')}
    <div class="grp">Ngân hàng</div>
    <a class="nav${cur === 'library' ? ' on' : ''}" href="#/library">${ic('lib')}Thư viện câu hỏi</a>
    <a class="nav${cur === 'add' ? ' on' : ''}" href="#/add">${ic('add')}Thêm câu hỏi</a>
    <a class="nav${cur === 'settings' ? ' on' : ''}" href="#/settings">${ic('gear')}Cài đặt & nhắc ôn</a>
    <div class="foot"><div>${left != null && left >= 0 ? `<b>${left} ngày</b><span class="mute">tới ngày thi</span>` : `<b>${streak()} ngày</b><span class="mute">học liên tiếp</span>`}</div>${themeBtn()}</div>`;
  $('#subjSel').onchange = async e => {
    if (e.target.value === '__new') { go('#/add?newsubject=1'); e.target.value = SUBJ.id; return }
    await openSubject(e.target.value); go('#/home');
  };
  $('#tabbar').innerHTML = [['home', 'Trang chủ', 'home'], ['learn', 'Luyện', 'learn', due], ['exams', 'Thi thử', 'exam'], ['cards', 'Thẻ', 'cards'], ['library', 'Thư viện', 'lib']]
    .map(([r, t, i, n]) => `<a class="${cur === r ? 'on' : ''}" href="#/${r}">${ic(i)}${t}${n ? `<span class="n">${n}</span>` : ''}</a>`).join('');
}
const V = h => { $('#view').innerHTML = h };

/* ---------- home ---------- */
routes.home = () => {
  const all = studyQs(), due = dueList(), now = Date.now();
  const seen = all.filter(q => !isNew(q)), mast = all.filter(isMastered);
  const done = P.hist[today()] || 0;
  const fc = []; for (let k = 0; k < 7; k++) { const a = dayStart(now) + k * DAY, b = a + DAY; fc.push(k === 0 ? due.length + all.filter(q => { const s = st(q); return s && s.d > now && s.d < b }).length : all.filter(q => { const s = st(q); return s && s.d >= a && s.d < b }).length) }
  const mx = Math.max(1, ...fc);
  const wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const chs = chapters();
  const exams = Object.values(SETS).filter(s => s.kind === 'exam');
  const last = P.exams.find(r => r.mc);
  const nNew = all.length - seen.length;
  const lead = due.length ? `${due.length}` : done >= SET.goal ? '✓' : `${Math.min(SET.size, nNew)}`;
  const leadTxt = due.length ? 'câu đến hạn ôn hôm nay' : done >= SET.goal ? 'đã đủ mục tiêu hôm nay' : 'câu mới gợi ý cho hôm nay';
  V(`<div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="mute small">${esc(SUBJ.code || '')}</div><h1>${esc(SUBJ.name)}</h1></div><span class="only-m">${themeBtn()}</span></div>
  <section class="today">
    <div class="l">
      <div class="big">${lead}</div>
      <div><b style="font-size:20px">${leadTxt}</b><div class="mute">Hôm nay đã làm ${done}/${SET.goal} câu · chuỗi ${streak()} ngày</div></div>
      <div class="row">
        <a class="btn" href="#/learn/run?mode=smart">${due.length ? 'Ôn câu đến hạn' : 'Học tiếp'} ${ic('right')}</a>
        ${exams.length ? `<a class="btn o" href="#/exams">Thi thử</a>` : ''}
      </div>
    </div>
    <div class="r">
      <div class="row"><b>Lịch ôn 7 ngày tới</b><span class="sp"></span><span class="mute small">theo đường cong quên</span></div>
      <div class="fc">${fc.map((n, k) => `<div class="${k ? '' : 't'}"><b>${n || ''}</b><span style="height:${Math.max(3, n / mx * 80)}px"></span>${k ? wd[new Date(now + k * DAY).getDay()] : 'Nay'}</div>`).join('')}</div>
      <div class="kpis">
        <div><b>${pct(mast.length, all.length)}%</b><span>đã thuộc (${mast.length}/${all.length})</span></div>
        <div><b>${seen.length}</b><span>câu đã gặp</span></div>
        <div><b>${(() => { let c = 0, t = 0; seen.forEach(q => { c += st(q).c; t += st(q).seen || 0 }); return t ? pct(c, t) + '%' : '–' })()}</b><span>tỉ lệ đúng</span></div>
        <div><b>${last ? last.score.toFixed(1) : '–'}</b><span>điểm thi thử gần nhất</span></div>
      </div>
    </div>
  </section>
  ${!seen.length ? `<p class="mute" style="margin-top:14px">Mới bắt đầu? Bấm <b>Học tiếp</b>: mỗi lượt ${SET.size} câu, câu sai sẽ quay lại cuối lượt và được hẹn ôn lại đúng lúc bạn sắp quên.</p>` : ''}
  <h2>Theo chương</h2>
  <div class="chs">${chs.map(c => { const q = all.filter(x => x.ch === c), m = q.filter(isMastered).length, s = q.filter(x => !isNew(x)).length, d = q.filter(x => isDue(x)).length; return `<a class="ch" href="#/learn/run?ch=${c}"><span class="k">Chương ${c}${d ? ` · <span style="color:var(--acc-ink)">${d} đến hạn</span>` : ''}</span><h3>${esc(chName(c))}</h3><div class="meter"><i style="width:${pct(m, q.length)}%;background:var(--ok)"></i><i style="width:${pct(s - m, q.length)}%;background:var(--warn)"></i></div><div class="row"><span>${q.length} câu</span><span class="sp"></span><span>${pct(m, q.length)}% đã thuộc</span></div></a>` }).join('')}</div>
  <div class="legend" style="margin-top:12px"><span><i style="background:var(--ok)"></i>Đã thuộc (nhớ ≥ 7 ngày)</span><span><i style="background:var(--warn)"></i>Đang học</span><span><i style="background:var(--soft2)"></i>Chưa làm</span></div>
  ${seen.length ? `<h2>Ước tính trí nhớ hiện tại</h2><p class="mute small" style="margin-top:-6px">Trung bình xác suất bạn còn nhớ các câu đã học, giảm dần theo thời gian kể từ lần ôn cuối.</p>
  <div class="panel ret">${chs.map(c => { const q = all.filter(x => x.ch === c && !isNew(x)); if (!q.length) return ''; const r = Math.round(q.reduce((a, x) => a + recall(x), 0) / q.length * 100); const col = r >= 80 ? 'var(--ok)' : r >= 60 ? 'var(--warn)' : 'var(--bad)'; return `<div class="rr"><span>Ch.${c} ${esc(chName(c))}</span><div class="meter"><i style="width:${r}%;background:${col}"></i></div><b>${r}%</b></div>` }).join('')}</div>` : ''}
  ${exams.length ? `<h2>Đề thi thử</h2><div class="exs">${exams.map(examCard).join('')}</div>` : ''}`);
};
function examCard(s) {
  const best = P.exams.filter(r => r.set === s.id).filter(r => r.mc).reduce((m, r) => Math.max(m, r.score), -1);
  const mc = s.qs.filter(q => q.type === 'mc').length, es = s.qs.length - mc;
  return `<a class="ex" href="#/exam/${encodeURIComponent(s.id)}"><span class="d">${best >= 0 ? best.toFixed(1) : '–'}</span><span><b>${esc(s.title)}</b><span class="mute small" style="display:block">${mc} trắc nghiệm${es ? ` + ${es} tự luận` : ''} · ${s.duration || Math.round(mc * 1.6)} phút</span>${s.verified === false ? '<span class="tag warn" style="margin-top:6px">Đáp án do Claude giải</span>' : ''}</span></a>`;
}

/* ---------- learn ---------- */
routes.learn = (p, a) => { if (p[0] === 'run') return learnRun(a); learnPick() };
function learnPick() {
  const chs = chapters(), all = studyQs();
  const sets = Object.values(SETS).filter(s => s.qs.some(q => q.type !== 'essay'));
  V(`<h1>Luyện tập</h1><p class="mute">Mỗi lượt ${SET.size} câu. Câu đến hạn ôn được ưu tiên trước, sau đó tới câu mới. Trả lời sai thì câu đó quay lại cuối lượt.</p>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr));margin-top:18px">
    <a class="ch" href="#/learn/run?mode=smart"><span class="k">Gợi ý</span><h3>Lượt học thông minh</h3><span class="mute small">${dueList().length} đến hạn · ${all.filter(isNew).length} chưa làm</span></a>
    <a class="ch" href="#/learn/run?mode=due"><span class="k">Ôn tập</span><h3>Chỉ câu đến hạn</h3><span class="mute small">${dueList().length} câu</span></a>
    <a class="ch" href="#/learn/run?mode=wrong"><span class="k">Sửa sai</span><h3>Câu từng làm sai</h3><span class="mute small">${wrongList().length} câu</span></a>
    <a class="ch" href="#/learn/run?mode=random"><span class="k">Trộn</span><h3>Ngẫu nhiên toàn bộ</h3><span class="mute small">${all.length} câu</span></a>
  </div>
  <h2>Theo chương</h2><div class="chs">${chs.map(c => { const q = all.filter(x => x.ch === c); return `<a class="ch" href="#/learn/run?ch=${c}"><span class="k">Chương ${c}</span><h3>${esc(chName(c))}</h3><span class="mute small">${q.length} câu · ${q.filter(isMastered).length} đã thuộc</span></a>` }).join('')}</div>
  <h2>Theo bộ câu hỏi</h2><div class="lib">${sets.map(s => `<div class="li"><div class="t">${esc(s.title)}<small>${KIND[s.custom ? 'custom' : s.kind] || ''} · ${s.qs.length} câu${s.verified === false ? ' · đáp án do Claude giải' : ''}</small></div><div class="meter"><i style="width:${pct(s.qs.filter(isMastered).length, s.qs.length)}%;background:var(--ok)"></i></div><a class="btn sm" href="#/learn/run?set=${encodeURIComponent(s.id)}">Luyện</a></div>`).join('')}</div>`);
}
let L = null;
function learnRun(a) {
  let pool = studyQs(), title = 'Lượt học';
  if (a.ch) { pool = pool.filter(q => q.ch === +a.ch); title = 'Chương ' + a.ch + ' · ' + chName(+a.ch) }
  if (a.set) { pool = pool.filter(q => q.set === a.set); title = SETS[a.set] ? SETS[a.set].title : title }
  if (a.mode === 'wrong') { pool = wrongList().filter(q => q.type !== 'essay'); title = 'Câu từng làm sai' }
  if (a.mode === 'marked') { pool = pool.filter(q => P.bm[q.key]); title = 'Câu đã đánh dấu' }
  if (a.keys) { const k = a.keys.split(','); pool = k.map(x => QS[x]).filter(Boolean); title = a.title || 'Ôn lại câu sai' }
  const now = Date.now(), size = +a.n || SET.size;
  let pick;
  if (a.mode === 'random') pick = shuffle(pool).slice(0, size);
  else if (a.mode === 'wrong' || a.mode === 'marked' || a.keys) pick = shuffle(pool).slice(0, Math.max(size, a.keys ? pool.length : size));
  else {
    const due = pool.filter(q => isDue(q, now)).sort((x, y) => st(x).d - st(y).d);
    const fresh = a.mode === 'due' ? [] : pool.filter(isNew);
    const later = a.mode === 'due' ? [] : pool.filter(q => !isNew(q) && !isDue(q, now)).sort((x, y) => recall(x) - recall(y));
    pick = due.concat(fresh, later).slice(0, size);
    if (a.mode === 'due') title = 'Ôn câu đến hạn';
  }
  if (!pick.length) {
    V(`<div class="qwrap"><div class="empty"><h3>${a.mode === 'due' ? 'Không có câu nào đến hạn' : 'Chưa có câu nào ở đây'}</h3><p>${a.mode === 'due' ? 'Bạn đã ôn hết phần cần ôn. Quay lại theo lịch ở trang chủ nhé.' : 'Hãy chọn chương khác hoặc thêm câu hỏi.'}</p><a class="btn p" href="#/learn">Chọn phần khác</a></div></div>`);
    return;
  }
  L = { title, queue: pick.map(q => q.key), total: pick.length, done: new Set(), first: {}, pos: 0, answered: null, right: 0, wrong: 0, back: location.hash };
  learnShow();
}
function learnShow() {
  if (L.pos >= L.queue.length) return learnEnd();
  const q = QS[L.queue[L.pos]];
  const s = st(q);
  const status = !s ? '<span class="tag">Câu mới</span>' : isDue(q) ? '<span class="tag acc">Đến hạn ôn</span>' : isMastered(q) ? '<span class="tag ok">Đã thuộc</span>' : '<span class="tag warn">Đang học</span>';
  const again = L.first[q.key] === false ? '<span class="tag bad">Làm lại</span>' : '';
  V(`<div class="qwrap">
    <div class="qtop"><a class="icon-btn" href="#/learn" aria-label="Thoát lượt học">${ic('close')}</a><div class="meter"><i style="width:${pct(L.done.size, L.total)}%;background:var(--ok)"></i></div><b>${L.done.size}/${L.total}</b></div>
    <div class="counts"><span><i style="background:var(--ok)"></i>Đúng ${L.right}</span><span><i style="background:var(--bad)"></i>Sai ${L.wrong}</span><span>${esc(L.title)}</span></div>
    ${qHTML(q, { meta: status + again })}
    <div id="after"></div>
  </div>`);
  bindQ(q, (i) => learnAnswer(q, i));
}
function qMeta(q) {
  const set = SETS[q.set];
  return `<span class="tag">${q.ch ? 'Ch.' + q.ch : ''}${q.lo ? ' · L.O.' + esc(q.lo) : ''}</span>${set && set.kind !== 'bank' ? `<span class="tag">${esc(set.short || set.title)}</span>` : ''}${q.verified ? '' : '<span class="tag warn" title="Đáp án không có sẵn trong đề gốc, Claude tự giải. Hãy kiểm tra lại.">Đáp án do Claude giải</span>'}`;
}
function qHTML(q, o = {}) {
  const long = q.opts.some(x => x.length > 34 || /\n/.test(x));
  const marked = P.bm[q.key];
  return `<div class="q">
    <div class="qmeta">${o.meta || ''}${qMeta(q)}<span class="sp"></span><button class="icon-btn${marked ? ' on' : ''}" id="bm" aria-label="Đánh dấu câu này" title="Đánh dấu (phím F)">${ic('mark')}</button></div>
    <p class="qtext${q.text.length > 220 ? ' long' : ''}">${fmt(q.text)}</p>${codeBlock(q.code)}
    ${q.type === 'mc' ? `<div class="opts${long ? '' : ' two'}">${q.opts.map((t, i) => `<button class="opt" data-i="${i}"><span class="k">${LET[i]}</span><span class="t">${fmt(t)}</span></button>`).join('')}</div>`
      : `<div class="row"><button class="btn p" id="reveal">Hiện đáp án mẫu</button><span class="keys">Tự trả lời trong đầu hoặc ra giấy trước</span></div>`}
  </div>`;
}
function modelHTML(q) {
  const out = []; let code = [];
  const flush = () => { if (code.length) { out.push(codeBlock(code)); code = [] } };
  q.model.forEach(m => { if ('c' in m) code.push(m.c); else { flush(); out.push(`<p>${fmt(m.t)}</p>`) } }); flush();
  return `<div class="model">${out.join('')}</div>`;
}
function explainHTML(q, chosen) {
  const ok = chosen === q.ans;
  const cls = chosen == null ? 'neu' : ok ? 'ok' : 'bad';
  const head = chosen == null ? `Đáp án đúng: ${LET[q.ans]}` : ok ? `${ic('check')}Chính xác` : `${ic('close')}Chưa đúng, đáp án là ${LET[q.ans]}`;
  return `<div class="fb ${cls}"><div class="h">${head}</div><div class="x">${fmt(q.ex || 'Chưa có giải thích.')}</div></div>`;
}
function bindQ(q, onPick) {
  $('#bm').onclick = () => toggleBm(q);
  $$('.opt').forEach(b => b.onclick = () => onPick(+b.dataset.i));
  const r = $('#reveal'); if (r) r.onclick = () => onPick(null);
  window.onkeydown = e => {
    if (e.target.matches('input,textarea,select')) return;
    const k = e.key.toUpperCase();
    if (/^[1-6]$/.test(k) || /^[A-F]$/.test(k) && k !== 'F') { const i = /\d/.test(k) ? +k - 1 : LET.indexOf(k); const b = $(`.opt[data-i="${i}"]`); if (b && !b.disabled) b.click() }
    else if (k === 'F') toggleBm(q);
    else if (k === 'ENTER' || k === ' ') { const n = $('#next'); if (n) { e.preventDefault(); n.click() } else if (r && k === ' ') { e.preventDefault(); r.click() } }
  };
}
function toggleBm(q) { if (P.bm[q.key]) delete P.bm[q.key]; else P.bm[q.key] = Date.now(); saveP(); const b = $('#bm'); if (b) b.classList.toggle('on', !!P.bm[q.key]); toast(P.bm[q.key] ? 'Đã đánh dấu câu này' : 'Đã bỏ đánh dấu') }
function learnAnswer(q, i) {
  if (L.answered === q.key) return;
  L.answered = q.key;
  if (q.type === 'mc') {
    const ok = i === q.ans;
    $$('.opt').forEach(b => { const j = +b.dataset.i; b.disabled = true; b.classList.add(j === q.ans ? 'ok' : j === i ? 'bad' : 'dim') });
    $('#after').innerHTML = explainHTML(q, i) + nextBar();
    settle(q, ok);
  } else {
    $('#reveal').parentElement.remove();
    $('#after').innerHTML = `<div class="fb neu"><div class="h">Đáp án mẫu</div>${modelHTML(q)}${q.ex ? `<div class="x" style="margin-top:8px">${fmt(q.ex)}</div>` : ''}</div>
    <div class="qfoot"><span class="keys">Bạn trả lời được không?</span><span class="sp"></span><button class="btn" id="selfNo">Chưa được</button><button class="btn p" id="selfOk">Được</button></div>`;
    $('#selfNo').onclick = () => { settle(q, false); L.pos++; L.answered = null; learnShow() };
    $('#selfOk').onclick = () => { settle(q, true); L.pos++; L.answered = null; learnShow() };
  }
}
function settle(q, ok) {
  if (!(q.key in L.first)) { L.first[q.key] = ok; grade(q.key, ok) }
  if (ok) { L.done.add(q.key); L.right++ }
  else { L.wrong++; const at = Math.min(L.queue.length, L.pos + 4); L.queue.splice(at, 0, q.key) }
}
function nextBar() {
  setTimeout(() => { const n = $('#next'); if (n) { n.onclick = () => { L.pos++; L.answered = null; learnShow() }; n.focus({ preventScroll: true }) } });
  return `<div class="qfoot"><span class="keys"><kbd>1</kbd>–<kbd>4</kbd> chọn · <kbd>Enter</kbd> tiếp · <kbd>F</kbd> đánh dấu</span><span class="sp"></span><button class="btn p" id="next">Tiếp tục ${ic('right')}</button></div>`;
}
function learnEnd() {
  const firstOk = Object.values(L.first).filter(Boolean).length, n = Object.keys(L.first).length;
  const missed = Object.keys(L.first).filter(k => !L.first[k]);
  const nextDue = Object.keys(L.first).map(k => P.srs[k]).filter(Boolean).map(s => s.d).sort((a, b) => a - b)[0];
  V(`<div class="qwrap"><section class="today" style="grid-template-columns:1fr">
    <div class="l"><div class="big">${pct(firstOk, n)}%</div><b style="font-size:22px">Xong lượt: đúng ngay lần đầu ${firstOk}/${n} câu</b>
    <div class="mute">${missed.length ? `${missed.length} câu trả lời sai đã được hẹn ôn lại sau 10 phút.` : 'Không sai câu nào.'} ${nextDue ? 'Lần ôn kế tiếp: ' + when(nextDue) + '.' : ''}</div>
    <div class="row"><a class="btn" href="${esc(L.back)}" id="again">Lượt tiếp theo ${ic('right')}</a><a class="btn o" href="#/home">Về trang chủ</a></div></div></section>
    ${missed.length ? `<h2>Câu cần chú ý</h2><div class="rlist">${missed.map(k => reviewItem(QS[k], null)).join('')}</div>` : ''}</div>`);
  $('#again').onclick = e => { e.preventDefault(); render() };
}
function when(t) { const d = Math.round((dayStart(t) - dayStart()) / DAY); if (t - Date.now() < 3600e3) return 'trong vài phút tới'; if (d <= 0) return 'hôm nay'; if (d === 1) return 'ngày mai'; return 'sau ' + d + ' ngày' }

/* ---------- exams ---------- */
routes.exams = () => {
  const exams = Object.values(SETS).filter(s => s.kind === 'exam');
  const run = P.run;
  V(`<h1>Thi thử</h1><p class="mute">Làm như thi thật: có giờ, đánh dấu câu để xem lại, chỉ hiện đáp án sau khi nộp bài.</p>
  ${run && SETS[run.set] || run && run.set === '__random' ? `<div class="panel row" style="margin-top:16px;border-color:var(--acc)"><div><b>Bạn đang làm dở: ${esc(run.title)}</b><div class="mute small">Đã trả lời ${Object.keys(run.ans).length}/${run.keys.length} câu</div></div><span class="sp"></span><a class="btn a" href="#/exam/resume">Làm tiếp</a></div>` : ''}
  <h2>Đề có sẵn</h2>${exams.length ? `<div class="exs">${exams.map(examCard).join('')}</div>` : '<div class="empty">Chưa có đề thi nào. Hãy thêm một bộ câu hỏi loại "Đề thi".</div>'}
  <h2>Đề ngẫu nhiên</h2>
  <div class="panel"><div class="row">
    <label class="field">Số câu<select id="rn" class="in">${[20, 30, 40, 50, 60].map(n => `<option${n === 40 ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="field">Thời gian (phút)<select id="rt" class="in">${[30, 45, 60, 80, 90].map(n => `<option${n === 80 ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="field">Lấy từ<select id="rs" class="in"><option value="all">Mọi câu, rải đều các chương</option><option value="weak">Ưu tiên chương yếu</option></select></label>
    <span class="sp"></span><button class="btn p" id="rgo">Bắt đầu</button></div></div>
  ${P.exams.length ? `<h2>Lịch sử</h2><div class="lib">${P.exams.slice(0, 12).map((r, i) => `<div class="li"><div class="t">${esc(r.title)}<small>${new Date(r.at).toLocaleString('vi-VN')} · ${r.mc ? r.right + '/' + r.mc + ' câu đúng' : 'tự luận'} · ${Math.round(r.secs / 60)} phút</small></div><div class="meter"><i style="width:${r.mc ? r.score * 10 : 0}%;background:${r.score >= 5 ? 'var(--ok)' : 'var(--bad)'}"></i></div><a class="btn sm" href="#/result/${i}">${r.mc ? r.score.toFixed(1) + ' điểm' : 'Tự chấm'}</a></div>`).join('')}</div>` : ''}`);
  $('#rgo').onclick = () => {
    const n = +$('#rn').value, mode = $('#rs').value;
    const pool = Object.values(QS).filter(q => q.type === 'mc' && q.kind !== 'exam');
    const chs = chapters(); let keys = [];
    const w = c => mode === 'weak' ? 1.5 - (pool.filter(q => q.ch === c && !isNew(q)).reduce((a, q) => a + recall(q), 0) / Math.max(1, pool.filter(q => q.ch === c).length)) : 1;
    const tot = chs.reduce((a, c) => a + w(c), 0);
    chs.forEach(c => { const k = Math.round(n * w(c) / tot); keys.push(...shuffle(pool.filter(q => q.ch === c)).slice(0, k).map(q => q.key)) });
    keys = shuffle(keys).slice(0, n);
    startExam({ set: '__random', title: `Đề ngẫu nhiên ${n} câu`, keys, mins: +$('#rt').value });
  };
};
routes.exam = p => {
  if (p[0] === 'resume' && P.run) return examShow();
  const s = SETS[decodeURIComponent(p[0] || '')];
  if (!s) return go('#/exams');
  if (P.run && P.run.set === s.id) return examShow();
  const mc = s.qs.filter(q => q.type === 'mc').length;
  startExam({ set: s.id, title: s.title, keys: s.qs.map(q => q.key), mins: s.duration || Math.round(mc * 1.6) });
};
function startExam(o) {
  if (P.run && !confirm('Bạn đang làm dở một đề khác. Bỏ đề đó để bắt đầu đề mới?')) return go('#/exam/resume');
  P.run = Object.assign({ ans: {}, text: {}, flag: {}, cur: 0, start: Date.now() }, o); saveP(); examShow();
}
let TMR = null;
const stopTimer = () => { clearInterval(TMR); TMR = null };
function examShow() {
  const R = P.run; if (!R) return go('#/exams');
  const q = QS[R.keys[R.cur]];
  if (!q) { R.keys = R.keys.filter(k => QS[k]); R.cur = 0; saveP(); if (!R.keys.length) { P.run = null; saveP(); return go('#/exams') } return examShow() }
  const n = R.keys.length;
  V(`<div class="row" style="margin-bottom:20px"><div><h1 style="font-size:32px">${esc(R.title)}</h1><span class="mute small">Đáp án chỉ hiện sau khi nộp bài</span></div><span class="sp"></span><span class="timer" id="tm">--:--</span><button class="btn a" id="submit">Nộp bài</button></div>
  <div class="exam"><div>
    <div class="qmeta"><span class="tag acc">Câu ${R.cur + 1}/${n}</span>${qMeta(q)}<span class="sp"></span><button class="icon-btn${R.flag[q.key] ? ' on' : ''}" id="fl" aria-label="Gắn cờ xem lại" title="Gắn cờ (phím F)">${ic('flag')}</button></div>
    <p class="qtext${q.text.length > 220 ? ' long' : ''}">${fmt(q.text)}</p>${codeBlock(q.code)}
    ${q.type === 'mc' ? `<div class="opts">${q.opts.map((t, i) => `<button class="opt${R.ans[q.key] === i ? ' sel' : ''}" data-i="${i}"><span class="k">${LET[i]}</span><span class="t">${fmt(t)}</span></button>`).join('')}</div>`
      : `<textarea class="ans" id="essay" placeholder="Viết câu trả lời hoặc đoạn code của bạn…">${esc(R.text[q.key] || '')}</textarea><p class="mute small">Câu tự luận không tự chấm; sau khi nộp bạn sẽ so với đáp án mẫu.</p>`}
    <div class="qfoot"><button class="btn" id="prev"${R.cur ? '' : ' disabled'}>${ic('left')}Câu trước</button><span class="sp"></span><span class="keys"><kbd>←</kbd><kbd>→</kbd> chuyển câu</span><button class="btn p" id="nx"${R.cur < n - 1 ? '' : ' disabled'}>Câu sau ${ic('right')}</button></div>
  </div>
  <aside class="navp panel"><b>Danh sách câu</b>
    <div class="navg">${R.keys.map((k, i) => `<button class="${(R.ans[k] != null || R.text[k]) ? 'a' : ''}${R.flag[k] ? ' f' : ''}${i === R.cur ? ' cur' : ''}" data-j="${i}" aria-label="Câu ${i + 1}">${i + 1}</button>`).join('')}</div>
    <div class="legend" style="flex-direction:column;gap:6px"><span><i style="background:var(--soft2)"></i>Đã trả lời (${R.keys.filter(k => R.ans[k] != null || R.text[k]).length})</span><span><i style="border:1.5px solid var(--line)"></i>Chưa trả lời</span><span><i style="background:var(--acc);border-radius:50%"></i>Gắn cờ (${Object.keys(R.flag).length})</span></div>
  </aside></div>`);
  const goTo = j => { R.cur = Math.max(0, Math.min(n - 1, j)); saveP(); examShow() };
  $$('.opt').forEach(b => b.onclick = () => { R.ans[q.key] = +b.dataset.i; saveP(); $$('.opt').forEach(x => x.classList.toggle('sel', x === b)); const g = $(`.navg [data-j="${R.cur}"]`); g && g.classList.add('a') });
  const ta = $('#essay'); if (ta) ta.oninput = () => { R.text[q.key] = ta.value; saveP() };
  $('#fl').onclick = () => { if (R.flag[q.key]) delete R.flag[q.key]; else R.flag[q.key] = 1; saveP(); examShow() };
  $('#prev').onclick = () => goTo(R.cur - 1); $('#nx').onclick = () => goTo(R.cur + 1);
  $$('.navg button').forEach(b => b.onclick = () => goTo(+b.dataset.j));
  $('#submit').onclick = () => { const left = R.keys.filter(k => QS[k] && QS[k].type === 'mc' && R.ans[k] == null).length; if (!left || confirm(`Còn ${left} câu chưa trả lời. Nộp bài luôn?`)) submitExam() };
  window.onkeydown = e => {
    if (e.target.matches('input,textarea,select')) return;
    const k = e.key.toUpperCase();
    if (k === 'ARROWRIGHT') goTo(R.cur + 1); else if (k === 'ARROWLEFT') goTo(R.cur - 1);
    else if (k === 'F') $('#fl').click();
    else if (/^[1-6]$/.test(k) || /^[A-E]$/.test(k)) { const i = /\d/.test(k) ? +k - 1 : LET.indexOf(k); const b = $(`.opt[data-i="${i}"]`); b && b.click() }
  };
  const tick = () => {
    const left = R.start + R.mins * MIN - Date.now(), el = $('#tm'); if (!el) return stopTimer();
    if (left <= 0) { stopTimer(); toast('Hết giờ, bài đã được nộp'); return submitExam() }
    const m = Math.floor(left / MIN), s = Math.floor(left % MIN / 1000);
    el.innerHTML = `${ic('exam')}${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; el.classList.toggle('low', left < 5 * MIN);
  };
  stopTimer(); tick(); TMR = setInterval(tick, 1000);
}
function submitExam() {
  const R = P.run; if (!R) return;
  const keys = R.keys.filter(k => QS[k]);
  const mcKeys = keys.filter(k => QS[k].type === 'mc');
  let right = 0; const byCh = {};
  mcKeys.forEach(k => { const q = QS[k], ok = R.ans[k] === q.ans; if (ok) right++; const c = byCh[q.ch] = byCh[q.ch] || [0, 0]; c[1]++; if (ok) c[0]++; if (R.ans[k] != null) grade(k, ok) });
  const res = { set: R.set, title: R.title, at: Date.now(), secs: Math.round((Date.now() - R.start) / 1000), keys, ans: R.ans, text: R.text, flag: R.flag, right, mc: mcKeys.length, byCh, score: mcKeys.length ? Math.round(right / mcKeys.length * 100) / 10 : 0 };
  P.exams.unshift(res); P.exams = P.exams.slice(0, 40); P.run = null; saveP();
  go('#/result/0');
}
routes.result = (p, a) => {
  const r = P.exams[+p[0] || 0]; if (!r) return go('#/exams');
  const f = a.f || 'all';
  const items = r.keys.map((k, i) => ({ q: QS[k], i, k })).filter(x => x.q);
  const status = x => x.q.type !== 'mc' ? 'essay' : r.ans[x.k] == null ? 'skip' : r.ans[x.k] === x.q.ans ? 'ok' : 'bad';
  const cnt = s => items.filter(x => status(x) === s).length;
  const shown = items.filter(x => f === 'all' || (f === 'flag' ? r.flag[x.k] : status(x) === f));
  const wrongKeys = items.filter(x => ['bad', 'skip'].includes(status(x))).map(x => x.k);
  V(`<div class="row"><div><span class="mute small">Kết quả · ${new Date(r.at).toLocaleString('vi-VN')}</span><h1>${esc(r.title)}</h1></div></div>
  <div class="res">
    <div class="score"><div class="big">${r.mc ? r.score.toFixed(1) + '<small> / 10</small>' : '<span style="font-size:40px;letter-spacing:0;white-space:nowrap">Tự chấm</span>'}</div><div style="opacity:.75">Làm trong ${Math.floor(r.secs / 60)} phút ${r.secs % 60} giây</div>
      <div class="three"${r.mc ? '' : ' style="display:none"'}><div><b>${cnt('ok')}</b><span>Đúng</span></div><div><b>${cnt('bad')}</b><span>Sai</span></div><div><b>${cnt('skip')}</b><span>Bỏ trống</span></div></div>
      ${wrongKeys.length ? `<a class="btn a" href="#/learn/run?keys=${encodeURIComponent(wrongKeys.join(','))}&title=${encodeURIComponent('Ôn lại câu sai: ' + r.title)}">Ôn lại ${wrongKeys.length} câu sai</a>` : ''}
      ${SETS[r.set] ? `<a class="btn o" href="#/exam/${encodeURIComponent(r.set)}">Làm lại đề</a>` : `<a class="btn o" href="#/exams">Đề khác</a>`}
    </div>
    <div class="panel bych"><b>Theo chương: chỗ cần ôn thêm</b>
      ${Object.keys(r.byCh).sort((a, b) => a - b).map(c => { const [o, t] = r.byCh[c], v = pct(o, t); return `<div class="rr"><span>${+c ? 'Ch.' + c + ' ' + esc(chName(+c)) : 'Khác'}</span><div class="meter"><i style="width:${v}%;background:${v >= 80 ? 'var(--ok)' : v >= 50 ? 'var(--warn)' : 'var(--bad)'}"></i></div><b>${o}/${t}</b></div>` }).join('')}
    </div>
  </div>
  <h2>Xem lại từng câu</h2>
  <div class="seg" style="margin-bottom:14px">${[['all', 'Tất cả', items.length], ['bad', 'Sai', cnt('bad')], ['skip', 'Bỏ trống', cnt('skip')], ['flag', 'Gắn cờ', Object.keys(r.flag || {}).length], ['essay', 'Tự luận', cnt('essay')]].filter(x => x[2] || x[0] === 'all').map(([k, t, n]) => `<button class="${f === k ? 'on' : ''}" data-f="${k}">${t} ${n}</button>`).join('')}</div>
  <div class="rlist">${shown.map(x => reviewItem(x.q, r, x.i)).join('') || '<div class="empty">Không có câu nào.</div>'}</div>`);
  $$('.seg button').forEach(b => b.onclick = () => go(`#/result/${+p[0] || 0}?f=${b.dataset.f}`));
};
function reviewItem(q, r, i) {
  const k = q.key, chosen = r ? r.ans[k] : null;
  const s = q.type !== 'mc' ? 'essay' : !r ? 'bad' : chosen == null ? 'skip' : chosen === q.ans ? 'ok' : 'bad';
  const label = { ok: 'Đúng', bad: 'Sai', skip: 'Bỏ trống', essay: 'Tự luận' }[s];
  const sub = q.type === 'mc' ? (r ? (chosen == null ? 'Chưa trả lời' : `Bạn chọn ${LET[chosen]}`) + ` · Đáp án ${LET[q.ans]}` : `Đáp án ${LET[q.ans]}`) : 'So sánh với đáp án mẫu';
  return `<details class="ri"${s === 'bad' && !r ? ' open' : ''}><summary><span class="no ${s === 'ok' ? 'ok' : s === 'bad' ? 'bad' : ''}">${i != null ? i + 1 : ic('wrong')}</span><span class="s"><div>${esc(q.text.split('\n')[0])}</div><span class="mute small">${sub}</span></span>${r && r.flag && r.flag[k] ? `<span class="tag acc">${ic('flag')}</span>` : ''}<span class="tag ${s === 'ok' ? 'ok' : s === 'bad' ? 'bad' : ''}">${label}</span></summary>
    <div class="body"><div class="qmeta">${qMeta(q)}</div><p class="qtext" style="font-size:17px">${fmt(q.text)}</p>${codeBlock(q.code)}
    ${q.type === 'mc' ? `<div class="opts">${q.opts.map((t, j) => `<div class="opt ${j === q.ans ? 'ok' : j === chosen ? 'bad' : 'dim'}"><span class="k">${LET[j]}</span><span class="t">${fmt(t)}</span></div>`).join('')}</div>${explainHTML(q, r ? (chosen == null ? null : chosen) : null)}`
      : `${r && r.text[k] ? `<p class="mute small">Bài làm của bạn:</p><pre class="code"><code>${esc(r.text[k])}</code></pre>` : ''}<div class="fb neu"><div class="h">Đáp án mẫu</div>${modelHTML(q)}${q.ex ? `<div class="x">${fmt(q.ex)}</div>` : ''}</div>`}</div></details>`;
}

/* ---------- flashcards ---------- */
let C = null;
routes.cards = (p, a) => {
  const cards = Object.values(QS).filter(q => q.type === 'card');
  if (!a.go) {
    const chs = [...new Set(cards.map(q => q.ch))].sort((x, y) => x - y);
    V(`<h1>Flashcard lý thuyết</h1><p class="mute">Lật thẻ, tự trả lời rồi chấm mình. Thẻ “chưa nhớ” sẽ quay lại sớm, thẻ “đã nhớ” được giãn dần lịch ôn.</p>
    ${cards.length ? `<div class="chs" style="margin-top:18px"><a class="ch" href="#/cards?go=1"><span class="k">${cards.filter(q => isDue(q)).length} đến hạn · ${cards.filter(isNew).length} mới</span><h3>Tất cả thẻ</h3><span class="mute small">${cards.length} thẻ</span></a>${chs.map(c => { const q = cards.filter(x => x.ch === c); return `<a class="ch" href="#/cards?go=1&ch=${c}"><span class="k">Chương ${c}</span><h3>${esc(chName(c))}</h3><span class="mute small">${q.length} thẻ · ${q.filter(isMastered).length} đã nhớ</span></a>` }).join('')}</div>` : '<div class="empty" style="margin-top:18px"><h3>Môn này chưa có flashcard</h3><p>Thêm câu với đáp án là <code>~</code> ở trang Thêm câu hỏi.</p></div>'}`);
    return;
  }
  let pool = cards.filter(q => !a.ch || q.ch === +a.ch);
  const now = Date.now();
  pool = pool.filter(q => isDue(q, now)).concat(pool.filter(isNew), shuffle(pool.filter(q => !isNew(q) && !isDue(q, now))));
  C = { list: pool.slice(0, 30).map(q => q.key), i: 0, ok: 0, back: a.ch };
  cardShow();
};
function cardShow() {
  if (C.i >= C.list.length) {
    V(`<div class="qwrap"><div class="empty"><h3>Xong ${C.list.length} thẻ</h3><p>Đã nhớ ${C.ok}/${C.list.length}. Thẻ chưa nhớ sẽ xuất hiện lại trong lần ôn tới.</p><div class="row" style="justify-content:center"><a class="btn p" href="#/cards">Chọn bộ thẻ khác</a><a class="btn" href="#/home">Về trang chủ</a></div></div></div>`); return;
  }
  const q = QS[C.list[C.i]];
  V(`<div class="qwrap"><div class="qtop"><a class="icon-btn" href="#/cards" aria-label="Thoát">${ic('close')}</a><div class="meter"><i style="width:${pct(C.i, C.list.length)}%;background:var(--acc)"></i></div><b>${C.i + 1}/${C.list.length}</b></div>
  <div class="card3" id="card"><div class="in">
    <div class="face front"><span class="tag" style="margin-bottom:14px">Ch.${q.ch} · ${esc(chName(q.ch))}</span><div class="t">${fmt(q.text)}</div>${codeBlock(q.code)}<span class="hint">Bấm vào thẻ hoặc phím Space để lật</span></div>
    <div class="face back">${modelHTML(q)}</div>
  </div></div>
  <div class="cardbtns"><button class="btn" id="cNo">Chưa nhớ <kbd>1</kbd></button><button class="btn p" id="cOk">Đã nhớ <kbd>2</kbd></button></div></div>`);
  const card = $('#card');
  card.onclick = () => card.classList.toggle('flip');
  const ans = ok => { grade(q.key, ok); if (ok) C.ok++; else C.list.push(q.key); C.i++; cardShow() };
  $('#cNo').onclick = () => ans(false); $('#cOk').onclick = () => ans(true);
  window.onkeydown = e => { if (e.key === ' ') { e.preventDefault(); card.click() } else if (e.key === '1') ans(false); else if (e.key === '2') ans(true) };
}

/* ---------- wrong / marked ---------- */
routes.wrong = () => listPage('Câu làm sai', 'Những câu bạn từng trả lời sai và chưa thuộc lại. Mỗi lần ôn đúng, câu sẽ được giãn lịch; khi nhớ được 7 ngày trở lên thì câu tự rời khỏi danh sách.', wrongList().sort((a, b) => st(b).l - st(a).l), 'wrong');
routes.marked = () => listPage('Đã đánh dấu', 'Câu bạn đánh dấu bằng nút ở góc câu hỏi hoặc phím F.', Object.values(QS).filter(q => P.bm[q.key]), 'marked');
function listPage(t, sub, list, mode) {
  V(`<div class="row"><div><h1>${t}</h1><p class="mute">${sub}</p></div><span class="sp"></span>${list.length ? `<a class="btn p" href="#/learn/run?mode=${mode}">Luyện ${Math.min(list.length, SET.size)} câu</a>` : ''}</div>
  <div class="rlist" style="margin-top:12px">${list.length ? list.map(q => reviewItem(q, null)).join('') : `<div class="empty"><h3>Chưa có câu nào</h3><p>${mode === 'wrong' ? 'Tuyệt, hoặc bạn chưa bắt đầu luyện.' : 'Bấm biểu tượng đánh dấu khi gặp câu muốn xem lại.'}</p></div>`}</div>`);
}

/* ---------- library ---------- */
routes.library = (p, a) => {
  if (p[0]) return libSet(decodeURIComponent(p[0]));
  const groups = ['bank', 'theory', 'cards', 'exam'];
  const sets = Object.values(SETS);
  const total = Object.keys(QS).length;
  V(`<h1>Thư viện câu hỏi</h1><p class="mute">${total} câu trong ${sets.length} bộ. Tìm theo nội dung câu hỏi, code hoặc giải thích.</p>
  <label class="search" style="margin:16px 0 6px">${ic('search')}<input id="sq" placeholder="Ví dụ: fopen, con trỏ, switch, %05d…" value="${esc(a.q || '')}" aria-label="Tìm câu hỏi"></label>
  <div id="sres"></div>
  <div id="sets">${groups.concat(['custom']).map(g => { const ss = sets.filter(s => (s.custom ? 'custom' : s.kind) === g); return ss.length ? `<h2>${KIND[g]}</h2><div class="lib">${ss.map(s => `<div class="li"><div class="t">${esc(s.title)}<small>${s.qs.length} câu${s.source ? ' · ' + esc(s.source) : ''}${s.verified === false ? ' · đáp án do Claude giải' : ''}</small></div><div class="meter"><i style="width:${pct(s.qs.filter(isMastered).length, s.qs.length)}%;background:var(--ok)"></i></div><div class="row"><a class="btn sm ghost" href="#/library/${encodeURIComponent(s.id)}">Xem</a>${s.kind === 'exam' ? `<a class="btn sm" href="#/exam/${encodeURIComponent(s.id)}">Thi</a>` : s.kind === 'cards' ? `<a class="btn sm" href="#/cards?go=1${s.ch ? '&ch=' + s.ch : ''}">Học thẻ</a>` : `<a class="btn sm" href="#/learn/run?set=${encodeURIComponent(s.id)}">Luyện</a>`}</div></div>`).join('')}</div>` : '' }).join('')}</div>`);
  const sq = $('#sq');
  const run = () => {
    const t = sq.value.trim().toLowerCase();
    $('#sets').style.display = t ? 'none' : '';
    if (!t) { $('#sres').innerHTML = ''; return }
    const hits = Object.values(QS).filter(q => (q.text + '\n' + q.code.join('\n') + '\n' + q.opts.join('\n') + '\n' + q.ex + q.model.map(m => m.t || m.c).join('\n')).toLowerCase().includes(t)).slice(0, 60);
    $('#sres').innerHTML = `<p class="mute small">${hits.length >= 60 ? 'Hơn 60' : hits.length} kết quả</p><div class="rlist">${hits.map(q => reviewItem(q, null)).join('')}</div>`;
  };
  sq.oninput = run; if (a.q) run(); sq.focus();
};
function libSet(id) {
  const s = SETS[id]; if (!s) return go('#/library');
  V(`<div class="row"><div><a class="mute small" href="#/library">← Thư viện</a><h1>${esc(s.title)}</h1><p class="mute">${s.qs.length} câu · ${KIND[s.custom ? 'custom' : s.kind]}${s.source ? ' · ' + esc(s.source) : ''}</p></div><span class="sp"></span>
  ${s.custom ? `<button class="btn" id="exp">Xuất file</button><button class="btn" id="del">Xóa bộ</button>` : ''}</div>
  ${s.note ? `<div class="fb neu" style="margin-bottom:14px">${fmt(s.note)}</div>` : ''}
  <div class="rlist">${s.qs.map((q, i) => reviewItem(q, null, i)).join('')}</div>`);
  if (s.custom) {
    $('#del').onclick = () => { if (!confirm(`Xóa bộ "${s.title}" (${s.qs.length} câu)? Tiến độ học của các câu này cũng mất.`)) return; const c = (ld('qb.c.' + SUBJ.id) || []).filter(x => x.id !== id); sv('qb.c.' + SUBJ.id, c); openSubject(SUBJ.id).then(() => go('#/library')) };
    $('#exp').onclick = () => download(s.id + '.txt', s.raw, 'text/plain');
  }
}

/* ---------- add ---------- */
const SAMPLE = `@M01 | 2.1 | C | i++ trả về giá trị cũ rồi mới tăng, nên in 5 rồi tới 6.
T: 3
S: Slide Ch03, trang 31
Q: Kết quả xuất ra của đoạn chương trình sau là gì?
> int i = 5;
> printf("%d ", i++);
> printf("%d", i);
A. \`5 5\`
B. \`6 6\`
C. \`5 6\`
D. \`6 5\``;
routes.add = (p, a) => {
  const mine = ld('qb.c.' + SUBJ.id) || [];
  V(`<h1>Thêm câu hỏi</h1><p class="mute">Dán câu hỏi theo định dạng bên dưới, hoặc kéo thả file .txt / .json. Bên phải là bản xem trước để bạn kiểm tra trước khi lưu.</p>
  <div class="panel" style="margin-top:16px${a.newsubject ? ';border-color:var(--acc)' : ''}"><b>Môn học mới</b><p class="mute small" style="margin:4px 0 10px">Tạo một môn khác để ôn (ví dụ Giải tích, Vật lý). Sau đó chọn môn ở menu trái và thêm câu hỏi vào đây.</p>
    <div class="row"><input class="in" id="nsName" placeholder="Tên môn, ví dụ: Giải tích 1" style="flex:2"><input class="in" id="nsCode" placeholder="Mã môn, ví dụ: MT1003" style="flex:1"><button class="btn" id="nsGo">Tạo môn</button></div></div>
  <div class="addg">
    <div>
      <div class="row" style="align-items:flex-end">
        <label class="field" style="flex:2">Lưu vào<select id="tgt">${mine.map(s => `<option value="${esc(s.id)}">${esc(s.title)}</option>`).join('')}<option value="__new" selected>+ Bộ mới…</option></select></label>
        <label class="field" style="flex:1">Loại<select id="kind"><option value="bank">Ngân hàng</option><option value="exam">Đề thi</option><option value="theory">Lý thuyết</option><option value="cards">Flashcard</option></select></label>
      </div>
      <div class="row" id="newRow" style="margin-top:10px"><input class="in" id="title" placeholder="Tên bộ, ví dụ: Đề giữa kỳ 2025" style="flex:2"><input class="in" id="ch" type="number" min="0" placeholder="Chương" style="flex:1" aria-label="Chương mặc định"><input class="in" id="dur" type="number" min="0" placeholder="Phút (đề thi)" style="flex:1" aria-label="Thời gian làm bài"></div>
      <div class="drop" id="drop" style="margin:12px 0">Kéo thả file .txt hoặc .json vào đây, hoặc <label style="color:var(--acc-ink);cursor:pointer;font-weight:600">chọn file<input type="file" id="file" accept=".txt,.json,.md" hidden></label></div>
      <textarea class="src" id="src" spellcheck="false" placeholder="Dán câu hỏi vào đây">${esc(SAMPLE)}</textarea>
      <div class="row" style="margin-top:12px"><span id="cnt" class="small"></span><span class="sp"></span><button class="btn p" id="save">Lưu vào thư viện</button></div>
    </div>
    <div>
      <div class="seg" style="margin-bottom:12px"><button class="on" data-t="prev">Xem trước</button><button data-t="help">Định dạng</button></div>
      <div id="pane"></div>
    </div>
  </div>
  <h2>Sao lưu</h2><div class="panel row"><div style="flex:1"><b>Xuất / nhập toàn bộ dữ liệu của môn này</b><div class="mute small">Gồm các bộ câu bạn thêm và tiến độ học. Dùng để chuyển sang máy khác.</div></div><button class="btn" id="bk">Xuất file sao lưu</button><label class="btn">Nhập file sao lưu<input type="file" id="bkIn" accept=".json" hidden></label></div>`);
  const src = $('#src'), tgt = $('#tgt');
  let tab = 'prev';
  const help = `<div class="help"><p>Mỗi câu bắt đầu bằng dòng <code>@</code>. Các dòng không bắt buộc có thể bỏ.</p><pre>@ID | L.O | Đáp án | Giải thích ngắn
T: 3                 (chương, tùy chọn)
S: Slide Ch03 tr.12  (nguồn để xem lại)
Q: Nội dung câu hỏi, dùng \`code\` cho mã
Q: (có thể thêm dòng Q: nữa)
> dòng code (tùy chọn)
A. phương án A
B. phương án B
C. ...
D. ...
E: giải thích thêm (tùy chọn)</pre>
<p><b>Câu tự luận:</b> đáp án là <code>*</code>, đáp án mẫu viết ở các dòng <code>=</code>, dòng code trong đáp án viết <code>=></code>.</p>
<p><b>Flashcard:</b> đáp án là <code>~</code>, mặt trước là dòng <code>Q:</code>, mặt sau là các dòng <code>=</code>.</p>
<pre>@F01 | 6.1 | ~ |
T: 8
Q: Toán tử & và * khác nhau thế nào?
= &x lấy địa chỉ của x; *p lấy giá trị tại địa chỉ p.
=> int x = 5; int *p = &x; *p = 7;</pre>
<p><b>File .json</b> có dạng <code>{"title": "...", "kind": "bank", "ch": 3, "raw": "..."}</code> hoặc là file sao lưu của ứng dụng.</p>
<p>Mẹo: nhờ AI chuyển đề PDF sang định dạng này rồi dán vào. Câu nào sai định dạng sẽ được báo bên phải.</p></div>`;
  const preview = () => {
    const tmp = { id: 'preview', ch: +$('#ch').value || 0 };
    const { qs, errs } = parse(src.value, tmp);
    $('#cnt').innerHTML = `<b>${qs.length}</b> câu hợp lệ${errs.length ? ` · <span class="err">${errs.length} lỗi</span>` : ''}`;
    $('#save').disabled = !qs.length;
    if (tab === 'help') { $('#pane').innerHTML = help; return }
    $('#pane').innerHTML = `${errs.length ? `<div class="fb bad" style="margin:0 0 12px">${errs.map(e => `<div class="err">${esc(e)}</div>`).join('')}</div>` : ''}<div class="prev">${qs.map(q => `<div class="pq"><div class="qmeta"><span class="tag">${esc(q.id)}</span>${q.ch ? `<span class="tag">Ch.${q.ch}</span>` : ''}${q.type !== 'mc' ? `<span class="tag acc">${q.type === 'card' ? 'Flashcard' : 'Tự luận'}</span>` : ''}</div><p class="qtext${q.text.length > 220 ? ' long' : ''}">${fmt(q.text)}</p>${codeBlock(q.code)}${q.type === 'mc' ? q.opts.map((o, i) => `<div class="o${i === q.ans ? ' ok' : ''}">${LET[i]}. ${fmt(o)}${i === q.ans ? ' ✓' : ''}</div>`).join('') : modelHTML(q)}${q.ex ? `<p class="mute small">${fmt(q.ex)}</p>` : ''}</div>`).join('') || '<div class="empty">Chưa có câu hợp lệ.</div>'}</div>`;
  };
  $$('.seg button').forEach(b => b.onclick = () => { tab = b.dataset.t; $$('.seg button').forEach(x => x.classList.toggle('on', x === b)); preview() });
  src.oninput = preview; $('#ch').oninput = preview;
  tgt.onchange = () => { $('#newRow').style.display = tgt.value === '__new' ? '' : 'none'; const s = mine.find(x => x.id === tgt.value); if (s) $('#kind').value = s.kind };
  const readFile = f => { const r = new FileReader(); r.onload = () => { const t = r.result; if (/\.json$/i.test(f.name)) { try { const j = JSON.parse(t); if (j.app === 'qb-backup') return restore(j); src.value = j.raw || ''; if (j.title) $('#title').value = j.title; if (j.kind) $('#kind').value = j.kind; if (j.ch) $('#ch').value = j.ch } catch (e) { toast('File JSON không đọc được') } } else { src.value = t; if (!$('#title').value) $('#title').value = f.name.replace(/\.\w+$/, '') } preview() }; r.readAsText(f) };
  $('#file').onchange = e => e.target.files[0] && readFile(e.target.files[0]);
  const drop = $('#drop');
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('on') }; drop.ondragleave = () => drop.classList.remove('on');
  drop.ondrop = e => { e.preventDefault(); drop.classList.remove('on'); e.dataTransfer.files[0] && readFile(e.dataTransfer.files[0]) };
  $('#save').onclick = async () => {
    const list = ld('qb.c.' + SUBJ.id) || [];
    let s = list.find(x => x.id === tgt.value);
    if (!s) {
      const title = $('#title').value.trim(); if (!title) { toast('Hãy đặt tên cho bộ câu hỏi'); $('#title').focus(); return }
      s = { id: 'my-' + uid(), title, kind: $('#kind').value, ch: +$('#ch').value || 0, duration: +$('#dur').value || 0, raw: '' }; list.push(s);
    } else s.kind = $('#kind').value;
    const { qs } = parse(src.value, s);
    // tránh trùng ID trong cùng bộ
    const have = new Set(parse(s.raw, s).qs.map(q => q.id));
    let raw = src.value.trim();
    qs.forEach(q => { if (have.has(q.id)) { const nid = q.id + '-' + uid().slice(-3); raw = raw.replace(new RegExp('^@' + q.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\|', 'm'), '@' + nid + ' |') } });
    s.raw = (s.raw ? s.raw.trim() + '\n' : '') + raw;
    sv('qb.c.' + SUBJ.id, list);
    await openSubject(SUBJ.id);
    toast(`Đã thêm ${qs.length} câu vào "${s.title}"`);
    go('#/library/' + encodeURIComponent(s.id));
  };
  $('#nsGo').onclick = async () => {
    const name = $('#nsName').value.trim(); if (!name) { toast('Nhập tên môn học'); return }
    const code = $('#nsCode').value.trim();
    const list = ld('qb.subjects') || []; const id = (code || name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-') + '-' + uid().slice(-3);
    list.push({ id, name, code, chapters: {} }); sv('qb.subjects', list);
    await openSubject(id); toast('Đã tạo môn ' + name); go('#/add');
  };
  $('#bk').onclick = () => download(`on-thi-${SUBJ.id}-${today()}.json`, JSON.stringify({ app: 'qb-backup', v: 1, subject: SUBJ.id, subjectMeta: SUBJ.custom ? { id: SUBJ.id, name: SUBJ.name, code: SUBJ.code, chapters: SUBJ.chapters } : null, custom: ld('qb.c.' + SUBJ.id) || [], progress: P }, null, 1));
  $('#bkIn').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { restore(JSON.parse(r.result)) } catch (err) { toast('File sao lưu không hợp lệ') } }; r.readAsText(f) };
  preview();
};
async function restore(j) {
  if (j.app !== 'qb-backup') return toast('Đây không phải file sao lưu của ứng dụng');
  if (!confirm('Nhập file sao lưu sẽ thay tiến độ và các bộ câu bạn thêm của môn này bằng dữ liệu trong file. Tiếp tục?')) return;
  if (j.subjectMeta) { const l = ld('qb.subjects') || []; if (!l.some(s => s.id === j.subjectMeta.id)) { l.push(j.subjectMeta); sv('qb.subjects', l) } }
  sv('qb.c.' + j.subject, j.custom || []); sv('qb.p.' + j.subject, j.progress || {});
  await openSubject(j.subject); toast('Đã nhập dữ liệu sao lưu'); go('#/home');
}

/* ---------- settings & reminders ---------- */
routes.settings = () => {
  const ed = SET.examDate[SUBJ.id] || '';
  const perm = 'Notification' in window ? Notification.permission : 'unsupported';
  V(`<h1>Cài đặt & nhắc ôn</h1>
  <h2>Mục tiêu</h2><div class="panel grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">
    <label class="field">Ngày thi ${esc(SUBJ.code || SUBJ.name)}<input type="date" id="ed" value="${esc(ed)}"></label>
    <label class="field">Số câu mỗi ngày<input type="number" id="goal" min="5" max="300" value="${SET.goal}"></label>
    <label class="field">Số câu mỗi lượt học<input type="number" id="size" min="5" max="60" value="${SET.size}"></label>
    <label class="field">Giao diện<select id="theme"><option value="auto">Theo hệ thống</option><option value="light">Sáng</option><option value="dark">Tối</option></select></label>
  </div>
  <h2>Nhắc ôn bài</h2>
  <div class="panel"><p style="margin-top:0">Ứng dụng tính ngày bạn sắp quên từng câu (đường cong quên) và xếp lịch ôn. Để không bỏ lỡ, chọn một cách nhắc:</p>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
      <div class="panel"><b>Thông báo trên trình duyệt</b><p class="mute small">Khi bạn mở ứng dụng mà có câu đến hạn, máy sẽ hiện thông báo. ${perm === 'granted' ? '<span class="tag ok">Đã bật</span>' : perm === 'denied' ? '<span class="tag bad">Trình duyệt đang chặn</span>' : ''}</p><button class="btn" id="notif"${perm === 'unsupported' || perm === 'granted' ? ' disabled' : ''}>${ic('bell')}Bật thông báo</button></div>
      <div class="panel"><b>Lịch nhắc hằng ngày (.ics)</b><p class="mute small">Tải file lịch rồi mở bằng Google Calendar, Outlook hoặc lịch điện thoại. Mỗi ngày sẽ có lời nhắc ôn bài lúc giờ bạn chọn${ed ? ', tới ngày thi' : ''}.</p><div class="row"><input type="time" class="in" id="rt" value="${esc(SET.remindAt)}" aria-label="Giờ nhắc"><button class="btn" id="ics">Tải file lịch</button></div></div>
    </div></div>
  <h2>Dữ liệu</h2><div class="panel row"><div style="flex:1"><b>Đặt lại tiến độ môn này</b><div class="mute small">Xóa lịch ôn, câu sai, đánh dấu và lịch sử thi. Câu hỏi vẫn giữ nguyên.</div></div><button class="btn" id="reset">Đặt lại tiến độ</button></div>
  <p class="mute small" style="margin-top:24px">Dữ liệu lưu trong trình duyệt này (localStorage). Dùng nút sao lưu ở trang Thêm câu hỏi để chuyển sang máy khác.</p>`);
  $('#theme').value = SET.theme;
  $('#ed').onchange = e => { SET.examDate[SUBJ.id] = e.target.value; saveSet(); nav('settings'); toast('Đã lưu ngày thi') };
  $('#goal').onchange = e => { SET.goal = Math.max(5, +e.target.value || 30); saveSet() };
  $('#size').onchange = e => { SET.size = Math.max(5, Math.min(60, +e.target.value || 15)); saveSet() };
  $('#theme').onchange = e => { SET.theme = e.target.value; saveSet(); applyTheme() };
  $('#rt').onchange = e => { SET.remindAt = e.target.value; saveSet() };
  $('#notif').onclick = () => Notification.requestPermission().then(p => { toast(p === 'granted' ? 'Đã bật thông báo' : 'Thông báo chưa được cho phép'); render() });
  $('#ics').onclick = () => {
    const [h, m] = (SET.remindAt || '20:00').split(':'); const d = new Date(); d.setHours(+h, +m, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
    const f = t => t.getFullYear() + String(t.getMonth() + 1).padStart(2, '0') + String(t.getDate()).padStart(2, '0') + 'T' + String(t.getHours()).padStart(2, '0') + String(t.getMinutes()).padStart(2, '0') + '00';
    const until = SET.examDate[SUBJ.id] ? ';UNTIL=' + SET.examDate[SUBJ.id].replace(/-/g, '') + 'T235959' : '';
    const e = new Date(+d + 20 * MIN);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//On thi//VI', 'BEGIN:VEVENT', 'UID:' + uid() + '@on-thi', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(d), 'DTEND:' + f(e), 'RRULE:FREQ=DAILY' + until, `SUMMARY:Ôn ${SUBJ.code || SUBJ.name}: làm các câu đến hạn`, 'DESCRIPTION:Mở ứng dụng Ôn thi và bấm "Ôn câu đến hạn". Ôn đúng lúc sắp quên giúp nhớ lâu hơn.', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Đến giờ ôn bài', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    download(`nhac-on-${SUBJ.id}.ics`, ics, 'text/calendar');
  };
  $('#reset').onclick = () => { if (confirm('Xóa toàn bộ tiến độ học của môn này? Không thể hoàn tác.')) { P = { srs: {}, bm: {}, hist: {}, exams: [], run: null, notes: {} }; saveP(); toast('Đã đặt lại tiến độ'); go('#/home') } };
};
function applyTheme() { if (SET.theme === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme = SET.theme; document.querySelectorAll('.thm').forEach(b => { b.innerHTML = ic(isDark() ? 'sun' : 'moon'); b.title = b.ariaLabel = isDark() ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối' }); const t = document.getElementById('theme'); if (t) t.value = SET.theme }
function isDark() { return SET.theme === 'dark' || (SET.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches) }
function themeBtn() { const d = isDark(); return `<button class="icon-btn thm" type="button" title="${d ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}" aria-label="${d ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}">${ic(d ? 'sun' : 'moon')}</button>` }
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.thm')) { SET.theme = isDark() ? 'light' : 'dark'; saveSet(); applyTheme() } });
function remind() {
  const n = dueList().length;
  if (!n || !('Notification' in window) || Notification.permission !== 'granted') return;
  const key = SUBJ.id + today(); if (SET.notified === key) return;
  SET.notified = key; saveSet();
  try { new Notification(`Có ${n} câu ${SUBJ.code || SUBJ.name} cần ôn`, { body: 'Ôn ngay khi sắp quên giúp nhớ lâu hơn. Mở mục Luyện tập để bắt đầu.' }) } catch (e) { }
}

/* ---------- boot ---------- */
QB.boot = async () => {
  applyTheme();
  await openSubject(SET.subject);
  window.onhashchange = render;
  render();
  remind();
  setInterval(() => { if (!document.hidden) remind() }, 30 * MIN);
};
})();
