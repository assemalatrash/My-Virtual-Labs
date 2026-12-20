# Interactive Self-Learning Labs Platform (v2)

منصة المختبرات التفاعلية الذاتية (100% Static Frontend جاهزة لـ GitHub Pages والهاتف والعمل أوفلاين بدون Backend)، مع تبديل الوضع **الأبيض / الأسود** و**المؤثرات الصوتية والحركية**.

## محتويات الحزمة
1. **مختبر Git ↔ GitHub المطوّر (`git-github-lab.html`)**:
   - مخطط تدفق حي من 4 محطات (`PC` ↔ `Staging` ↔ `Local Repo` ↔ `GitHub`) بحزم متحركة.
   - دليل شرح جانبي تفاعلي (7 دروس ثنائية اللغة مع زر **طبّق الآن**).
   - 8 مهام تطبيقية موجهة + وضع حر (Sandbox).
   - محرر ملفات افتراضي (IDE) + طرفية Git حية برقائق لمس للهاتف + لوحة سحابة GitHub ومخطط Commits.
   - تحدي تصنيف 16 أمراً على المناطق الأربع + 6 تذاكر تشخيص أعطال واقعية + مختبر `.gitignore` حي + مصفوفة مرجعية بصفحة واحدة.
2. **ملفات JSON القياسية (`schemaVersion: 1.0`) جاهزة للدمج مع المنصة (`data/labs/`)**:
   - `data/labs/git-github-sync-lab.json` (مختبر Git ↔ GitHub v2)
   - `data/labs/nodejs-backend-lab.json` (تحويل كامل 100% لمختبر Node.js الخلفي)
   - `data/labs/special-relativity-lab.json` (تحويل كامل 100% لمختبر النسبية الخاصة)
   - `data/labs/osi-model-7-layer-lab.json` (تحويل كامل 100% لمختبر نموذج OSI ذي الطبقات السبع)
   - `data/labs/lills-method-cubic-lab.json` (تحويل كامل 100% لمختبر طريقة ليل 1867)
   - `data/labs-index.json` (فهرس المنصة الموحد) + `data/platform-bundle.js` (للعمل أوفلاين دون CORS).
3. **بوابة المنصة والمشغّل الموحد**:
   - `index.html`: واجهة المنصة الجامعة مع تصفية حسب القسم.
   - `lab-viewer.html`: مشغّل عام يقرأ أي ملف JSON قياسي ويعرضه تفاعلياً مع قائمة التحقق من التغطية (`coverageChecklist`).
