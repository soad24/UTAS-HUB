/* ================================================================
   UTAS Academic Hub — Continuous Learning Engine
   File: js/learn.js

   PURPOSE:
     Tracks questions that had NO answer in the knowledge base.
     When the same question is asked 3+ times it is flagged
     as "needs answer" so an admin can add it to the KB.

   HOW IT WORKS:
     1. chat.js calls learnMiss(question) for every unanswered question
     2. This module normalises the question and increments a counter
     3. Admin panel shows all missed questions sorted by frequency
     4. Questions with count ≥ PROMOTE_THRESHOLD are highlighted in red
     5. Admin can click "Add to KB" to open the Add modal pre-filled

   STORAGE:
     All data stays in localStorage under key 'utas_missed_q'
     Format: { normalisedText: { raw, count, first, last } }

   ADMIN PANEL:
     Open by calling learnOpenPanel() — linked from the settings modal.
================================================================ */

/* ── Config ────────────────────────────────────────────────── */
const MISS_KEY         = 'utas_missed_q';
const PROMOTE_THRESHOLD = 3;    // flag for review after N misses

/* ── Helpers ─────────────────────────────────────────────────── */
function _loadMisses() {
  try { return JSON.parse(localStorage.getItem(MISS_KEY) || '{}'); }
  catch { return {}; }
}

function _saveMisses(data) {
  localStorage.setItem(MISS_KEY, JSON.stringify(data));
}

function _normalise(text) {
  // Strip diacritics, lowercase, collapse whitespace — for deduplication
  return text
    .replace(/[\u064B-\u065F]/g, '')   // Arabic harakat
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 120);                     // cap length
}

/* ── Public API ──────────────────────────────────────────────── */

/**
 * Call this every time a question gets NO answer from the KB or RAG.
 * @param {string} question  — the raw user question
 */
function learnMiss(question) {
  if (!question || question.trim().length < 5) return;
  const key  = _normalise(question);
  const data = _loadMisses();
  const now  = new Date().toISOString();

  if (data[key]) {
    data[key].count++;
    data[key].last = now;
    data[key].raw  = question;   // keep most recent phrasing
  } else {
    data[key] = { raw: question, count: 1, first: now, last: now };
  }

  _saveMisses(data);
  _updateBadge();

  if (data[key].count >= PROMOTE_THRESHOLD) {
    console.log(`📌 Flagged for review (×${data[key].count}): ${question}`);
  }
}

/** Returns all missed questions sorted by frequency (highest first). */
function learnGetMisses() {
  const data = _loadMisses();
  return Object.values(data).sort((a, b) => b.count - a.count);
}

/** Returns count of questions that hit the promote threshold. */
function learnFlaggedCount() {
  return learnGetMisses().filter(m => m.count >= PROMOTE_THRESHOLD).length;
}

/** Clear all missed-question data. */
function learnClearMisses() {
  localStorage.removeItem(MISS_KEY);
  _updateBadge();
}

/* ── Badge on toolbar ─────────────────────────────────────────── */
function _updateBadge() {
  const badge = document.getElementById('learn-badge');
  if (!badge) return;
  const n = learnFlaggedCount();
  badge.textContent = n > 0 ? n : '';
  badge.style.display = n > 0 ? 'inline-block' : 'none';
}

/* ── Admin Panel (modal) ─────────────────────────────────────── */
function learnOpenPanel() {
  // Create modal if it doesn't exist yet
  let modal = document.getElementById('learn-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'learn-modal';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal-box" style="max-width:680px">
        <div class="modal-header">
          <span id="learn-modal-title">📊 الأسئلة غير المُجابة / Unanswered Questions</span>
          <button class="modal-close" onclick="learnClosePanel()">✕</button>
        </div>
        <div class="modal-body">
          <p id="learn-info" style="font-size:0.85rem;opacity:0.7;margin-bottom:12px">
            الأسئلة التي تُسأل ${PROMOTE_THRESHOLD}+ مرات مُعلَّمة باللون الأحمر — أضفها لقاعدة المعرفة.
            <br>Questions asked ${PROMOTE_THRESHOLD}+ times are flagged — add them to the KB.
          </p>
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <button class="btn-secondary" onclick="learnClearMisses();learnRenderPanel()" style="font-size:0.8rem">
              🗑️ مسح الكل / Clear All
            </button>
          </div>
          <div id="learn-list"></div>
        </div>
      </div>`;
    document.body.appendChild(modal);
  }
  learnRenderPanel();
  modal.classList.add('open');
}

function learnClosePanel() {
  const modal = document.getElementById('learn-modal');
  if (modal) modal.classList.remove('open');
}

function learnRenderPanel() {
  const list   = document.getElementById('learn-list');
  if (!list) return;
  const misses = learnGetMisses();

  if (misses.length === 0) {
    list.innerHTML = '<p style="text-align:center;opacity:0.5;padding:20px">لا توجد أسئلة مسجّلة بعد — No misses recorded yet</p>';
    return;
  }

  list.innerHTML = misses.map((m, i) => {
    const hot = m.count >= PROMOTE_THRESHOLD;
    return `
      <div style="
        display:flex; align-items:flex-start; gap:10px; padding:10px 12px;
        border-radius:8px; margin-bottom:6px;
        background:${hot ? 'rgba(220,50,50,0.12)' : 'rgba(255,255,255,0.04)'};
        border:1px solid ${hot ? 'rgba(220,50,50,0.3)' : 'rgba(255,255,255,0.08)'}
      ">
        <div style="
          min-width:36px; height:36px; border-radius:50%;
          display:flex;align-items:center;justify-content:center;
          font-weight:700; font-size:0.85rem;
          background:${hot ? '#dc3232' : 'rgba(255,255,255,0.1)'};
          color:${hot ? '#fff' : 'inherit'}
        ">×${m.count}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:0.9rem;word-break:break-word">${escapeHtml(m.raw)}</div>
          <div style="font-size:0.72rem;opacity:0.5;margin-top:3px">
            ${hot ? '🔴 يحتاج إجابة / Needs answer · ' : ''}
            آخر سؤال: ${new Date(m.last).toLocaleDateString()}
          </div>
        </div>
        <button
          onclick="learnPromoteToKB(${i})"
          title="Add to Knowledge Base"
          style="
            background:rgba(100,200,100,0.15); border:1px solid rgba(100,200,100,0.3);
            color:inherit; border-radius:6px; padding:4px 8px; cursor:pointer;
            font-size:0.75rem; white-space:nowrap
          ">+ KB</button>
      </div>`;
  }).join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Pre-fill the Add-to-KB modal with this question so the admin
 * can type in the answer and save it.
 */
function learnPromoteToKB(index) {
  const misses = learnGetMisses();
  const item   = misses[index];
  if (!item) return;

  learnClosePanel();

  // openAdd() is defined in ui.js — pre-fill the question fields
  openAdd();
  setTimeout(() => {
    const qAr = document.getElementById('add-q-ar');
    const qEn = document.getElementById('add-q-en');
    if (qAr) qAr.value = item.raw;
    if (qEn) qEn.value = item.raw;
  }, 100);
}

/* ── Init ─────────────────────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  _updateBadge();
});
