/* ================================================================
   UTAS Academic Hub — RAG Engine (Retrieval-Augmented Generation)
   File: js/rag.js

   PURPOSE:
     Loads knowledge_base.json (built by scripts/build_index.py)
     and retrieves the most relevant text chunks for any question.

   HOW IT WORKS (BM25-style keyword scoring):
     1. Tokenize the user question into words
     2. Score every chunk:  +3 exact word match, +1 partial match
     3. Return top-N chunks above a minimum score
     4. These chunks become the "context" sent to the LLM

   FLOW:
     User question
         │
         ▼
     ragSearch(question)      ← searches knowledge_base.json
         │ returns top 3 chunks
         ▼
     buildContext(chunks)     ← formats chunks as readable text
         │
         ▼
     sent as context to Ollama (api.js)
================================================================ */

/* ── State ─────────────────────────────────────────────────── */
let RAG_LOADED  = false;
let RAG_CHUNKS  = [];   // array of {id, source, lang, text}
let RAG_STATUS  = 'idle'; // 'idle' | 'loading' | 'ready' | 'error'

/* ── Load the index ─────────────────────────────────────────── */
async function ragLoad() {
  if (RAG_LOADED) return true;
  RAG_STATUS = 'loading';
  try {
    const res = await fetch('./data/knowledge_base.json');
    if (!res.ok) throw new Error('knowledge_base.json not found');
    const db  = await res.json();
    RAG_CHUNKS = db.chunks || [];
    RAG_LOADED = true;
    RAG_STATUS = 'ready';
    console.log(`✅ RAG loaded: ${RAG_CHUNKS.length} chunks from ${db.sources?.length} files`);
    // Update UI indicator if element exists
    const el = document.getElementById('rag-status');
    if (el) el.textContent = `RAG: ${RAG_CHUNKS.length} chunks`;
    return true;
  } catch (e) {
    RAG_STATUS = 'error';
    console.warn('⚠️ RAG not available:', e.message,
      '→ Run: python scripts/build_index.py');
    return false;
  }
}

/* ── Tokenizer ─────────────────────────────────────────────── */
function ragTokenize(text) {
  return text
    .toLowerCase()
    .split(/[\s،,؟?!.\-–()[\]{}"'\/\\]+/)
    .filter(w => w.length > 2);
}

/* ── Score a single chunk against a query ──────────────────── */
function ragScore(chunk, queryTokens) {
  const chunkLow = chunk.text.toLowerCase();
  let score = 0;
  for (const token of queryTokens) {
    if (chunkLow.includes(token)) {
      // Exact word boundary match → higher score
      const regex = new RegExp('\\b' + token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      const exactMatches = (chunkLow.match(regex) || []).length;
      score += exactMatches > 0 ? 3 * exactMatches : 1;
    }
  }
  return score;
}

/* ── Main retrieval function ───────────────────────────────── */
function ragSearch(question, topN = 4, minScore = 3) {
  if (!RAG_LOADED || RAG_CHUNKS.length === 0) return [];

  const tokens = ragTokenize(question);
  if (tokens.length === 0) return [];

  // Score all chunks
  const scored = RAG_CHUNKS.map(chunk => ({
    ...chunk,
    score: ragScore(chunk, tokens)
  }));

  // Sort by score descending, take top N above threshold
  return scored
    .filter(c => c.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}

/* ── Format retrieved chunks into a context string ─────────── */
function ragBuildContext(chunks) {
  if (!chunks || chunks.length === 0) return '';
  return chunks
    .map((c, i) =>
      `[مصدر ${i + 1}: ${c.source}]\n${c.text}`
    )
    .join('\n\n---\n\n');
}

/* ── Check if RAG found a good enough answer ───────────────── */
function ragHasAnswer(chunks) {
  return chunks && chunks.length > 0 && chunks[0].score >= 5;
}

/* ── Auto-load when the page opens ─────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  ragLoad().catch(() => {});
});
