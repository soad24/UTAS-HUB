/* ================================================================
   UTAS Academic Hub — Search Engine
   File: js/search.js
   Description: Local knowledge base storage (localStorage) and
   the core retrieval algorithm (findAnswer).

   HOW findAnswer WORKS:
   1. Splits the user query into words
   2. Scores every KB entry: +4 exact keyword match, +2 partial
   3. Returns the highest-scoring entry if score >= 2
   4. Returns null → triggers Claude API fallback in chat.js
================================================================ */

const KB_KEY='utas_kb_v6';
function loadKB(){try{return JSON.parse(localStorage.getItem(KB_KEY)||'[]');}catch{return [];}}
function saveKB(k){localStorage.setItem(KB_KEY,JSON.stringify(k));updateCounts();}
function allKB(){return [...BUILTIN_KB,...loadKB()];}
function updateCounts(){const n=BUILTIN_KB.length+loadKB().length;document.getElementById('kbn').textContent=n;document.getElementById('st-kb').textContent=n;}
function kbQ(e){return LANG==='ar'?(e.q_ar||e.q):(e.q_en||e.q_ar||e.q);}
function kbA(e){return LANG==='ar'?(e.a_ar||e.a):(e.a_en||e.a_ar||e.a);}
updateCounts();

/* ═══════════════════════════════════════════════════════════

function findAnswer(q){
  const all=allKB(),low=q.toLowerCase(),words=low.split(/[\s،,؟?]+/).filter(w=>w.length>1);
  let best=null,bestScore=0;
  for(const e of all){
    let score=0;
    for(const kw of (e.keywords||[])){
      const kwl=kw.toLowerCase();
      if(low.includes(kwl))score+=4;
      else if(words.some(w=>kwl.includes(w)||w.includes(kwl)))score+=2;
    }
    const eq=(kbQ(e)||'').toLowerCase();
    for(const w of words)if(eq.includes(w))score+=1;
    if(score>bestScore){bestScore=score;best=e;}
  }
  return bestScore>=2?best:null;
}

/* ── Core API caller — fixed with proper auth ── */
async function callClaude(systemPrompt, userQuestion){
