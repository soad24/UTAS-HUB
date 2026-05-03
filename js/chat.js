/* ================================================================
   UTAS Academic Hub — Chat Engine
   File: js/chat.js

   PIPELINE (send function):
   ─────────────────────────────────────────────────────────────
   User types question
        │
        ▼
   1. findAnswer()  ← instant search of built-in + localStorage KB
        │ match found (score ≥ 2) → display immediately, done
        │ no match
        ▼
   2. ragSearch()   ← search 1367 chunks from policy PDFs (rag.js)
        │ chunks found → build context string
        │
        ▼
   3. callLLM()     ← Ollama (local) or Claude API fallback (api.js)
        │ answer returned
        ▼
   4. autoLearn()   ← save high-quality answers to localStorage
   5. learnMiss()   ← if NO answer anywhere, track for admin review
   ─────────────────────────────────────────────────────────────

   autoLearn() quality gates:
   - Answer must be > 60 chars (not trivial)
   - Must NOT duplicate an existing entry (deduplication)
================================================================ */

async function send() {
  const inp = document.getElementById('cin');
  const q   = inp.value.trim();
  if (!q) return;
  inp.value = ''; inp.style.height = 'auto';
  addMsg('user', q, '');
  const tEl = addTyping();

  /* ── Tier 1: instant KB lookup ─────────────────────────────── */
  const found = findAnswer(q);
  if (found) {
    await new Promise(r => setTimeout(r, 320));
    tEl.remove();
    addMsg('bot', kbA(found), found.src || 'UTAS KB');
    return;
  }

  /* ── Tier 2: RAG — search policy PDFs ──────────────────────── */
  let ragContext = '';
  let ragSource  = '';

  if (typeof ragSearch === 'function') {
    const chunks = ragSearch(q, 4, 3);
    if (chunks.length > 0) {
      ragContext = ragBuildContext(chunks);
      ragSource  = chunks.map(c => c.source).filter((v, i, a) => a.indexOf(v) === i).join(', ');
    }
  }

  /* ── Build system prompt ────────────────────────────────────── */
  const kbContext = BUILTIN_KB.map(e =>
    `س: ${e.q_ar || e.q_en}\nج: ${e.a_ar || e.a_en}\nمصدر: ${e.src}`
  ).join('\n\n---\n\n');

  const ragSection = ragContext
    ? `\n\n## وثائق الجامعة الرسمية / Official University Documents\n${ragContext}\n`
    : '';

  const sysAr =
`أنت مساعد أكاديمي رسمي لجامعة UTAS (جامعة التقنية والعلوم التطبيقية) في عُمان.
أجب فقط بناءً على المعلومات المتوفرة أدناه — لا تخترع معلومات.

## قاعدة المعرفة الداخلية
${kbContext}
${ragSection}
## تعليمات الإجابة
- استخدم المعلومات أعلاه أولاً قبل أي شيء آخر.
- أجب بالعربية بشكل واضح ومفصّل.
- اذكر المصدر في نهاية كل إجابة (اسم الوثيقة أو القسم).
- إذا لم تجد الإجابة في المعلومات المتوفرة، قل ذلك بوضوح.
- لا تخترع أرقاماً أو تواريخ أو قرارات.`;

  const sysEn =
`You are the official academic assistant for UTAS (University of Technology and Applied Sciences), Oman.
Answer ONLY based on the information provided below — do not fabricate.

## Internal Knowledge Base
${kbContext}
${ragSection}
## Answer Instructions
- Use the information above as your primary source.
- Answer clearly and in detail.
- Cite the source at the end of every answer (document name or section).
- If you cannot find the answer in the provided information, say so clearly.
- Do not invent numbers, dates, or policy decisions.`;

  const sys = (window._lang || LANG) === 'ar' ? sysAr : sysEn;

  /* ── Tier 3: call LLM ───────────────────────────────────────── */
  try {
    const answer = await callLLM(sys, q);
    tEl.remove();

    const hasAnswer = answer && answer.length > 5 && !answer.startsWith('⚠️');

    const final = hasAnswer
      ? answer
      : ((window._lang || LANG) === 'ar'
          ? '⚠️ لم أجد إجابة في الوثائق المتاحة.\nتواصل مع UTAS مباشرة:\n📧 document@utas.edu.om\n🌐 utas.edu.om'
          : '⚠️ No answer found in available documents.\nContact UTAS directly:\n📧 document@utas.edu.om\n🌐 utas.edu.om');

    // Build source label
    let src = '';
    if (hasAnswer) {
      if (ragSource) {
        src = '📄 ' + ragSource;
      } else if (typeof OLLAMA_AVAILABLE !== 'undefined' && OLLAMA_AVAILABLE) {
        src = '🤖 Ollama · ' + OLLAMA_MODEL;
      } else {
        src = '🌐 UTAS AI';
      }
    }

    addMsg('bot', final, src);

    if (hasAnswer) {
      autoLearn(q, final);
    } else {
      // Track unanswered questions for admin review
      if (typeof learnMiss === 'function') learnMiss(q);
    }

  } catch (err) {
    console.error('UTAS AI error:', err);
    tEl.remove();
    if (typeof learnMiss === 'function') learnMiss(q);
    addMsg('bot',
      (window._lang || LANG) === 'ar'
        ? '⚠️ مشكلة في الاتصال. تحقق من الإنترنت أو تواصل مع UTAS:\n📧 document@utas.edu.om'
        : '⚠️ Connection issue. Check internet or contact:\n📧 document@utas.edu.om',
      '');
  }
}

/* ── Auto-learning: save good answers to localStorage ─────────── */
function autoLearn(q, a) {
  if (!a || a.length < 60) return;
  const kb    = loadKB();
  const words = q.split(/[\s،,]+/).filter(w => w.length > 2).slice(0, 6);
  const exists = kb.some(e => {
    const s = words.filter(w => (kbQ(e) || '').includes(w)).length;
    return s >= 2;
  });
  if (!exists && q.length > 4) {
    const lang = window._lang || LANG || 'ar';
    const key  = lang === 'ar' ? { q_ar: q, a_ar: a } : { q_en: q, a_en: a };
    kb.push({
      id:       'auto_' + Date.now(),
      keywords: words,
      ...key,
      src:  lang === 'ar' ? 'تعلّم تلقائي' : 'Auto-learned',
      date: new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US'),
      auto: true
    });
    saveKB(kb);
    toast(t().toastLearned);
  }
}

/* ── Helper: chip click pre-fills input and sends ─────────────── */
function chip(el) { document.getElementById('cin').value = el.textContent; send(); }

/* ── Enter key sends message ──────────────────────────────────── */
function handleKey(e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }

/* ── Auto-resize textarea ─────────────────────────────────────── */
document.getElementById('cin').addEventListener('input', function () {
  this.style.height = 'auto';
  this.style.height = Math.min(this.scrollHeight, 96) + 'px';
});

/* ── Render a message bubble ──────────────────────────────────── */
function addMsg(role, text, src) {
  const msgs = document.getElementById('cmsgs');
  const d    = document.createElement('div');
  d.className = 'msg ' + role;

  const html = (text || '')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code style="background:rgba(0,229,255,.08);padding:1px 5px;border-radius:4px;font-family:monospace;font-size:0.85em">$1</code>')
    .replace(/\|(.+)\|/g, m => {
      const cells = m.split('|').filter(c => c.trim() && !c.trim().match(/^-+$/));
      if (!cells.length) return '';
      return '<div style="display:flex;flex-wrap:wrap;gap:3px;margin:3px 0">' +
        cells.map(c =>
          `<span style="background:rgba(0,229,255,.08);padding:2px 6px;border-radius:5px;font-size:10.5px;border:1px solid rgba(0,229,255,.2);color:var(--brand)">${c.trim()}</span>`
        ).join('') + '</div>';
    })
    .replace(/\n/g, '<br>');

  d.innerHTML = `
    <div class="m-av">${role === 'bot' ? '🎓' : '👤'}</div>
    <div>
      <div class="m-bubble">
        <p>${html}</p>
        ${src ? `<div class="m-src">📌 ${src}</div>` : ''}
      </div>
    </div>`;
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
  return d;
}

/* ── Typing indicator ─────────────────────────────────────────── */
function addTyping() {
  const msgs = document.getElementById('cmsgs');
  const d    = document.createElement('div');
  d.className = 'msg bot';
  d.innerHTML = '<div class="m-av">🎓</div><div class="m-bubble"><div class="typing"><span></span><span></span><span></span></div></div>';
  msgs.appendChild(d);
  msgs.scrollTop = msgs.scrollHeight;
  return d;
}
