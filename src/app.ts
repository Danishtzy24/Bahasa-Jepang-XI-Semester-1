import { COURSE } from './content';
import type { Block, Chapter, Course, Question, QuizSession, SavedState, Section } from './types';
import { visualBlockHTML } from './visuals';

const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector(sel) as T;
const $$ = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(document.querySelectorAll(sel)) as T[];

const STORAGE_KEY = 'materi-jepang-xi-v1';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const ICONS: Record<string, string> = {
  'arrow-up': '<path d="M12 19V5M5 12l7-7 7 7"/>',
  'arrow-down': '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  'arrow': '<path d="M5 12h14M12 5l7 7-7 7"/>',
  expand: '<path d="M7 10l5 5 5-5"/>',
  shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  quiz: '<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>',
};

function icon(name: string): string {
  return `<span data-icon="${name}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg></span>`;
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}

function tri(o: { r?: string; j?: string; m?: string; image?: string | null }, prefix: string): string {
  const parts: string[] = [];
  if (o.j) parts.push(`<p class="${prefix}-j" lang="ja">${esc(o.j)}</p>`);
  if (o.r) parts.push(`<p class="${prefix}-r">${esc(o.r)}</p>`);
  if (o.m) parts.push(`<p class="${prefix}-m">${esc(o.m)}</p>`);
  return parts.join('');
}

/* ── State ── */
let current = COURSE.chapters[0].id;
let scriptMode: 'romaji' | 'jepang' = 'romaji';
let saved: SavedState = { version: 1, current, scriptMode, sessions: {} };
let searchTimer: ReturnType<typeof setTimeout> | undefined;
let searchEpoch = 0;
let quizEpoch = 0;

function load(): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const p = JSON.parse(raw) as SavedState;
    if (p && typeof p === 'object') {
      saved = { version: 1, current: p.current ?? current, scriptMode: p.scriptMode ?? 'romaji', sessions: p.sessions ?? {} };
      if (COURSE.chapters.some(c => c.id === saved.current)) current = saved.current;
      scriptMode = saved.scriptMode === 'jepang' ? 'jepang' : 'romaji';
    }
  } catch { /* ignore */ }
}

function save(): void {
  saved.current = current;
  saved.scriptMode = scriptMode;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch { /* ignore */ }
}

function chapter(id = current): Chapter {
  return COURSE.chapters.find(c => c.id === id) || COURSE.chapters[0];
}

function questionMap(): Map<string, Question> {
  return new Map(COURSE.questions.map(q => [q.id, q]));
}
const Q = questionMap();

function session(): QuizSession | null {
  return saved.sessions[String(current)] || null;
}

function makeSession(): void {
  const ch = chapter();
  const ids = [...ch.questions];
  // shuffle order
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const options: Record<string, string[]> = {};
  for (const id of ids) {
    const q = Q.get(id);
    if (!q || !q.options.length) continue;
    const opts = q.options.map(o => o.id);
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    options[id] = opts;
  }
  saved.sessions[String(current)] = { order: ids, options, answers: {}, submitted: false };
  save();
}

function isRight(q: Question, ans: string): boolean {
  return ans === q.correct;
}

function score(s: QuizSession) {
  let correct = 0, blank = 0;
  for (const id of s.order) {
    const a = s.answers[id];
    if (!a) blank++;
    else if (isRight(Q.get(id)!, a)) correct++;
  }
  const total = s.order.length;
  return { correct, blank, wrong: total - correct - blank, total, value: total ? Math.round((correct / total) * 100) : 0 };
}

/* ── Render: chapters ── */
function renderChapters(): void {
  const nav = $('#chapter-nav');
  nav.innerHTML = COURSE.chapters.map(c => {
    const active = c.id === current;
    const ss = saved.sessions[String(c.id)];
    const grade = ss?.submitted ? score(ss).value : null;
    const iconChar = c.icon === 'cat' ? '猫' : c.icon === 'bowl' ? '食' : c.icon === 'house' ? '家' : c.icon === 'torii' ? '文' : '日';
    return `<button class="chapter-button ${active ? 'active' : ''}" data-chapter="${c.id}" aria-pressed="${active}">
      <span class="ch-icon" lang="ja">${iconChar}</span><span class="ch-arrow" aria-hidden="true">↗</span>
      <small>BAB ${String(c.id).padStart(2, '0')}</small>
      <strong>${esc(c.name)}</strong>
      <span class="ch-meta">${c.sections.length} topik · ${c.questions.length} soal${grade !== null ? `<span class="chapter-score" aria-label="Nilai terakhir ${grade}">${grade}</span>` : ''}</span>
    </button>`;
  }).join('');
}

/* ── Render: hero ── */
function renderHero(): void {
  const c = chapter();
  $('#chapter-kicker').textContent = `BAB ${String(c.id).padStart(2, '0')} · KELAS XI`;
  $('#chapter-title').textContent = c.name;
  $('#chapter-roman').textContent = c.roman;
  $('#chapter-japanese').textContent = c.japanese;
  $('#chapter-meaning').textContent = c.meaning;
  $('#chapter-intro').textContent = c.overview;
  $('#reading-label').textContent = `Bab ${c.id}`;
  $('#material-number').textContent = String(c.id).padStart(2, '0');
  $('#toolbar-sub').textContent = `${c.sections.length} topik · ${c.questions.length} soal latihan`;
  $('#hero-question-count').textContent = `${c.questions.length} soal latihan`;
  const tab = $('#scene-tab');
  if (tab) tab.textContent = `JP / ${c.id}`;
  // override formula line with chapter pattern hint
  const ft = document.getElementById('formula-text');
  if (ft) ft.textContent = c.roman;
  const fl = document.getElementById('formula-label');
  if (fl) fl.textContent = 'POLA UTAMA';
}

/* ── Render: blocks ── */
function blockHTML(b: Block): string {
  switch (b.type) {
    case 'roommap':
      return `<div class="block roommap-grid">${b.items.map(it =>
        `<div class="room-card"><p class="r-j" lang="ja">${esc(it.j)}</p><p class="r-r">${esc(it.r)}</p><p class="r-m">${esc(it.m)}</p></div>`
      ).join('')}</div>`;
    case 'paragraphs':
      return `<div class="block paragraphs">${b.items.map(p => `<p>${esc(p)}</p>`).join('')}</div>`;
    case 'pattern':
      return `<div class="block"><div class="block-label">${esc(b.label)}</div>
        <div class="pattern-box">
          <div class="pattern-parts">${b.parts.map((p, i) =>
            `${i ? '<span class="pattern-plus">+</span>' : ''}
             <div class="pattern-part"><p class="p-j" lang="ja">${esc(p.j)}</p><p class="p-r">${esc(p.r)}</p><p class="p-m">${esc(p.m)}</p></div>`
          ).join('')}</div>
          <div class="pattern-example">${tri(b.example, 'e')}</div>
        </div></div>`;
    case 'examples':
      return `<div class="block examples-list">${b.items.map(it =>
        `<div class="example-row">${tri(it, 'e')}</div>`
      ).join('')}</div>`;
    case 'words':
      return `<div class="block words-grid">${b.items.map(it =>
        `<div class="word-card">${tri(it, 'w')}</div>`
      ).join('')}</div>`;
    case 'compare':
      return `<div class="block compare-grid">${b.columns.map(col =>
        `<div class="compare-col"><h4>${esc(col.title)}</h4><p>${esc(col.text)}</p>
         ${col.items.map(it => `<div class="example-row">${tri(it, 'e')}</div>`).join('')}</div>`
      ).join('')}</div>`;
    case 'table': {
      const cell = (c: string | { r: string; j: string; m: string }) => {
        if (typeof c === 'string') return `<td>${esc(c)}</td>`;
        const bits: string[] = [];
        if (c.j) bits.push(`<div class="t-j" lang="ja">${esc(c.j)}</div>`);
        if (c.r) bits.push(`<div class="t-r">${esc(c.r)}</div>`);
        if (c.m) bits.push(`<div class="t-m">${esc(c.m)}</div>`);
        return `<td>${bits.join('')}</td>`;
      };
      return `<div class="block table-wrap"><table class="mini-table">
        <thead><tr>${b.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${b.rows.map(row => `<tr>${row.map(cell).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
    }
    case 'note':
      return `<div class="block note-box"><strong>${esc(b.title)}</strong><p>${esc(b.text)}</p></div>`;
    case 'image':
      return `<div class="block"><figure class="figure"><img src="./${b.src}" alt="${esc(b.caption)}" loading="lazy" width="640" height="400"/><figcaption>${esc(b.caption)}</figcaption></figure></div>`;
    case 'dialogue':
      return `<div class="block dialogue-box"><h4>${esc(b.title)}</h4>
        ${b.turns.map(t => `<div class="turn"><span class="speaker">${esc(t.speaker)}</span>
          <div>${tri(t, 't')}</div></div>`).join('')}
        ${b.alternatives.length ? `<div class="dialogue-alt"><strong>Alternatif</strong><div class="examples-list">${b.alternatives.map(a => `<div class="example-row">${tri(a, 'e')}</div>`).join('')}</div></div>` : ''}
      </div>`;
    case 'reading':
      return `<div class="block reading-box"><h4>${esc(b.title)}</h4>
        ${b.items.map(it => `<div class="reading-line">${tri(it, 'r')}</div>`).join('')}</div>`;
    case 'visual':
      return visualBlockHTML(b.name);
    default:
      return '';
  }
}

const KIND_LABEL: Record<string, string> = {
  vocabulary: 'Kosakata',
  explanation: 'Pola & penjelasan',
  conversation: 'Percakapan',
  culture: 'Budaya',
};

function sectionHTML(s: Section, index: number): string {
  const n = String(index + 1).padStart(2, '0');
  const hay = (s.title + ' ' + s.intro + ' ' + JSON.stringify(s.blocks)).toLowerCase();
  return `<section class="lesson-section" id="sec-${s.id}" data-section="${s.id}" data-search="${esc(hay)}">
    <div class="section-heading"><span class="section-index" aria-hidden="true">${n}</span><div><span class="section-kind kind-${s.kind}">${KIND_LABEL[s.kind] || s.kind}</span>
    <h3>${esc(s.title)}</h3></div></div>
    ${s.intro ? `<p class="section-lead">${esc(s.intro)}</p>` : ''}
    ${s.blocks.map(blockHTML).join('')}
  </section>`;
}

function renderLessons(): void {
  const c = chapter();
  $('#lesson-content').innerHTML = c.sections.map((s, i) => sectionHTML(s, i)).join('');
  renderTOC();
}

function renderTOC(): void {
  const c = chapter();
  const toc = $('#toc');
  toc.innerHTML = c.sections.map((s, i) =>
    `<button class="toc-link" data-target="sec-${s.id}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span>${esc(s.title)}</span></button>`
  ).join('') + `<button class="toc-link toc-quiz" data-target="latihan"><span class="n">↗</span><span>Latihan soal</span></button>`;
  $('#topic-position').textContent = `01 / ${String(c.sections.length).padStart(2, '0')}`;
  $('#topic-jump').innerHTML = c.sections.map((s, i) => `<option value="sec-${s.id}">${String(i + 1).padStart(2,'0')} · ${esc(s.title)}</option>`).join('') + '<option value="latihan">↗ Latihan soal</option>';
}

/* ── Quiz render ── */
function renderQuiz(): void {
  const c = chapter();
  $('#quiz-title').textContent = `Latihan Bab ${String(c.id).padStart(2, '0')}.`;
  const nObj = c.questions.filter(id => Q.get(id)?.kind === 'mcq').length;
  const nTf = c.questions.filter(id => Q.get(id)?.kind === 'tf').length;
  const nEs = c.questions.filter(id => Q.get(id)?.kind === 'essay').length;
  const parts = [nObj && `${nObj} PG`, nTf && `${nTf} B/S`, nEs && `${nEs} uraian`].filter(Boolean).join(' · ');
  $('#quiz-count').textContent = `${c.questions.length} soal · ${parts}`;

  const s = session();
  $('#detail-toggle').hidden = !s?.submitted;
  const ws = $('#quiz-workspace');
  if (!s) {
    ws.innerHTML = `<div class="quiz-start">
      <span class="quiz-start-mark" aria-hidden="true">試</span><span class="eyebrow">UJI PEMAHAMANMU</span>
      <h3>Sekarang, giliranmu.</h3>
      <p>${c.questions.length} soal dengan romaji dan tulisan Jepang.<br>Kerjakan, cek nilai, lalu pelajari pembahasannya.</p>
      <div class="quiz-start-tags"><span>${icon('shuffle')}Urutan & pilihan diacak</span><span>${icon('check-circle')}Pembahasan tersedia</span></div>
      <button class="button primary" id="quiz-start">Mulai latihan ${icon('arrow')}</button>
    </div>`;
    return;
  }

  const result = s.submitted ? score(s) : null;
  ws.innerHTML = `
    ${result ? resultHTML(result) : ''}
    <div class="quiz-session-header">
      <span>${s.submitted ? 'Jawaban sudah dikunci.' : 'Pilih satu jawaban pada setiap nomor. Jawaban dapat diubah sebelum dikumpulkan.'}</span>
      <button data-restart>${icon('shuffle')}Acak ulang</button>
    </div>
    <div class="question-list">${s.order.map((id, i) => questionHTML(Q.get(id)!, i, s)).join('')}</div>
    ${s.submitted
      ? `<div class="quiz-submit-bar is-done" style="position:static;justify-content:center"><button class="button secondary" data-restart>${icon('shuffle')}Acak & coba lagi</button></div>`
      : `<div class="quiz-submit-bar">
          <div>
            <p class="quiz-progress-copy" id="quiz-progress-text"></p>
            <div class="quiz-progress-track" aria-hidden="true"><span></span></div>
          </div>
          <button class="button primary" id="quiz-submit">${icon('check-circle')} Kumpulkan jawaban</button>
        </div>`}
  `;
  if (!s.submitted) updateProgress();
}

function resultHTML(r: { correct: number; wrong: number; blank: number; total: number; value: number }) {
  return `<div class="quiz-result" id="quiz-result">
    <div class="score-ring" style="--score:${r.value}" aria-label="Nilai ${r.value} dari 100">
      <div><strong>${r.value}</strong><small>DARI 100</small></div>
    </div>
    <div class="result-copy">
      <span class="eyebrow">HASIL LATIHAN</span>
      <h3 tabindex="-1" id="result-title">${r.correct} dari ${r.total} benar · nilai ${r.value}.</h3>
      <div class="score-breakdown">
        <span>${r.correct} benar</span><span>${r.wrong} salah</span><span>${r.blank} kosong</span>
      </div>
      <p>Buka pembahasan jika diperlukan. Uraian (jika ada) dinilai mandiri dengan pedoman.</p>
      <span class="sr-only" role="status">Nilai ${r.value} dari 100.</span>
    </div>
    <button class="button secondary" data-restart>${icon('shuffle')}Coba lagi</button>
  </div>`;
}

function optionHTML(text: string): string {
  // Format "jepang (romaji)" atau teks biasa
  const m = text.match(/^(.+?)\s+\(([^)]+)\)$/);
  if (m && /[\u3040-\u30ff\u4e00-\u9fff]/.test(m[1])) {
    return `<span class="jp" lang="ja">${esc(m[1].trim())}</span><span class="ro">${esc(m[2])}</span>`;
  }
  return esc(text).replace(/\n/g, '<br>');
}

function promptHTML(prompt: string): string {
  // Baris pertama sering berisi kutipan Jepang 「…」 — tampilkan sebagai kartu JP + romaji.
  const lines = prompt.split('\n');
  const jpMatch = lines[0].match(/「([^」]+)」/);
  if (jpMatch && lines[1] && /^\([^)]+\)/.test(lines[1].trim())) {
    const jp = jpMatch[1];
    const romaji = lines[1].trim().replace(/^\(|\)$/g, '');
    const rest = lines.slice(2).join(' ').trim() || (lines[0].replace(/「[^」]+」/, '').trim());
    return `<span class="q-jp" lang="ja">${esc(jp)}</span><span class="q-romaji">${esc(romaji)}</span>${rest ? `<span class="q-rest">${esc(rest)}</span>` : ''}`;
  }
  // Fallback: deteksi kutipan Jepang + baris romaji
  if (jpMatch) {
    const after = lines.join(' ').replace(/「[^」]+」/, '').trim();
    return `<span class="q-jp" lang="ja">${esc(jpMatch[1])}</span>${after ? `<span class="q-rest">${esc(after)}</span>` : ''}`;
  }
  return esc(prompt).replace(/\n/g, '<br>');
}

function questionHTML(q: Question, i: number, s: QuizSession): string {
  const submitted = s.submitted;
  const answer = s.answers[q.id] || '';
  const isEssay = q.kind === 'essay';
  const kindLabel = q.kind === 'mcq' ? 'PILIHAN GANDA' : q.kind === 'tf' ? 'BENAR / SALAH' : 'URAIAN';
  const kindClass = q.kind === 'mcq' ? 'qt-mcq' : q.kind === 'tf' ? 'qt-tf' : 'qt-essay';

  let feedback = '';
  if (submitted && !isEssay) {
    const blank = !answer;
    const ok = !blank && isRight(q, answer);
    feedback = `<div class="question-feedback">
      <span class="feedback-label ${blank ? 'blank' : ok ? 'ok' : 'wrong'}">
        ${icon(blank ? 'quiz' : ok ? 'check-circle' : 'close')}
        ${blank ? 'Tidak dijawab' : ok ? 'Jawaban benar' : 'Jawaban kurang tepat'}
      </span>
      <details class="feedback-detail"><summary>Lihat pembahasan ${icon('arrow-down')}</summary>
        <div class="detail-content">${esc(q.explanation)}</div>
      </details>
    </div>`;
  } else if (submitted && isEssay) {
    feedback = `<div class="question-feedback">
      <span class="feedback-label blank">${icon('quiz')}Dinilai mandiri</span>
      <details class="feedback-detail" open><summary>Pedoman penilaian ${icon('arrow-down')}</summary>
        <div class="detail-content">${esc(q.explanation)}</div>
      </details>
    </div>`;
  }

  const optionsHTML = isEssay
    ? `<textarea data-answer="${q.id}" rows="3" placeholder="Tulis jawabanmu…" style="width:100%;border:1.5px solid var(--line);border-radius:12px;padding:12px;font:inherit;background:var(--bg)" ${submitted ? 'disabled' : ''}>${esc(s.answers[q.id] || '')}</textarea>`
    : `<fieldset class="question-options" ${submitted ? 'disabled' : ''}>
        <legend>Pilihan jawaban soal ${i + 1}</legend>
        ${(s.options[q.id] || q.options.map(o => o.id)).map((oid, j) => {
          const o = q.options.find(v => v.id === oid)!;
          const correct = submitted && oid === q.correct;
          const wrong = submitted && answer === oid && !correct;
          const checked = answer === oid;
          return `<label class="option ${correct ? 'is-correct' : wrong ? 'is-wrong' : ''}">
            <input type="radio" name="answer-${q.id}" value="${oid}" data-answer="${q.id}" ${checked ? 'checked' : ''} ${submitted ? 'disabled' : ''}>
            <span class="option-letter" aria-hidden="true">${'ABCD'[j] || '?'}</span>
            <span class="option-text">${optionHTML(o.text)}</span>
            ${correct || wrong ? `<span class="option-status">${icon(correct ? 'check' : 'close')}</span>` : ''}
          </label>`;
        }).join('')}
      </fieldset>`;

  return `<article class="question-card" id="q-${q.id}" data-question="${q.id}">
    <div class="question-top">
      <span class="question-counter"><b>${String(i + 1).padStart(2, '0')}</b> / ${s.order.length}</span>
      <span class="question-id">${q.id}</span>
      <span class="q-tag ${kindClass}">${kindLabel}</span>
      ${q.reference ? `<span class="q-tag" style="background:var(--line);color:var(--muted)">${esc(q.reference)}</span>` : ''}
    </div>
    <div class="question-prompt" id="prompt-${q.id}">${promptHTML(q.prompt)}</div>
    ${optionsHTML}
    ${feedback}
  </article>`;
}

function updateProgress(): void {
  const s = session();
  if (!s || s.submitted) return;
  const n = s.order.filter(id => s.answers[id]).length;
  const el = $('#quiz-progress-text');
  if (el) el.innerHTML = `<strong>${n} / ${s.order.length}</strong> soal terjawab`;
  const bar = $('.quiz-progress-track > span');
  if (bar) bar.style.width = (s.order.length ? (n / s.order.length) * 100 : 0) + '%';
}

/* ── Search ── */
function applySearch(q: string): void {
  const epoch = ++searchEpoch;
  const query = q.trim().toLowerCase();
  const sections = $$('.lesson-section');
  const clear = $('#search-clear');
  clear.hidden = !query;
  const status = $('#search-status');
  const empty = $('#search-empty');

  if (!query) {
    sections.forEach(s => { s.hidden = false; });
    status.textContent = '';
    empty.hidden = true;
    return;
  }

  let visible = 0;
  for (const sec of sections) {
    const hay = sec.getAttribute('data-search') || '';
    const hit = hay.includes(query);
    sec.hidden = !hit;
    if (hit) visible++;
  }
  if (epoch !== searchEpoch) return;
  status.textContent = visible ? `${visible} topik ditemukan` : '';
  empty.hidden = visible > 0;
}

/* ── Navigation ── */
function setChapter(id: number, scroll = true): void {
  if (!COURSE.chapters.some(c => c.id === id)) return;
  ++searchEpoch;
  ++quizEpoch;
  current = id;
  clearTimeout(searchTimer);
  const search = $<HTMLInputElement>('#search');
  search.value = '';
  $('#search-clear').hidden = true;
  $('#search-empty').hidden = true;
  $('#search-status').textContent = '';
  save();
  renderChapters();
  renderHero();
  renderLessons();
  renderQuiz();
  const end = $('#end-actions');
  end.hidden = true;
  if (scroll) {
    $('.chapter-hero')?.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
  }
}

/* ── Confirm dialog ── */
function askConfirm(title: string, desc: string, okLabel = 'Lanjutkan'): Promise<boolean> {
  const dlg = $<HTMLDialogElement>('#confirm-dialog');
  $('#confirm-title').textContent = title;
  $('#confirm-description').textContent = desc;
  $('#confirm-accept').textContent = okLabel;
  return new Promise(resolve => {
    const onClose = () => {
      dlg.removeEventListener('close', onClose);
      resolve(dlg.returnValue === 'ok');
    };
    dlg.addEventListener('close', onClose);
    dlg.returnValue = '';
    dlg.showModal();
  });
}

/* ── Quiz actions ── */
async function startQuiz(): Promise<void> {
  const s = session();
  if (s && (s.submitted || Object.keys(s.answers).length)) {
    const ok = await askConfirm(
      'Mulai percobaan baru?',
      s.submitted
        ? 'Hasil dan jawaban percobaan ini akan diganti. Soal dan pilihan akan diacak kembali.'
        : 'Jawaban pada percobaan ini akan dihapus. Urutan soal dan pilihan akan diacak kembali.',
      'Acak & mulai'
    );
    if (!ok) return;
  }
  makeSession();
  renderChapters();
  renderQuiz();
  $('#latihan').scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
  $<HTMLInputElement>('.question-card input')?.focus({ preventScroll: true });
}

async function submitQuiz(): Promise<void> {
  const s = session();
  if (!s || s.submitted) return;
  const blanks = s.order.filter(id => !s.answers[id]).length;
  if (blanks) {
    const ok = await askConfirm(
      `Masih ada ${blanks} soal belum dijawab.`,
      'Jawaban kosong bernilai 0. Setelah dikumpulkan, semua jawaban dikunci. Tetap kumpulkan sekarang?',
      'Kumpulkan'
    );
    if (!ok) return;
  }
  s.submitted = true;
  save();
  renderChapters();
  renderQuiz();
  $('#quiz-result')?.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
  $('#result-title')?.focus({ preventScroll: true });
}

async function restartQuiz(): Promise<void> {
  const s = session();
  if (s && (s.submitted || Object.keys(s.answers).length)) {
    const ok = await askConfirm(
      'Acak ulang?',
      'Jawaban dan hasil saat ini akan diganti. Soal dan pilihan diacak kembali.',
      'Acak & mulai'
    );
    if (!ok) return;
  }
  makeSession();
  renderChapters();
  renderQuiz();
  $('#latihan').scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
}

/* ── Icons inject ── */
function injectIcons(): void {
  $$('[data-icon]').forEach(el => {
    const name = el.getAttribute('data-icon')!;
    if (!el.querySelector('svg')) {
      el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
    }
  });
}

function updateLocation(): void {
  const sections = $$('.lesson-section:not([hidden])');
  const anchor = innerWidth <= 900 ? 165 : 125;
  const quizTop = $('#latihan').getBoundingClientRect().top;
  const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const inQuiz = quizTop <= anchor || (atBottom && quizTop < innerHeight);
  const active = [...sections].reverse().find(el => el.getBoundingClientRect().top <= anchor) || sections[0];
  const target = inQuiz ? 'latihan' : active?.id;
  if (!target) return;
  $$('.toc-link').forEach(l => l.classList.toggle('active', l.dataset.target === target));
  $<HTMLSelectElement>('#topic-jump').value = target;
  const c = chapter();
  const idx = c.sections.findIndex(s => `sec-${s.id}` === target);
  $('#topic-position').textContent = inQuiz ? 'LATIHAN' : `${String(Math.max(0, idx) + 1).padStart(2, '0')} / ${String(c.sections.length).padStart(2, '0')}`;
}

/* ── Boot ── */
function boot(): void {
  load();
  document.body.setAttribute('data-script', scriptMode);
  const sel = $<HTMLSelectElement>('#script-mode');
  sel.value = scriptMode;

  renderChapters();
  renderHero();
  renderLessons();
  renderQuiz();
  injectIcons();

  // chapter nav
  $('#chapter-nav').addEventListener('click', e => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-chapter]');
    if (!btn) return;
    setChapter(Number(btn.dataset.chapter));
  });

  // script mode
  sel.addEventListener('change', () => {
    scriptMode = sel.value === 'jepang' ? 'jepang' : 'romaji';
    document.body.setAttribute('data-script', scriptMode);
    save();
  });

  // search
  $('#search').addEventListener('input', e => {
    clearTimeout(searchTimer);
    const v = (e.target as HTMLInputElement).value;
    searchTimer = setTimeout(() => applySearch(v), 220);
  });
  $('#search-clear').addEventListener('click', () => {
    const inp = $<HTMLInputElement>('#search');
    inp.value = '';
    applySearch('');
    inp.focus();
  });
  $('#search-reset').addEventListener('click', () => {
    const inp = $<HTMLInputElement>('#search');
    inp.value = '';
    applySearch('');
  });

  // detail toggle
  let allOpen = false;
  $('#detail-toggle').addEventListener('click', () => {
    allOpen = !allOpen;
    $$<HTMLDetailsElement>('.feedback-detail').forEach(d => { d.open = allOpen; });
    const label = $('#detail-toggle span:last-child');
    if (label) label.textContent = allOpen ? 'Tutup pembahasan' : 'Buka pembahasan';
  });

  // TOC
  $('#toc').addEventListener('click', e => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-target]');
    if (!btn) return;
    const el = document.getElementById(btn.dataset.target!);
    el?.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
  });

  $('#topic-jump').addEventListener('change', e => {
    document.getElementById((e.target as HTMLSelectElement).value)?.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
  });

  // quiz
  $('#quiz-workspace').addEventListener('click', e => {
    const t = e.target as HTMLElement;
    if (t.closest('#quiz-start')) startQuiz();
    else if (t.closest('#quiz-submit')) submitQuiz();
    else if (t.closest('[data-restart]')) restartQuiz();
  });

  $('#quiz-workspace').addEventListener('change', e => {
    const input = (e.target as HTMLElement).closest<HTMLInputElement>('input[data-answer]');
    const s = session();
    if (!input || !s || s.submitted) return;
    const id = input.dataset.answer!;
    if (!s.order.includes(id)) return;
    if (s.options[id]?.includes(input.value)) {
      s.answers[id] = input.value;
      save();
      updateProgress();
    }
  });

  $('#quiz-workspace').addEventListener('input', e => {
    const ta = (e.target as HTMLElement).closest<HTMLTextAreaElement>('textarea[data-answer]');
    const s = session();
    if (!ta || !s || s.submitted) return;
    const id = ta.dataset.answer!;
    s.answers[id] = ta.value;
    save();
    updateProgress();
  });

  // back top
  const back = $('#back-top');
  addEventListener('scroll', () => {
    back.classList.toggle('show', scrollY > 500);
    const doc = document.documentElement;
    const max = doc.scrollHeight - innerHeight;
    const pct = max > 0 ? (scrollY / max) * 100 : 0;
    $('#reading-progress').style.width = pct + '%';
    updateLocation();
  }, { passive: true });
  back.addEventListener('click', () => {
    $('#pilihan-bab')?.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
  });

  // Recalculate scrollspy after chapter renders; scroll events cover fast jumps too.
  new MutationObserver(() => requestAnimationFrame(updateLocation)).observe($('#lesson-content'), { childList: true });
  updateLocation();
}

document.addEventListener('DOMContentLoaded', boot);
