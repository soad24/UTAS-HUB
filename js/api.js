/* ================================================================
   UTAS Academic Hub — LLM Connector
   File: js/api.js

   PURPOSE:
     Sends a question + context to an LLM and returns the answer.

   PRIORITY ORDER:
     1. Ollama (local, private, free) — http://localhost:11434
     2. Claude API (fallback if Ollama not running)
     3. Friendly message if neither is available

   OLLAMA SETUP:
     1. Download: https://ollama.com
     2. Run:  ollama pull phi3:mini
     3. Start: ollama serve     ← (usually auto-starts)
     The app will auto-detect if Ollama is running.

   CLAUDE FALLBACK:
     Enter your API key in ⚙️ Settings.
     Key is stored in sessionStorage only (disappears on tab close).
================================================================ */

/* ── Config ────────────────────────────────────────────────── */
const OLLAMA_URL   = 'http://localhost:11434/api/generate';
const OLLAMA_MODEL = 'phi3:mini';            // change to any installed model
const CLAUDE_URL   = 'https://api.anthropic.com/v1/messages';
const CLAUDE_MODEL = 'claude-haiku-4-5-20251001';

/* ── State ─────────────────────────────────────────────────── */
let OLLAMA_AVAILABLE = null;   // null = untested, true/false = known

/* ── Check if Ollama is running ─────────────────────────────── */
async function checkOllama() {
  if (OLLAMA_AVAILABLE !== null) return OLLAMA_AVAILABLE;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2000);
    const res = await fetch('http://localhost:11434/api/tags', {
      method: 'GET',
      signal: controller.signal
    });
    clearTimeout(timer);
    OLLAMA_AVAILABLE = res.ok;
  } catch {
    OLLAMA_AVAILABLE = false;
  }
  console.log(OLLAMA_AVAILABLE
    ? '✅ Ollama detected — using local LLM'
    : '⚠️ Ollama not found — will use Claude API if key is set'
  );
  // Update status badge in UI if present
  const badge = document.getElementById('ollama-status');
  if (badge) {
    badge.textContent = OLLAMA_AVAILABLE ? '🟢 Ollama' : '⚪ Ollama';
    badge.title = OLLAMA_AVAILABLE
      ? `Local model: ${OLLAMA_MODEL}`
      : 'Ollama not running. Install from ollama.com';
  }
  return OLLAMA_AVAILABLE;
}

/* ── Call Ollama ─────────────────────────────────────────────── */
async function callOllama(systemPrompt, userQuestion) {
  const prompt = `${systemPrompt}\n\nالسؤال / Question:\n${userQuestion}\n\nالجواب / Answer:`;
  const res = await fetch(OLLAMA_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      prompt,
      stream: false,
      options: {
        temperature: 0.3,
        num_predict: 512
      }
    })
  });
  if (!res.ok) throw new Error(`Ollama error ${res.status}`);
  const data = await res.json();
  return (data.response || '').trim();
}

/* ── Call Claude API ─────────────────────────────────────────── */
async function callClaudeAPI(systemPrompt, userQuestion) {
  const API_KEY = sessionStorage.getItem('utas_api_key') || '';
  if (!API_KEY) return null;   // signal: no key available

  const res = await fetch(CLAUDE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 1200,
      system: systemPrompt,
      messages: [{ role: 'user', content: userQuestion }]
    })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = err?.error?.message || `Claude error ${res.status}`;
    if (res.status === 401) throw new Error('مفتاح API غير صحيح — تحقق من المفتاح في إعدادات ⚙️ | Invalid API key');
    throw new Error(msg);
  }
  const data = await res.json();
  const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  return text.trim() || '';
}

/* ── Main entry point called by chat.js ─────────────────────── */
async function callLLM(systemPrompt, userQuestion) {
  // Try Ollama first
  const hasOllama = await checkOllama();
  if (hasOllama) {
    try {
      return await callOllama(systemPrompt, userQuestion);
    } catch (e) {
      console.warn('Ollama call failed:', e.message, '— falling back to Claude');
      OLLAMA_AVAILABLE = false;   // don't try again this session
    }
  }

  // Try Claude API
  try {
    const claudeAnswer = await callClaudeAPI(systemPrompt, userQuestion);
    if (claudeAnswer !== null) return claudeAnswer;
  } catch (e) {
    console.warn('Claude API failed:', e.message);
  }

  // Neither available
  return window._lang === 'ar'
    ? '⚠️ لا يوجد نموذج ذكاء اصطناعي متاح.\n\n• **النموذج المحلي (مجاني):** نزّل Ollama من ollama.com ثم شغّل: `ollama pull phi3:mini`\n• **أو:** أدخل مفتاح Claude API في إعدادات ⚙️'
    : '⚠️ No AI model is available.\n\n• **Local AI (free):** Download Ollama from ollama.com then run: `ollama pull phi3:mini`\n• **Or:** Enter a Claude API key in ⚙️ Settings';
}

/* ── Legacy wrapper (keeps old callClaude() calls working) ───── */
async function callClaude(systemPrompt, userQuestion) {
  return callLLM(systemPrompt, userQuestion);
}

/* ── Probe Ollama when page loads ────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  checkOllama().catch(() => {});
});
