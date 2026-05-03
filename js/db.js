/* ================================================================
   UTAS Academic Hub — Knowledge Database
   File: js/db.js
   Description: All knowledge base entries (BUILTIN_KB), official
   document metadata (DOCS), and knowledge graph links (LINKS).
   To add a new topic: add an entry to BUILTIN_KB following the
   same schema: id, keywords[], q_ar, q_en, a_ar, a_en, src.
================================================================ */

const BUILTIN_KB = [
  {id:'f1',keywords:['رسوم','تكلفة','سعر','رسوم الماجستير','rسوم dti','fees','tuition','cost','credit hour'],
   q_ar:'ما هي رسوم برامج الدراسات العليا في UTAS؟', q_en:'What are UTAS postgraduate program fees?',
   a_ar:`**رسوم الدراسات العليا – UTAS 2026 (ريال عُماني)**\n\n**للطلاب العُمانيين:**\n| البرنامج | قبول | تسجيل/فصل | ساعة | الإجمالي |\n| DTI | 50 | 30 | 100 | 3000 |\n| MBA | 50 | 30 | 100 | 3000 |\n| الجمارك والضرائب | 50 | 30 | 100 | 3000 |\n| TESOL | 50 | 30 | 100 | 3000 |\n| هندسة التعدين | 50 | 30 | 110 | 3300 |\n| تحول الطاقة | 50 | 30 | 110 | 3300 |\n| الأمن الغذائي | 50 | 30 | 110 | 3300 |\n\n**للطلاب الدوليين:** 120-130 ر.ع/ساعة — الإجمالي 3600-3900\n\n⚠️ الإجمالي لا يشمل رسوم القبول والتسجيل.`,
   a_en:`**UTAS Postgraduate Fees — 2026 (OMR)**\n\n**For Omani students:**\n| Program | Admission | Reg/sem | Hour | Total |\n| DTI | 50 | 30 | 100 | 3000 |\n| MBA | 50 | 30 | 100 | 3000 |\n| Customs & Taxation | 50 | 30 | 100 | 3000 |\n| TESOL | 50 | 30 | 100 | 3000 |\n| Mining Engineering | 50 | 30 | 110 | 3300 |\n| Energy Transition | 50 | 30 | 110 | 3300 |\n| Food Security | 50 | 30 | 110 | 3300 |\n\n**International:** OMR 120-130/hr — Total 3600-3900\n\n⚠️ Totals exclude admission & registration.`,
   src:'utas.edu.om/Admission/Postgraduate/Tuition-Fees'},
  {id:'f2',keywords:['شروط','قبول','متطلبات','admission','requirements'],
   q_ar:'شروط القبول في الدراسات العليا', q_en:'PG admission requirements',
   a_ar:`**الشروط العامة:**\n1. ✅ بكالوريوس GPA **2.5/4.0** أو خبرة **سنتان**\n2. ✅ IELTS Academic **6.0** أو ما يعادله\n3. ✅ تخصص ذو صلة\n4. ✅ موافقة جهة العمل (للموظفين)\n5. ✅ اجتياز المقابلة\n\n**DTI:** سنتان خبرة + CV.\n**TESOL:** IELTS 6.5 + رسالة توصية.`,
   a_en:`**General requirements:**\n1. ✅ Bachelor's GPA **2.5/4.0** or **2 years** experience\n2. ✅ IELTS Academic **6.0**\n3. ✅ Relevant specialization\n4. ✅ Employer approval\n5. ✅ Pass interview\n\n**DTI:** 2 yrs experience + CV.\n**TESOL:** IELTS 6.5 + recommendation letter.`,
   src:'utas.edu.om/Admission/Postgraduate'},
  {id:'f3',keywords:['تقويم','مواعيد','calendar','semester'],
   q_ar:'التقويم الأكاديمي 2025/2026', q_en:'Academic Calendar 2025/2026',
   a_ar:`**الخريف 2025:**\n• بداية: 31 أغسطس 2025\n• تعريفي: 31 أغسطس – 4 سبتمبر\n• حذف وإضافة: 7 – 11 سبتمبر\n• منتصف الفصل: 19 – 23 أكتوبر\n• **آخر انسحاب: 30 أكتوبر 2025**\n• نهاية الدراسة: 18 ديسمبر\n• النهائية: 21 ديسمبر+`,
   a_en:`**Fall 2025:**\n• Start: 31 Aug 2025\n• Orientation: 31 Aug – 4 Sep\n• Add-drop: 7 – 11 Sep\n• Midterms: 19 – 23 Oct\n• **Last withdrawal: 30 Oct 2025**\n• End of classes: 18 Dec\n• Finals: 21 Dec+`,
   src:'utas.edu.om/Admission/Academic-Calendar'},
  {id:'f4',keywords:['معدل','gpa','درجة','grades'],
   q_ar:'كيف يُحسب المعدل GPA؟', q_en:'How is the GPA calculated?',
   a_ar:`**نظام التقديرات:**\n| 90-100 A+ 4.0 | 85-89 A 4.0 | 80-84 A- 3.7 |\n| 75-79 B+ 3.3 | 70-74 B 3.0 | 65-69 B- 2.7 |\n| 60-64 C+ 2.3 | 55-59 C 2.0 | 50-54 C- 1.7 |\n| <50 F 0.0 |\n\nبكالوريوس GPA 2.0 | ماجستير GPA 3.0\nالصيغة: (مجموع نقاط × ساعات) ÷ إجمالي الساعات`,
   a_en:`**Grade System:**\n| 90-100 A+ 4.0 | 85-89 A 4.0 | 80-84 A- 3.7 |\n| 75-79 B+ 3.3 | 70-74 B 3.0 | 65-69 B- 2.7 |\n| 60-64 C+ 2.3 | 55-59 C 2.0 | 50-54 C- 1.7 |\n| <50 F 0.0 |\n\nUndergrad GPA 2.0 | Master GPA 3.0\nFormula: (Σ points × credits) ÷ total credits`,
   src:'قرار 612/2022'},
  {id:'f5',keywords:['انسحاب','withdrawal','drop'],
   q_ar:'سياسة الانسحاب', q_en:'Withdrawal Policy',
   a_ar:`⏱ **1-2:** انسحاب كامل بلا أثر\n📝 **3-6:** W دون تأثير\n⚠️ **7-8:** آخر موعد (30 أكتوبر)\n🚫 **بعد 8:** موافقة استثنائية`,
   a_en:`⏱ **Weeks 1-2:** Full withdrawal\n📝 **Weeks 3-6:** W grade, no GPA impact\n⚠️ **Weeks 7-8:** Last (30 Oct)\n🚫 **After:** Dean's approval`,
   src:'قرار 612/2022'},
  {id:'f6',keywords:['برامج','تخصصات','programs','masters'],
   q_ar:'برامج الدراسات العليا', q_en:'PG Programs',
   a_ar:`🎓 **الأعمال:** MBA · الجمارك والضرائب\n💻 **CIS:** DTI\n⚙️ **الهندسة:** التعدين · الاعتمادية · تحول الطاقة\n🌱 **العلوم التطبيقية:** الأمن الغذائي 🆕\n📚 **التربية:** TESOL (رقمي/أكاديمي)\n📋 pg.utas.edu.om`,
   a_en:`🎓 **Business:** MBA · Customs & Taxation\n💻 **CIS:** DTI\n⚙️ **Engineering:** Mining · Reliability · Energy Transition\n🌱 **Applied Sci:** Food Security 🆕\n📚 **Education:** TESOL (Digital/Academic)\n📋 pg.utas.edu.om`,
   src:'utas.edu.om'},
  {id:'f7',keywords:['مرسوم','76/2020','royal decree'],
   q_ar:'المرسوم السلطاني 76/2020', q_en:'Royal Decree 76/2020',
   a_ar:`**تأسيس UTAS (2020):**\n📌 دمج مؤسسات التعليم التقني\n📌 الشخصية الاعتبارية والاستقلالية المالية\n📌 خدمة رؤية عُمان 2040\n📌 إنشاء مجلس الجامعة\n🏛 مسقط، صحار، صلالة، نزوى، الرستاق`,
   a_en:`**UTAS Establishment (2020):**\n📌 Merged technical institutions\n📌 Legal & financial autonomy\n📌 Serves Oman Vision 2040\n📌 Established University Council\n🏛 Muscat, Sohar, Salalah, Nizwa, Rustaq`,
   src:'utas.edu.om/About/Bylaws-and-Policies'},
  {id:'f9',keywords:['تسجيل','registration','cims','نظام','ايميل','بريد','student portal'],
   q_ar:'كيف أدخل على نظام التسجيل CIMS أو بريدي الجامعي؟', q_en:'How to access CIMS portal or university email?',
   a_ar:`**منظومة الطالب الرقمية:**
🔗 **CIMS:** https://cims.utas.edu.om
🔗 **البريد:** outlook.office.com (اسم_المستخدم@utas.edu.om)
🔗 **MS Teams:** teams.microsoft.com

**للمشاكل التقنية:**
📧 helpdesk@utas.edu.om
📞 الدعم التقني في الفرع`,
   a_en:`**Student Digital Portals:**
🔗 **CIMS:** https://cims.utas.edu.om
🔗 **Email:** outlook.office.com (username@utas.edu.om)
🔗 **MS Teams:** teams.microsoft.com

**Technical issues:**
📧 helpdesk@utas.edu.om
📞 IT support at your campus`,
   src:'utas.edu.om — Student Services'},
  {id:'f10',keywords:['تخرج','graduation','متطلبات التخرج','ساعات','credit hours','درجة'],
   q_ar:'ما متطلبات التخرج في UTAS؟', q_en:'What are UTAS graduation requirements?',
   a_ar:`**متطلبات التخرج – قرار 612/2022:**
✅ إتمام جميع الساعات المعتمدة للبرنامج
✅ GPA لا يقل عن **2.0** للبكالوريوس
✅ GPA لا يقل عن **3.0** للماجستير
✅ لا توجد مواد راسب فيها
✅ تسوية جميع الرسوم الجامعية
✅ إنجاز متطلبات التدريب أو الرسالة

📝 التقديم للتخرج: عبر CIMS قبل نهاية الفصل`,
   a_en:`**Graduation Requirements — Decision 612/2022:**
✅ Complete all programme credit hours
✅ Minimum GPA **2.0** (undergraduate)
✅ Minimum GPA **3.0** (master's)
✅ No outstanding failed courses
✅ All fees settled
✅ Training/thesis completed

📝 Apply via CIMS before end of semester`,
   src:'قرار 612/2022 — utas.edu.om'},
  {id:'f11',keywords:['تحذير أكاديمي','probation','فصل','dismissal','warning','رسوب'],
   q_ar:'ما هو التحذير الأكاديمي وشروط الفصل؟', q_en:'What is academic probation and dismissal policy?',
   a_ar:`**التحذيرات الأكاديمية – قرار 612/2022:**
⚠️ **تحذير أول:** GPA < 2.0 فصل واحد
⚠️ **تحذير ثاني:** GPA < 2.0 فصلين متتاليين
🚫 **الفصل:** ثلاثة فصول متتالية بـ GPA < 2.0

**للماجستير:**
⚠️ تحذير: GPA < 3.0
🚫 الفصل: فصلين متتاليين < 3.0`,
   a_en:`**Academic Probation — Decision 612/2022:**
⚠️ **1st warning:** GPA < 2.0 for one semester
⚠️ **2nd warning:** GPA < 2.0 two consecutive semesters
🚫 **Dismissal:** Three consecutive semesters below 2.0

**Master's:**
⚠️ Warning: GPA < 3.0
🚫 Dismissal: Two consecutive semesters below 3.0`,
   src:'قرار 612/2022'},
  {id:'f12',keywords:['تأجيل','deferment','إجازة دراسية','leave','semester leave'],
   q_ar:'كيف أؤجل الفصل الدراسي؟', q_en:'How to defer or take a semester leave?',
   a_ar:`**إجراءات تأجيل الفصل – قرار 612/2022:**
1. تقديم طلب رسمي عبر CIMS أو مكتب التسجيل
2. الحصول على موافقة المرشد الأكاديمي
3. موافقة عميد الكلية

⏰ **المواعيد:**
• يجب التقديم قبل انتهاء أسبوع الإضافة والحذف
• يُسمح بتأجيل فصلين كحد أقصى

📧 registrar@utas.edu.om`,
   a_en:`**Semester Deferment — Decision 612/2022:**
1. Submit formal request via CIMS or Registrar
2. Academic advisor approval
3. College Dean approval

⏰ **Deadlines:**
• Must apply before end of add-drop week
• Maximum 2 semester deferments allowed

📧 registrar@utas.edu.om`,
   src:'قرار 612/2022'},
  {id:'f13',keywords:['فروع','campuses','أفرع','نزوى','مسقط','صحار','صلالة','إبراء','إبري','الرستاق','السويق','خصب','السر'],
   q_ar:'ما هي أفرع UTAS وأين مواقعها؟', q_en:'What are the UTAS campuses and locations?',
   a_ar:`**أفرع جامعة UTAS – 11 فرعاً في 9 محافظات:**
🏛 مسقط | 🏛 نزوى | 🏛 صحار | 🏛 صلالة | 🏛 الرستاق
🏛 إبراء | 🏛 إبري | 🏛 السويق (المصنعة) | 🏛 السر | 🏛 خصب | 🏛 شناص

📞 الاتصال العام: utas.edu.om/Contact
🌐 الموقع الرسمي: www.utas.edu.om`,
   a_en:`**UTAS Campuses — 11 branches in 9 governorates:**
🏛 Muscat | 🏛 Nizwa | 🏛 Sohar | 🏛 Salalah | 🏛 Rustaq
🏛 Ibra | 🏛 Ibri | 🏛 Al Musannah | 🏛 Sur | 🏛 Khasab | 🏛 Shinas

📞 Contact: utas.edu.om/Contact
🌐 Website: www.utas.edu.om`,
   src:'utas.edu.om/About'},
  {id:'f14',keywords:['نقل','transfer','تحويل','انتقال','كلية أخرى'],
   q_ar:'كيف أنقل من تخصص أو فرع لآخر؟', q_en:'How to transfer to another major or campus?',
   a_ar:`**الانتقال الداخلي – قرار 612/2022:**
📋 **الشروط:**
• إتمام فصل دراسي كامل على الأقل
• GPA لا يقل عن 2.0
• توفر مقاعد في التخصص المطلوب

📝 **الإجراءات:**
1. طلب عبر CIMS أو مكتب التسجيل
2. موافقة التخصصين (القديم والجديد)
3. موافقة مجلس الكلية

⏰ التقديم: بداية كل فصل دراسي`,
   a_en:`**Internal Transfer — Decision 612/2022:**
📋 **Requirements:**
• Completed at least one full semester
• GPA not less than 2.0
• Available seats in requested major

📝 **Process:**
1. Apply via CIMS or Registrar office
2. Approval from both departments
3. College Council approval

⏰ Applications: Start of each semester`,
   src:'قرار 612/2022'},
    {id:'f8',keywords:['قرار 612','612/2022','regulations'],
   q_ar:'قرار 612/2022 اللوائح الأكاديمية', q_en:'Decision 612/2022',
   a_ar:`📌 الفصل 1: القبول والتسجيل\n📌 الفصل 2: الساعات المعتمدة\n📌 الفصل 3: التقييم والدرجات\n📌 الفصل 4: التحذيرات والفصل\n📌 الفصل 5: متطلبات التخرج\n📌 الفصل 6: السياسات التأديبية`,
   a_en:`📌 Ch 1: Admission & Registration\n📌 Ch 2: Credit hours\n📌 Ch 3: Assessment & grading\n📌 Ch 4: Warnings & dismissal\n📌 Ch 5: Graduation\n📌 Ch 6: Discipline`,
   src:'قرار 612/2022'},

  /* ── NEW KB ENTRIES (from policy files) ── */
  {id:'f15',keywords:['gfp','تأسيسي','foundation','english placement','ept','مستوى اللغة','رياضيات','computing skills','preparatory'],
   q_ar:'ما هو برنامج التأسيسي GFP في UTAS؟', q_en:'What is the GFP General Foundation Program at UTAS?',
   a_ar:`**برنامج التأسيسي العام (GFP) — 2025/2026**\n\n🎯 **ثلاثة مكونات:**\n📘 **اللغة الإنجليزية (EL):** 4 مستويات (GE1→GE4)\n📐 **الرياضيات:** مسار العلوم (MS) أو العلوم الاجتماعية (MSS)\n💻 **مهارات الحوسبة (CS):** مادة واحدة\n\n**القبول:**\n• يُحدد المستوى بناءً على اختبار التوظيف (EPT)\n• الحد الأدنى للاجتياز: 50%\n• لا يُحتسب GFP في معدل البكالوريوس\n\n**التقييم:** 40% مستمر + 60% نهائي\n\n📋 مركز الدراسات التحضيرية — utas.edu.om`,
   a_en:`**General Foundation Programme (GFP) — 2025/2026**\n\n🎯 **Three components:**\n📘 **English Language (EL):** 4 levels (GE1→GE4)\n📐 **Mathematics:** Sciences track (MS) or Social Sciences (MSS)\n💻 **Computing Skills (CS):** one course\n\n**Admission:**\n• Level determined by English Placement Test (EPT)\n• Minimum pass: 50%\n• GFP grades do not affect degree GPA\n\n**Assessment:** 40% Continuous + 60% Final\n\n📋 Preparatory Studies Centre — utas.edu.om`,
   src:'UTAS GFP Prospectus V5 2025/2026'},

  {id:'f16',keywords:['cis','cyber','network computing','software engineering','data science','artificial intelligence','بكالوريوس','دبلوم','advanced diploma','تقنية المعلومات','برامج الكلية','college programs'],
   q_ar:'ما هي برامج كلية الحوسبة وتقنية المعلومات CIS؟', q_en:'What programs does the College of Computing and Information Sciences offer?',
   a_ar:`**كلية الحوسبة وتقنية المعلومات (CIS) — UTAS**\n\n📚 **5 برامج أكاديمية — 4 مستويات:**\n\n| البرنامج | دبلوم | دبلوم عالي | بكالوريوس تقنية |\n|---|---|---|---|\n| نظم المعلومات | ✅ | ✅ | ✅ |\n| أمن المعلومات (Cyber) | — | ✅ | ✅ |\n| الشبكات (Network Computing) | ✅ | ✅ | ✅ |\n| هندسة البرمجيات | ✅ | ✅ | ✅ |\n| علوم البيانات والذكاء الاصطناعي | — | ✅ | ✅ |\n\n🎓 **مسار الدراسة:** GFP ← دبلوم (2 سنة) ← دبلوم عالي (سنة) ← B.Tech (سنة)\n\n📋 utas.edu.om/CIS`,
   a_en:`**College of Computing and Information Sciences (CIS) — UTAS**\n\n📚 **5 programs — 4 levels:**\n\n| Program | Diploma | Adv.Diploma | B.Tech |\n|---|---|---|---|\n| Information Systems | ✅ | ✅ | ✅ |\n| Cyber & Info Security | — | ✅ | ✅ |\n| Network Computing | ✅ | ✅ | ✅ |\n| Software Engineering | ✅ | ✅ | ✅ |\n| Data Science & AI | — | ✅ | ✅ |\n\n🎓 **Study path:** GFP → Diploma (2 yrs) → Adv.Diploma (1 yr) → B.Tech (1 yr)\n\n📋 utas.edu.om/CIS`,
   src:'Approved Curriculum V5 — CIS College 2022'},

  {id:'f17',keywords:['فرع','برامج الفرع','نزوى برامج','صور برامج','مسقط برامج','صحار برامج','السويق برامج','ايش في','branch programs','which campus','nizwa','sur','muscat','sohar','musannah'],
   q_ar:'أي برامج ماجستير موجودة في كل فرع؟', q_en:'Which master programs are available at each branch?',
   a_ar:`**توزيع برامج الماجستير على الفروع (2026):**\n\n🏛 **نزوى + إبري:**\n• ماجستير إدارة الأعمال (MBA) — القيادة والابتكار\n\n🏛 **نزوى + صحار:**\n• ماجستير التحول الرقمي والابتكار (DTI/MSc)\n\n🏛 **المصنعة (السويق):**\n• ماجستير الجمارك والضرائب\n\n🏛 **مسقط:**\n• ماجستير هندسة تعدين المعادن (M.Tech)\n• ماجستير تحول الطاقة والاستدامة\n\n🏛 **مسقط + صحار:**\n• ماجستير تحول الطاقة والاستدامة\n\n🏛 **صور:**\n• ماجستير الأمن الغذائي 🆕\n\n📌 للتسجيل: pg.utas.edu.om`,
   a_en:`**Master programs by campus (2026):**\n\n🏛 **Nizwa + Ibri:**\n• MBA in Leadership & Innovation\n\n🏛 **Nizwa + Sohar:**\n• MSc Digital Transformation & Innovation (DTI)\n\n🏛 **Al Musannah:**\n• MSc Customs & Taxation\n\n🏛 **Muscat:**\n• M.Tech Mineral Processing Engineering\n\n🏛 **Muscat + Sohar:**\n• MSc Energy Transition & Sustainability\n\n🏛 **Sur:**\n• MSc Food Security 🆕\n\n📌 To apply: pg.utas.edu.om`,
   src:'UTAS Postgraduate Fees (PGFR) 2026'},

  {id:'f18',keywords:['مرشد أكاديمي','إرشاد','advising','advisor','academic advisor','academic advising','سياسة الإرشاد','توجيه'],
   q_ar:'ما هي سياسة الإرشاد الأكاديمي في UTAS؟', q_en:'What is the academic advising policy at UTAS?',
   a_ar:`**سياسة الإرشاد الأكاديمي — يونيو 2025**\n\n👤 **دور المرشد الأكاديمي:**\n• توجيه الطالب في اختيار المقررات\n• متابعة التقدم الأكاديمي\n• دعم الطالب في صعوبات الدراسة\n• الموافقة على طلبات الحذف والإضافة والتأجيل\n\n📋 **واجبات الطالب:**\n• التواصل مع المرشد في بداية كل فصل\n• الحصول على موافقة المرشد للتسجيل\n• الإبلاغ عن أي صعوبات مبكراً\n\n⏰ **مواعيد:** يجب مراجعة المرشد خلال أسبوعي الإضافة والحذف\n\n📧 للتواصل: سجّل طلباً عبر CIMS`,
   a_en:`**Academic Advising Policy — June 2025**\n\n👤 **Academic Advisor's role:**\n• Guide course selection\n• Monitor academic progress\n• Support struggling students\n• Approve add/drop, deferment requests\n\n📋 **Student duties:**\n• Contact advisor at semester start\n• Get advisor approval for registration\n• Report difficulties early\n\n⏰ **Timing:** Must see advisor during add-drop weeks\n\n📧 Contact: submit request through CIMS`,
   src:'UTAS Advising Policy — Approved June 2025'},

  {id:'f19',keywords:['كادر','موظفين','أساتذة','دكتور','staff','faculty','lecturer','CIS staff','أعضاء هيئة التدريس','dr','maha','ambusaidi','department head','hod'],
   q_ar:'من هم أعضاء هيئة التدريس في قسم CIS؟', q_en:'Who are the CIS faculty/staff members?',
   a_ar:`**كادر كلية CIS — خريف 2025:**\n\n👩‍💼 **د. مها الأنقودي** — رئيسة القسم (HOD) | 📞 داخلي 860\n👩‍💻 **صفاء الشكيلية** — منسقة تقنية المعلومات | 📞 861\n👨‍🏫 **د. محمد عمبوسعيدي** — رئيس وحدة الأمن والشبكات | 📞 862\n👩‍💻 **زوينة الريامي** — رئيسة وحدة هندسة البرمجيات | 📞 863\n👨‍🏫 **أ. أزمودين** — محاضر | 📞 306\n👨‍🏫 **د. ناصر الحضرمي** — محاضر أول | 📞 301\n👨‍🏫 **أ. أحمد العبري** — محاضر | 📞 301\n\n📧 نمط البريد: firstname.lastname@utas.edu.om`,
   a_en:`**CIS Faculty/Staff — Fall 2025:**\n\n👩‍💼 **Dr. Maha Al-Anqoudi** — HOD | 📞 ext. 860\n👩‍💻 **Ms. Safa Al-Shukaili** — IT Coordinator | 📞 861\n👨‍🏫 **Dr. Mohammed Ambusaidi** — HoU Cybersecurity | 📞 862\n👩‍💻 **Ms. Zuwaina Al-Riyami** — HoU Software Eng | 📞 863\n👨‍🏫 **Mr. Azamuddin Syed** — Lecturer | 📞 306\n👨‍🏫 **Dr. Nasser Al-Hadhrami** — Senior Lecturer | 📞 301\n👨‍🏫 **Mr. Ahmed Al-Abri** — Lecturer | 📞 301\n\n📧 Email pattern: firstname.lastname@utas.edu.om`,
   src:'UTAS Staff Data — Fall 2025'},

  {id:'f20',keywords:['رسالة','thesis','dissertation','ماجستير بحث','pg regulations','نظام الدراسات العليا','2024-0390','postgraduate regulations'],
   q_ar:'ما هي لوائح الدراسات العليا 2024-0390؟', q_en:'What are the PG Master regulations 2024-0390?',
   a_ar:`**نظام الدراسات العليا 2024-0390:**\n\n📋 **القبول:** GPA 2.5 + IELTS 6.0 + خبرة 2 سنة\n⏱ **مدة البرنامج:** سنة - سنتان (قابلة للتمديد)\n📝 **متطلبات التخرج:**\n• إنهاء جميع المقررات بـ GPA ≥ 3.0\n• تقديم وإجازة الرسالة البحثية\n• موافقة لجنة الامتحان\n\n🔄 **الانسحاب من الرسالة:**\n• يُسمح بتغيير موضوع الرسالة مرة واحدة\n• بموافقة المشرف ومجلس الكلية\n\n📧 registrar@utas.edu.om | pg.utas.edu.om`,
   a_en:`**PG Regulations 2024-0390:**\n\n📋 **Admission:** GPA 2.5 + IELTS 6.0 + 2 yrs experience\n⏱ **Program duration:** 1-2 years (extendable)\n📝 **Graduation requirements:**\n• Complete all courses with GPA ≥ 3.0\n• Submit and defend thesis\n• Examination committee approval\n\n🔄 **Thesis change:**\n• Topic change allowed once\n• With supervisor + College Council approval\n\n📧 registrar@utas.edu.om | pg.utas.edu.om`,
   src:'UTAS PG Regulations 2024-0390'},

  {id:'f21',keywords:['ربيع','spring','2026','فصل الربيع','spring 2026','spring semester','الفصل الثاني','second semester'],
   q_ar:'ما هي مواعيد فصل الربيع 2026؟', q_en:'What are Spring 2026 semester dates?',
   a_ar:`**فصل الربيع 2026:**\n• بداية الفصل: يناير 2026\n• إضافة وحذف: أول أسبوعين\n• **آخر موعد انسحاب:** في حدود مارس 2026\n• امتحانات النهاية: مايو 2026\n\n📅 للتقويم الكامل والمواعيد الدقيقة:\n🔗 utas.edu.om/Admission/Academic-Calendar\n\n⚠️ يُنصح دائماً بمراجعة التقويم الرسمي للتأكد من المواعيد`,
   a_en:`**Spring 2026 Semester:**\n• Semester start: January 2026\n• Add-drop: first two weeks\n• **Last withdrawal deadline:** ~March 2026\n• Final exams: May 2026\n\n📅 For exact dates and full calendar:\n🔗 utas.edu.om/Admission/Academic-Calendar\n\n⚠️ Always check the official calendar for confirmed dates`,
   src:'utas.edu.om/Admission/Academic-Calendar'},

  {id:'f22',keywords:['بكالوريوس تقنية','btech','b.tech','ساعات البكالوريوس','credit hours program','ساعات الدبلوم','diploma hours','كم ساعة','how many credits'],
   q_ar:'كم عدد الساعات المعتمدة للدبلوم والبكالوريوس في CIS؟', q_en:'How many credit hours for CIS diploma and B.Tech?',
   a_ar:`**الساعات المعتمدة لبرامج CIS:**\n\n| المستوى | الساعات | المدة |\n|---|---|---|\n| دبلوم | ~72 ساعة | سنتان |\n| دبلوم عالي | ~36 ساعة إضافية | سنة |\n| بكالوريوس تقنية (B.Tech) | ~30 ساعة إضافية | سنة |\n| **الإجمالي B.Tech** | **~138 ساعة** | **4 سنوات** |\n\n📌 بعد GFP (لا تُحتسب في المعدل)\n📋 utas.edu.om/CIS`,
   a_en:`**CIS Credit Hours:**\n\n| Level | Credits | Duration |\n|---|---|---|\n| Diploma | ~72 hours | 2 years |\n| Adv. Diploma | ~36 additional | 1 year |\n| B.Tech | ~30 additional | 1 year |\n| **B.Tech Total** | **~138 hours** | **4 years** |\n\n📌 After GFP (not counted in degree GPA)\n📋 utas.edu.om/CIS`,
   src:'Approved Curriculum V5 — CIS College 2022'},

  {id:'f23',keywords:['غياب','attendance','absent','حضور','نسبة الغياب','absenteeism','مرفوض بالغياب','dismissed attendance'],
   q_ar:'ما هي سياسة الغياب في UTAS؟', q_en:'What is the attendance/absenteeism policy?',
   a_ar:`**سياسة الغياب — قرار 612/2022:**\n\n⚠️ **تحذير أول:** غياب 15% من ساعات المادة\n🚫 **رسوب بالغياب (DN):** غياب 25% أو أكثر\n\n**ملاحظات:**\n• يشمل الغياب المبرر وغير المبرر\n• الطالب المريض يحتاج تقرير طبي رسمي\n• الغياب في الامتحانات يُعطى صفر (0)\n\n**استثناءات:**\n• الأنشطة الرسمية بموافقة الكلية\n• الوفاة في العائلة المباشرة\n\n📧 registrar@utas.edu.om`,
   a_en:`**Attendance Policy — Decision 612/2022:**\n\n⚠️ **First warning:** Absence of 15% of course hours\n🚫 **Failure by absence (DN):** 25% or more absent\n\n**Notes:**\n• Includes excused and unexcused absence\n• Sick students need official medical report\n• Exam absence = zero grade\n\n**Exceptions:**\n• Official university activities (with approval)\n• Immediate family bereavement\n\n📧 registrar@utas.edu.om`,
   src:'قرار 612/2022 — Academic Regulations'},

  {id:'f24',keywords:['تواصل اجتماعي','social media','instagram','twitter','x','facebook','snapchat','youtube','utas social','تويتر','انستغرام','فيسبوك'],
   q_ar:'ما هي حسابات UTAS على التواصل الاجتماعي؟', q_en:'What are UTAS official social media accounts?',
   a_ar:`**حسابات UTAS الرسمية:**\n\n📸 **Instagram:** instagram.com/utas_oman\n🐦 **X (تويتر):** x.com/utas_oman\n👍 **Facebook:** facebook.com/UTAS.HQ\n📺 **YouTube:** بحث عن "UTAS Oman" في يوتيوب\n\n🌐 **الموقع الرسمي:** www.utas.edu.om\n📧 **البريد العام:** info@utas.edu.om\n📞 **الهاتف العام:** +968 24 225 252\n\n⚡ للأخبار والفعاليات والإعلانات — تابع الحسابات!`,
   a_en:`**UTAS Official Social Media:**\n\n📸 **Instagram:** instagram.com/utas_oman\n🐦 **X (Twitter):** x.com/utas_oman\n👍 **Facebook:** facebook.com/UTAS.HQ\n📺 **YouTube:** Search "UTAS Oman"\n\n🌐 **Official website:** www.utas.edu.om\n📧 **General email:** info@utas.edu.om\n📞 **Phone:** +968 24 225 252\n\n⚡ Follow for news, events & announcements!`,
   src:'utas.edu.om — Official Channels'},
];
const DOCS = [
  {id:'center',label_ar:'UTAS',label_en:'UTAS',type:'center',title_ar:'جامعة التقنية والعلوم التطبيقية',title_en:'University of Technology & Applied Sciences',desc_ar:'المرجع المركزي للوائح والقرارات.',desc_en:'Central hub for academic regulations.',year:'2026',lang:'—',conn:10,url:'https://www.utas.edu.om'},
  {id:'r612',label_ar:'قرار 612',label_en:'Dec. 612',type:'reg',title_ar:'اللوائح الأكاديمية – قرار 612/2022',title_en:'Academic Regulations — Decision 612/2022',desc_ar:'القبول، التسجيل، التقييم، التخرج.',desc_en:'Admission, registration, assessment, graduation.',year:'2022',lang:'AR',conn:7,url:'https://www.utas.edu.om/Portals/0/pdf/academic-regulations.pdf'},
  {id:'rEN',label_ar:'لوائح EN',label_en:'Regs EN',type:'eng',title_ar:'النسخة الإنجليزية 2021-047',title_en:'English Regulations 2021-047',desc_ar:'النسخة الرسمية بالإنجليزية.',desc_en:'Official English version.',year:'2021',lang:'EN',conn:4,url:'https://www.utas.edu.om/Portals/0/Pdf/Approved%20Academic%20Regulation-English.pdf'},
  {id:'pgr',label_ar:'الدراسات العليا',label_en:'PG Regs',type:'post',title_ar:'نظام الدراسات العليا 2024-0390',title_en:'PG Master Regulations 2024-0390',desc_ar:'القبول، الرسالة، التخرج.',desc_en:'Admission, thesis, graduation.',year:'2024',lang:'AR',conn:5,url:'https://www.utas.edu.om/Portals/0/Pdf/pgr.pdf'},
  {id:'fees',label_ar:'الرسوم',label_en:'Fees',type:'dec',title_ar:'رسوم الدراسات العليا 2026',title_en:'PG Tuition Fees 2026',desc_ar:'الرسوم لجميع برامج الماجستير.',desc_en:'Fees for every master program.',year:'2026',lang:'AR/EN',conn:4,url:'https://www.utas.edu.om/Admission/Postgraduate/Tuition-Fees'},
  {id:'cal',label_ar:'التقويم',label_en:'Calendar',type:'dec',title_ar:'التقويم الأكاديمي 2025/2026',title_en:'Academic Calendar 2025/2026',desc_ar:'الفصول، الامتحانات، المواعيد.',desc_en:'Semesters, exams, deadlines.',year:'2025',lang:'AR',conn:3,url:'https://www.utas.edu.om/Admission/Academic-Calendar'},
  {id:'bylaws',label_ar:'الأنظمة',label_en:'Bylaws',type:'dec',title_ar:'بوابة الأنظمة والسياسات',title_en:'Bylaws & Policies Portal',desc_ar:'البوابة الرسمية للأنظمة.',desc_en:'Official portal for policies.',year:'2026',lang:'AR/EN',conn:5,url:'https://www.utas.edu.om/About/Bylaws-and-Policies'},
  {id:'rd76',label_ar:'مرسوم 76',label_en:'Decree 76',type:'law',title_ar:'المرسوم السلطاني 76/2020',title_en:'Royal Decree 76/2020',desc_ar:'المرسوم المؤسس لـ UTAS.',desc_en:'Royal decree founding UTAS.',year:'2020',lang:'AR',conn:3,url:'https://www.utas.edu.om/Portals/0/Pdf/2020-076%20%D9%85%D8%B1%D8%B3%D9%88%D9%85%20%D8%A7%D9%86%D8%B4%D8%A7%D8%A1%20%D8%A7%D9%84%D8%AC%D8%A7%D9%85%D8%B9%D8%A9.pdf'},
  {id:'adm',label_ar:'القبول',label_en:'Admission',type:'dec',title_ar:'القبول والتسجيل',title_en:'Admission & Registration',desc_ar:'قبول جديد، انتقال.',desc_en:'New admission, transfer.',year:'2026',lang:'AR/EN',conn:4,url:'https://www.utas.edu.om/Admission/Undergraduate'},
  {id:'pg',label_ar:'الدراسات العليا',label_en:'Postgrad',type:'post',title_ar:'قبول الدراسات العليا',title_en:'PG Admission',desc_ar:'شروط، برامج، رسوم.',desc_en:'Requirements, programs, fees.',year:'2026',lang:'AR/EN',conn:5,url:'https://www.utas.edu.om/Admission/Postgraduate'},
  {id:'dti',label_ar:'DTI',label_en:'DTI',type:'post',title_ar:'ماجستير التحول الرقمي والابتكار',title_en:'MSc Digital Transformation & Innovation',desc_ar:'برنامج MSc DTI في CIS.',desc_en:'MSc DTI in CIS.',year:'2026',lang:'EN',conn:4,url:'https://www.utas.edu.om/Admission/Postgraduate/MDTI'},
  {id:'cis',label_ar:'كلية CIS',label_en:'CIS College',type:'dec',title_ar:'كلية الحوسبة',title_en:'College of Computing & Info Sciences',desc_ar:'الكلية المضيفة لبرامج CIS.',desc_en:'Host for CIS programs.',year:'2026',lang:'—',conn:3,url:'https://www.utas.edu.om'},
  {id:'sl',label_ar:'حياة طلابية',label_en:'Student Life',type:'dec',title_ar:'الحياة الطلابية',title_en:'Student Life & Activities',desc_ar:'أندية، فعاليات، تدريب.',desc_en:'Clubs, events, training.',year:'2026',lang:'AR/EN',conn:2,url:'https://www.utas.edu.om/Student-Life'},
  {id:'gfp',label_ar:'GFP',label_en:'GFP',type:'dec',title_ar:'برنامج التأسيسي العام 2025/2026',title_en:'General Foundation Programme 2025/2026',desc_ar:'متطلبات برنامج التأسيسي، التقييم، التخرج.',desc_en:'GFP requirements, assessment, grading.',year:'2026',lang:'AR/EN',conn:3,url:'https://www.utas.edu.om'},
  {id:'svc',label_ar:'خدمات الطلاب',label_en:'Student Svc',type:'dec',title_ar:'دليل خدمات الطلاب',title_en:'Student Services Directory',desc_ar:'الإرشاد، الصحة، السكن، التقنية.',desc_en:'Counselling, health, housing, IT.',year:'2026',lang:'AR/EN',conn:3,url:'https://www.utas.edu.om/Student-Life'}
];
const LINKS = [
  {s:'center',t:'r612'},{s:'center',t:'pgr'},{s:'center',t:'bylaws'},{s:'center',t:'rd76'},{s:'center',t:'adm'},{s:'center',t:'pg'},{s:'center',t:'sl'},{s:'center',t:'fees'},{s:'center',t:'cal'},{s:'center',t:'cis'},
  {s:'r612',t:'rEN'},{s:'r612',t:'adm'},{s:'r612',t:'cal'},{s:'r612',t:'pgr'},
  {s:'pgr',t:'fees'},{s:'pgr',t:'pg'},{s:'pgr',t:'dti'},
  {s:'pg',t:'fees'},{s:'pg',t:'dti'},
  {s:'dti',t:'cis'},{s:'dti',t:'gfp'},{s:'dti',t:'svc'},
  {s:'bylaws',t:'rd76'},{s:'center',t:'gfp'},{s:'center',t:'svc'}
];
const TC = {center:0x6366F1,reg:0x38BDF8,eng:0x10B981,post:0x818CF8,dec:0xF59E0B,law:0xF87171};
const TC_HEX = {center:'#6366F1',reg:'#38BDF8',eng:'#10B981',post:'#818CF8',dec:'#F59E0B',law:'#F87171'};

/* ═══════════════════════════════════════════════════════════
   KB STORE
   ═══════════════════════════════════════════════════════════ */
