/* ================================================================
   UTAS Academic Hub — User Interface Controller
   File: js/ui.js
   Description: All UI logic:
   - i18n: Arabic/English language switching (I18N object)
   - Document panel: renderDocs(), filterDocs(), setFilter()
   - Document detail: selDoc(), closeInfo()
   - KB Modal: openKB(), closeKB(), renderKBEntries(), filterKB()
   - KB CRUD: delKE(), clearKB(), exportKB(), saveK()
   - Settings: openSettings(), closeSettings(), saveApiKey()
   - Toasts: toast()
================================================================ */

const I18N = {
  ar: {
    searchDocs:'بحث في الوثائق...', searchKB:'بحث في المعرفة...', chatPH:'اسأل أي سؤال عن UTAS...',
    kwPH:'مثال: رسوم, تكلفة, سعر الساعة', ansPH:'اكتب الإجابة التفصيلية...', srcPH:'مثال: الموقع الرسمي',
    chips:['رسوم الدراسات العليا','شروط القبول','التقويم الأكاديمي','حساب GPA','الانسحاب','برامج الماجستير','برامج CIS','سياسة الغياب','فروع وبرامجها','التأسيسي GFP'],
    welcome:`مرحباً بك في **UTAS Academic Hub** 🎓\n\nأنا مساعدك الأكاديمي الرسمي — أجيب على **أي سؤال** عن جامعة UTAS من:\n\n📄 **الوثائق الرسمية:** قرار 612/2022 · لوائح الدراسات العليا · المرسوم 76/2020\n💰 **الرسوم:** جميع برامج الماجستير\n📅 **التقويم:** مواعيد الفصول والامتحانات\n🎓 **القبول:** الشروط والإجراءات\n🌐 **المواقع الرسمية:** utas.edu.om + التواصل الاجتماعي\n\n**اسألني أي شيء يخص جامعتك 👇**`,
    tagLabels:{reg:'لائحة',post:'عليا',dec:'قرار',eng:'إنجليزي',law:'مرسوم',center:'مركز'},
    noResults:'لا توجد نتائج', toastLearned:'✨ تعلّمت إجابة جديدة!', toastDeleted:'تم الحذف',
    toastCleared:'تم المسح', toastExported:'تم التصدير', toastSaved:'✅ تم التعليم!',
    confirmClear:'حذف المعرفة المكتسبة؟', fillBoth:'يرجى ملء الحقول.',
    linkCount:d=>d+' ارتباط', year:'📅 ',
  },
  en: {
    searchDocs:'Search documents...', searchKB:'Search knowledge...', chatPH:'Ask anything about UTAS...',
    kwPH:'e.g. fees, tuition', ansPH:'Write the detailed answer...', srcPH:'e.g. official website',
    chips:['PG Fees','Admission Requirements','Academic Calendar','GPA Calculation','Withdrawal Policy','Master Programs','CIS Programs','Attendance Policy','Branch Programs','GFP Foundation'],
    welcome:`Welcome to **UTAS Academic Hub** 🎓\n\nI'm your official academic assistant — I answer **any question** about UTAS from:\n\n📄 **Official Documents:** Decision 612/2022 · PG Regulations · Royal Decree 76/2020\n💰 **Fees:** All master's programmes\n📅 **Calendar:** Semester dates & exam schedules\n🎓 **Admission:** Requirements & procedures\n🌐 **Official Sources:** utas.edu.om + Social media\n\n**Ask me anything about your university 👇**`,
    tagLabels:{reg:'Reg',post:'PG',dec:'Policy',eng:'EN',law:'Decree',center:'Hub'},
    noResults:'No results', toastLearned:'✨ Learned a new answer!', toastDeleted:'Deleted',
    toastCleared:'Cleared', toastExported:'Exported', toastSaved:'✅ Saved!',
    confirmClear:'Delete learned knowledge?', fillBoth:'Please fill all fields.',
    linkCount:d=>d+' links', year:'📅 ',
  }
};
let LANG = localStorage.getItem('utas_lang') || 'ar';
function t(){return I18N[LANG];}
function setLang(l){
  LANG = l; localStorage.setItem('utas_lang', l);
  document.documentElement.setAttribute('lang', l);
  document.documentElement.setAttribute('dir', l==='ar'?'rtl':'ltr');
  document.documentElement.setAttribute('data-lang', l);
  document.getElementById('lb-ar').classList.toggle('active', l==='ar');
  document.getElementById('lb-en').classList.toggle('active', l==='en');
  applyPlaceholders(); renderDocs(document.getElementById('dsearch').value||''); renderChips();
  if(document.getElementById('kbm').classList.contains('open')) renderKBEntries(document.getElementById('kbsearch').value||'');
  rebuildGlobeLabels();
}
function applyPlaceholders(){
  document.getElementById('dsearch').placeholder = t().searchDocs;
  document.getElementById('kbsearch').placeholder = t().searchKB;
  document.getElementById('cin').placeholder = t().chatPH;
  document.getElementById('aq').placeholder = t().kwPH;
  document.getElementById('aa').placeholder = t().ansPH;
  document.getElementById('as').placeholder = t().srcPH;
}

/* ═══════════════════════════════════════════════════════════

function renderDocs(q=''){
  const w=document.getElementById('dlw'); const TL=t().tagLabels;
  const list=DOCS.filter(d=>{
    if(d.id==='center')return false;
    if(activeF!=='all'&&d.type!==activeF)return false;
    const title=LANG==='ar'?d.title_ar:d.title_en;
    if(q&&!title.toLowerCase().includes(q.toLowerCase()))return false;
    return true;
  });
  w.innerHTML=list.map(d=>{
    const title=LANG==='ar'?d.title_ar:d.title_en;
    const tag=TL[d.type]||'—';
    return `<div class="doc ${d.type}" data-id="${d.id}" onclick="selDoc('${d.id}')">
      <div class="doc-title">${title}</div>
      <div class="doc-meta">
        <span class="tag ${d.type}">${tag}</span>
        <span class="doc-year">${d.year}</span>
        <span class="doc-year">·</span>
        <span class="doc-year">${d.lang}</span>
        <span class="doc-conn">⬢ ${d.conn}</span>
      </div></div>`;
  }).join('');
  document.getElementById('dcnt').textContent=list.length;
}
function filterDocs(v){renderDocs(v);}
function setFilter(el,f){activeF=f;document.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('on'));el.classList.add('on');renderDocs(document.getElementById('dsearch').value);}
renderDocs();

function renderChips(){
  const box=document.getElementById('chipsarea');
  box.innerHTML=t().chips.map(c=>`<button class="suggest" onclick="chip(this)">${c}</button>`).join('');
}

/* ═══════════════════════════════════════════════════════════
   3D NEURAL GLOBE
   ═══════════════════════════════════════════════════════════ */
const globeCanvas = document.getElementById('globe');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 2000);
camera.position.z = 380;
const renderer = new THREE.WebGLRenderer({canvas:globeCanvas, antialias:true, alpha:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));


function selDoc(id){
  const d=DOCS.find(x=>x.id===id);if(!d)return;
  const tagLabel = (t().tagLabels[d.type]||d.type).toUpperCase();
  document.getElementById('ic-tag').textContent = '// '+tagLabel;
  document.getElementById('ic-id').textContent = 'ID:'+d.id.toUpperCase();
  document.getElementById('ic-title').textContent=LANG==='ar'?d.title_ar:d.title_en;
  document.getElementById('ic-desc').textContent=LANG==='ar'?d.desc_ar:d.desc_en;
  document.getElementById('ic-year').textContent=t().year+d.year;
  document.getElementById('ic-lang').textContent='🌐 '+d.lang;
  document.getElementById('ic-conn').textContent='⬢ '+t().linkCount(d.conn);
  const lk=document.getElementById('ic-link');
  lk.href=d.url;lk.style.display=d.url==='#'?'none':'inline-flex';
  document.getElementById('info-card').classList.add('open');
  document.querySelectorAll('.doc').forEach(el=>el.classList.toggle('sel', el.dataset.id===id));
}
function closeInfo(){document.getElementById('info-card').classList.remove('open');}

/* ═══════════════════════════════════════════════════════════
   CHAT
   ═══════════════════════════════════════════════════════════ */
function findAnswer(q){

function openKB(){document.getElementById('kbm').classList.add('open');renderKBEntries('');}
function closeKB(){document.getElementById('kbm').classList.remove('open');}
function renderKBEntries(f){
  const all=allKB();
  const fil=f?all.filter(e=>(kbQ(e)||'').toLowerCase().includes(f.toLowerCase())||(kbA(e)||'').toLowerCase().includes(f.toLowerCase())):all;
  const w=document.getElementById('kbe');
  if(!fil.length){w.innerHTML=`<div class="k-empty"><div style="font-size:38px;opacity:.3;margin-bottom:10px">🧠</div><div>${t().noResults}</div></div>`;return;}
  w.innerHTML=fil.map(e=>`
    <div class="k-entry">
      <div class="k-q">${kbQ(e)}</div>
      <div class="k-a">${(kbA(e)||'').substring(0,180)}${kbA(e)&&kbA(e).length>180?'…':''}</div>
      <div class="k-foot">
        <span class="k-src">${e.src||'—'}</span>
        <span class="k-date">${e.date||''} ${e.auto?'🤖':e.id.startsWith('f')?'🏛':''}</span>
        ${!e.id.startsWith('f')?`<button class="k-del" onclick="delKE('${e.id}')">🗑</button>`:''}
      </div>
    </div>`).join('');
}
function filterKB(v){renderKBEntries(v);}
function delKE(id){saveKB(loadKB().filter(e=>e.id!==id));renderKBEntries(document.getElementById('kbsearch').value||'');toast(t().toastDeleted);}
function clearKB(){if(!confirm(t().confirmClear))return;saveKB([]);renderKBEntries('');toast(t().toastCleared);}
function exportKB(){const b=new Blob([JSON.stringify(allKB(),null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='utas_kb.json';a.click();toast(t().toastExported);}

function openAdd(){closeKB();document.getElementById('am').classList.add('open');document.getElementById('aq').focus();}
function closeAdd(){document.getElementById('am').classList.remove('open');}
function saveK(){
  const q=document.getElementById('aq').value.trim();
  const a=document.getElementById('aa').value.trim();
  const s=document.getElementById('as').value.trim();
  if(!q||!a){alert(t().fillBoth);return;}
  const kb=loadKB();
  const key = LANG==='ar'?{q_ar:q,a_ar:a}:{q_en:q,a_en:a};
  kb.push({id:'u_'+Date.now(),keywords:q.split(/[\s،,]+/).filter(w=>w.length>1).slice(0,8),...key,src:s||(LANG==='ar'?'إضافة يدوية':'Manual entry'),date:new Date().toLocaleDateString(LANG==='ar'?'ar-EG':'en-US'),auto:false});
  saveKB(kb);
  document.getElementById('aq').value='';document.getElementById('aa').value='';document.getElementById('as').value='';
  closeAdd();toast(t().toastSaved);
}
function toast(msg){const el=document.getElementById('toast');document.getElementById('tmsg').textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3000);}

/* ── Settings / API Key ── */
function openSettings(){
  const modal=document.getElementById('settings-modal');
  modal.classList.add('open');
  const stored=sessionStorage.getItem('utas_api_key')||'';
  document.getElementById('api-key-input').value=stored;
}
function closeSettings(){document.getElementById('settings-modal').classList.remove('open');}
function saveApiKey(){
  const key=document.getElementById('api-key-input').value.trim();
  if(key){
    sessionStorage.setItem('utas_api_key',key);
    document.getElementById('api-status-dot').style.background='#10B981';
    toast(LANG==='ar'?'✅ تم حفظ مفتاح API!':'✅ API key saved!');
  } else {
    sessionStorage.removeItem('utas_api_key');
    document.getElementById('api-status-dot').style.background='#F43F5E';
    toast(LANG==='ar'?'🔑 تم مسح المفتاح':'🔑 Key cleared');
  }
  closeSettings();
}
/* Check key on load */
(function(){
  const k=sessionStorage.getItem('utas_api_key');
  if(k)document.getElementById('api-status-dot').style.background='#10B981';
})();
document.getElementById('kbm').addEventListener('click',e=>{if(e.target===e.currentTarget)closeKB();});
document.getElementById('am').addEventListener('click',e=>{if(e.target===e.currentTarget)closeAdd();});
