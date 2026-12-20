window.__PLATFORM_BUNDLE__ = {
  "index": {
    "platformVersion": "2.0",
    "title": "Interactive Self-Learning Labs Platform",
    "subtitle": "منصة المختبرات التفاعلية الذاتية — أبيض/أسود • صوت وحركة • جاهزة للهاتف وGitHub Pages",
    "labs": [
      {
        "id": "git-github-sync-lab",
        "sectionId": "git-github",
        "sectionTitle": "Git & GitHub",
        "title": "Git ↔ GitHub Sync Pro Workbench (v2)",
        "subtitle": "مختبر عملي متطور بمستوى بيئة تطوير حقيقية (IDE + طرفية + مخطط تدفق 4 محطات + تصنيف الأوامر + تذاكر أعطال واقعية)",
        "mode": "PRACTICAL_FROM_SCRATCH",
        "language": "bilingual",
        "estimatedMinutes": 35,
        "tags": [
          "git",
          "github",
          "cli",
          "ide-workbench",
          "sync",
          "mobile-first"
        ],
        "coverImage": "assets/img/git-github-sync.webp",
        "jsonPath": "data/labs/git-github-sync-lab.json",
        "dedicatedWorkbenchUrl": "git-github-lab.html",
        "stepsCount": 7
      },
      {
        "id": "nodejs-backend-lab",
        "sectionId": "web-dev",
        "sectionTitle": "Web Dev & Backend",
        "title": "Interactive Node.js Backend Lab (Express • EJS • MongoDB • Postman)",
        "subtitle": "مختبر محاكاة Node.js التفاعلي الشامل: Express وEJS وMongoDB Atlas وعمليات CRUD والنشر عبر Render",
        "mode": "SOURCE_STRICT",
        "language": "bilingual",
        "estimatedMinutes": 45,
        "tags": [
          "nodejs",
          "express",
          "ejs",
          "mongodb",
          "mongoose",
          "postman",
          "crud",
          "render"
        ],
        "coverImage": "assets/img/nodejs-backend-lab.webp",
        "jsonPath": "data/labs/nodejs-backend-lab.json",
        "dedicatedWorkbenchUrl": null,
        "stepsCount": 8
      },
      {
        "id": "special-relativity-lab",
        "sectionId": "physics",
        "sectionTitle": "Physics",
        "title": "RelativityLab — Special Relativity Interactive Workbench",
        "subtitle": "مختبر النسبية الخاصة التفاعلي: ساعة الضوء وتمدد الزمن، انكماش الطول وتحلل الميونات، مخطط مينكوفسكي، جمع السرعات النسبي، ومثلث الطاقة والزخم",
        "mode": "SOURCE_STRICT",
        "language": "bilingual",
        "estimatedMinutes": 45,
        "tags": [
          "physics",
          "special-relativity",
          "lorentz",
          "minkowski",
          "muon-decay",
          "ap-physics"
        ],
        "coverImage": "assets/img/special-relativity-lab.webp",
        "jsonPath": "data/labs/special-relativity-lab.json",
        "dedicatedWorkbenchUrl": null,
        "stepsCount": 5
      },
      {
        "id": "osi-model-7-layer-lab",
        "sectionId": "cybersecurity",
        "sectionTitle": "Networking & Cybersecurity",
        "title": "OSI Model 7-Layer Virtual Lab & NOC Simulator",
        "subtitle": "مختبر نموذج OSI ذي الطبقات السبع: معمارية الطبقات، محاكاة التغليف عبر 15 خطوة، تصنيف 28 بروتوكولاً وجهازاً، و10 تذاكر أعطال شبكية",
        "mode": "SOURCE_STRICT",
        "language": "bilingual",
        "estimatedMinutes": 50,
        "tags": [
          "networking",
          "osi-model",
          "cybersecurity",
          "tcp-ip",
          "encapsulation",
          "troubleshooting"
        ],
        "coverImage": "assets/img/osi-model-7-layer-lab.webp",
        "jsonPath": "data/labs/osi-model-7-layer-lab.json",
        "dedicatedWorkbenchUrl": null,
        "stepsCount": 5
      },
      {
        "id": "lills-method-cubic-lab",
        "sectionId": "mathematics",
        "sectionTitle": "Mathematics",
        "title": "Lill's Method (1867) — Interactive Cubic Equation Lab",
        "subtitle": "مختبر طريقة ليل الهندسية (1867) لحل المعادلات التكعيبية بيانياً عبر مسار السلحفاة والأشعة المتعامدة x = −tan(θ)",
        "mode": "SOURCE_STRICT",
        "language": "bilingual",
        "estimatedMinutes": 25,
        "tags": [
          "math",
          "cubic-equations",
          "lills-method",
          "geometry",
          "horner",
          "roots"
        ],
        "coverImage": "assets/img/lills-method-cubic-lab.webp",
        "jsonPath": "data/labs/lills-method-cubic-lab.json",
        "dedicatedWorkbenchUrl": null,
        "stepsCount": 5
      }
    ]
  },
  "labs": {
    "git-github-sync-lab": {
      "schemaVersion": "1.0",
      "meta": {
        "id": "git-github-sync-lab",
        "sectionId": "git-github",
        "sectionTitle": "Git & GitHub",
        "title": "Git ↔ GitHub Sync Pro Workbench (v2)",
        "subtitle": "مختبر عملي متطور بمستوى بيئة تطوير حقيقية (IDE + طرفية + مخطط تدفق 4 محطات + تصنيف الأوامر + تذاكر أعطال واقعية)",
        "mode": "PRACTICAL_FROM_SCRATCH",
        "language": "bilingual",
        "secondaryLanguage": "ar",
        "estimatedMinutes": 35,
        "tags": [
          "git",
          "github",
          "cli",
          "ide-workbench",
          "sync",
          "mobile-first"
        ],
        "coverImage": "assets/img/git-github-sync.webp",
        "dedicatedWorkbenchUrl": "git-github-lab.html"
      },
      "coverageChecklist": [
        {
          "sourceTopic": "4-Zone Architecture & Packet Flow (PC, Staging, Local Repo, GitHub)",
          "coveredInStep": "step-1"
        },
        {
          "sourceTopic": "First-Time Identity & Initialization (config, init, status)",
          "coveredInStep": "step-2"
        },
        {
          "sourceTopic": "Daily Local Checkpoint Cycle (add, commit, log, diff)",
          "coveredInStep": "step-3"
        },
        {
          "sourceTopic": "Connecting PC to GitHub & First Push (branch -M main, remote add, push -u)",
          "coveredInStep": "step-4"
        },
        {
          "sourceTopic": "Reverse Sync & Privacy Shield (clone, pull, fetch, .gitignore)",
          "coveredInStep": "step-5"
        },
        {
          "sourceTopic": "Interactive 4-Zone Command & Concept Mapper (16 Items)",
          "coveredInStep": "step-6"
        },
        {
          "sourceTopic": "Real-World Git Troubleshooting Tickets (6 NOC Scenarios) & Rapid Cheat Sheet",
          "coveredInStep": "step-7"
        }
      ],
      "steps": [
        {
          "id": "step-1",
          "title": "1. The 4-Zone Sync Architecture (PC ↔ GitHub)",
          "translation": "١. معمارية المناطق الأربع بين جهازك وGitHub",
          "objective": "Visualize the 4 stations every file passes through so commands become intuitive.",
          "objectiveTranslation": "تصوّر المحطات الأربع التي تمر بها ملفاتك لتفهم معنى كل أمر فوراً دون حفظ أعمى.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Why Git Uses a 3-Step Pipeline to Sync with GitHub",
              "translation": "لماذا يستخدم Git ثلاث خطوات واضحة للمزامنة مع GitHub؟",
              "bodyHtml": "<p><strong>Git</strong> tracks versions locally on your PC, while <strong>GitHub</strong> hosts your remote cloud copy (<code>origin</code>). Moving changes upward follows 3 deliberate stages: select files (<code>git add</code>), lock a labeled snapshot (<code>git commit</code>), and transmit commits to GitHub (<code>git push</code>). Bringing online changes down uses <code>git clone</code> (first time) or <code>git pull</code> (daily updates).</p>",
              "translationHtml": "<p><strong>Git</strong> يدير النسخ محلياً داخل جهازك، بينما <strong>GitHub</strong> هو المستودع السحابي (<code>origin</code>). رفع تعديلاتك يمر بـ 3 خطوات دقيقة: اختيار الملفات (<code>git add</code>)، حفظ لقطة برسالة واضحة (<code>git commit</code>)، ثم الرفع للسحابة (<code>git push</code>). أما سحب التعديلات من السحابة لجهازك فيتم عبر <code>git clone</code> أول مرة أو <code>git pull</code> يومياً.</p>",
              "keyPoints": [
                "Working Directory (💻): Your live project folder where you edit files.",
                "Staging Area (📦): Preparation box holding only files selected for the next commit.",
                "Local Repository .git (🗂️): Offline snapshot database storing full commit history.",
                "GitHub Cloud origin (☁️): Remote repository for backup, collaboration, and GitHub Pages."
              ]
            },
            {
              "type": "interactive_svg",
              "title": "Interactive 4-Zone Data Flow Map",
              "translation": "اضغط على أي محطة في المخطط لاستكشاف وظيفتها",
              "svgHtml": "<svg viewBox=\"0 0 760 250\" class=\"arch-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs><marker id=\"g-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"currentColor\"/></marker></defs>\n  <g class=\"svg-zone\" data-hotspot=\"0\"><rect x=\"15\" y=\"38\" width=\"155\" height=\"120\" rx=\"14\" class=\"zone-box\"/><text x=\"92\" y=\"76\" text-anchor=\"middle\" class=\"zone-icon\">💻</text><text x=\"92\" y=\"106\" text-anchor=\"middle\" class=\"zone-title\">Working Dir</text><text x=\"92\" y=\"128\" text-anchor=\"middle\" class=\"zone-sub\">ملفات الكمبيوتر</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"1\"><rect x=\"208\" y=\"38\" width=\"155\" height=\"120\" rx=\"14\" class=\"zone-box\"/><text x=\"285\" y=\"76\" text-anchor=\"middle\" class=\"zone-icon\">📦</text><text x=\"285\" y=\"106\" text-anchor=\"middle\" class=\"zone-title\">Staging Area</text><text x=\"285\" y=\"128\" text-anchor=\"middle\" class=\"zone-sub\">صندوق التجهيز</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"2\"><rect x=\"401\" y=\"38\" width=\"155\" height=\"120\" rx=\"14\" class=\"zone-box\"/><text x=\"478\" y=\"76\" text-anchor=\"middle\" class=\"zone-icon\">🗂️</text><text x=\"478\" y=\"106\" text-anchor=\"middle\" class=\"zone-title\">Local Repo</text><text x=\"478\" y=\"128\" text-anchor=\"middle\" class=\"zone-sub\">سجل النسخ (.git)</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"3\"><rect x=\"594\" y=\"38\" width=\"155\" height=\"120\" rx=\"14\" class=\"zone-box\"/><text x=\"671\" y=\"76\" text-anchor=\"middle\" class=\"zone-icon\">☁️</text><text x=\"671\" y=\"106\" text-anchor=\"middle\" class=\"zone-title\">GitHub Cloud</text><text x=\"671\" y=\"128\" text-anchor=\"middle\" class=\"zone-sub\">origin / main</text></g>\n  <line x1=\"170\" y1=\"88\" x2=\"205\" y2=\"88\" class=\"flow-arrow\" marker-end=\"url(#g-arr)\"/><text x=\"188\" y=\"76\" text-anchor=\"middle\" class=\"arrow-lbl\">add</text>\n  <line x1=\"363\" y1=\"88\" x2=\"398\" y2=\"88\" class=\"flow-arrow\" marker-end=\"url(#g-arr)\"/><text x=\"380\" y=\"76\" text-anchor=\"middle\" class=\"arrow-lbl\">commit</text>\n  <line x1=\"556\" y1=\"88\" x2=\"591\" y2=\"88\" class=\"flow-arrow\" marker-end=\"url(#g-arr)\"/><text x=\"573\" y=\"76\" text-anchor=\"middle\" class=\"arrow-lbl\">push</text>\n  <path d=\"M 671 164 L 671 215 L 92 215 L 92 164\" fill=\"none\" class=\"flow-arrow\" marker-end=\"url(#g-arr)\"/>\n  <rect x=\"305\" y=\"199\" width=\"150\" height=\"28\" rx=\"14\" class=\"pull-pill\"/><text x=\"380\" y=\"218\" text-anchor=\"middle\" class=\"arrow-lbl-inv\">git pull / clone</text>\n</svg>",
              "hotspots": [
                {
                  "label": "💻 Working Directory",
                  "detail": "Your normal project folder on PC. Edit HTML/CSS/JS here. Check state anytime with: git status"
                },
                {
                  "label": "📦 Staging Area",
                  "detail": "Preparation area populated via 'git add'. Lets you pick specific files while keeping unfinished edits out."
                },
                {
                  "label": "🗂️ Local Repo (.git)",
                  "detail": "Permanent local snapshots created via 'git commit -m \"...\"'. Works 100% offline."
                },
                {
                  "label": "☁️ GitHub Remote (origin)",
                  "detail": "Cloud repository on GitHub.com. Send commits up with 'git push', bring remote edits down with 'git pull'."
                }
              ]
            }
          ]
        },
        {
          "id": "step-2",
          "title": "2. Identity Setup & Initializing a Local Folder",
          "translation": "٢. إعداد الهوية وتهيئة مجلد المشروع",
          "objective": "Set your Git signature once, activate tracking with git init, and inspect status.",
          "objectiveTranslation": "تثبيت توقيعك مرة واحدة، وتفعيل التتبع عبر git init، وفحص الحالة بـ git status.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "One-Time Signature & Starting Local Tracking",
              "translation": "توقيعك الشخصي وبوصلة git status",
              "bodyHtml": "<p>Run <code>git config --global</code> once per PC so every commit carries your name and email. Inside any folder, <code>git init</code> creates the hidden <code>.git</code> engine. Whenever unsure, <code>git status</code> safely tells you exactly where every file stands.</p>",
              "translationHtml": "<p>أمر <code>git config --global</code> يُنفّذ مرة واحدة لتسجيل اسمك وبريدك. وداخل أي مجلد، <code>git init</code> يفعّل محرك التتبع المخفي <code>.git</code>. وأمر <code>git status</code> هو بوصلتك الآمنة في أي لحظة.</p>",
              "keyPoints": [
                "git config --global user.name \"Name\" — يضبط اسم المؤلف.",
                "git init — يحوّل المجلد المحلي لمستودع Git.",
                "git status — يعرض الملفات الجديدة والمعدّلة والمجهّزة دون أي تغيير."
              ]
            },
            {
              "type": "guided_terminal",
              "title": "Task 2.1 — Initialize Repository",
              "translation": "مهمة ٢.١ — فعّل Git داخل مجلد المشروع",
              "task": "Initialize a new Git repository in ~/my-website.",
              "taskTranslation": "حوّل المجلد ~/my-website إلى مستودع Git.",
              "expectedCommand": "git init",
              "acceptedAliases": [
                "git init ."
              ],
              "chips": [
                "git",
                "init"
              ],
              "simEffect": "init",
              "simulatedOutput": "Initialized empty Git repository in ~/my-website/.git/",
              "explanation": "Hidden .git folder created! Now Git tracks changes in this project."
            },
            {
              "type": "guided_terminal",
              "title": "Task 2.2 — Inspect Project Compass",
              "translation": "مهمة ٢.٢ — افحص حالة ملفات المشروع",
              "task": "Check which files are untracked or modified.",
              "taskTranslation": "اعرف الملفات غير المتتبّعة أو المعدّلة الآن.",
              "expectedCommand": "git status",
              "acceptedAliases": [
                "git status -s"
              ],
              "chips": [
                "git",
                "status"
              ],
              "simEffect": "status",
              "simulatedOutput": "On branch main\nUntracked files:\n\tindex.html\n\tstyle.css",
              "explanation": "Untracked files live on your PC but haven't entered the Staging box yet."
            }
          ]
        },
        {
          "id": "step-3",
          "title": "3. Daily Local Checkpoint: Stage, Commit & Log",
          "translation": "٣. الحفظ المحلي اليومي: التجهيز والحفظ والسجل",
          "objective": "Stage edits, seal meaningful commits, inspect diffs, and read commit history.",
          "objectiveTranslation": "تجهيز الملفات، حفظ لقطة برسالة واضحة، وفحص الفروقات وسجل النسخ.",
          "blocks": [
            {
              "type": "guided_terminal",
              "title": "Task 3.1 — Stage All Modified Files",
              "translation": "مهمة ٣.١ — أدخل الملفات إلى صندوق التجهيز",
              "task": "Stage all files in the project folder.",
              "taskTranslation": "جهّز جميع ملفات المجلد دفعة واحدة.",
              "expectedCommand": "git add .",
              "acceptedAliases": [
                "git add -A",
                "git add --all"
              ],
              "chips": [
                "git",
                "add",
                "."
              ],
              "simEffect": "stage",
              "simulatedOutput": "📦 Staged: index.html, style.css (Working Dir → Staging Area)",
              "explanation": "Use 'git add filename' for a single file, or 'git add .' for everything."
            },
            {
              "type": "guided_terminal",
              "title": "Task 3.2 — Seal a Commit Snapshot",
              "translation": "مهمة ٣.٢ — احفظ لقطة رسمية (Commit)",
              "task": "Commit staged files with message \"Initial website\".",
              "taskTranslation": "احفظ النسخة برسالة \"Initial website\".",
              "expectedCommand": "git commit -m \"Initial website\"",
              "acceptedAliases": [
                "regex:^git\\s+commit\\s+-m\\s+[\"'].+[\"']$"
              ],
              "chips": [
                "git",
                "commit",
                "-m",
                "\"Initial website\""
              ],
              "simEffect": "commit",
              "simulatedOutput": "[main a1b2c3d] Initial website\n 2 files changed, 48 insertions(+)",
              "explanation": "Your snapshot is permanently saved offline inside .git!"
            },
            {
              "type": "guided_terminal",
              "title": "Task 3.3 — Read Compact Commit History",
              "translation": "مهمة ٣.٣ — استعرض سجل النسخ المختصر",
              "task": "Display your commits in one-line format.",
              "taskTranslation": "اعرض سجل الـ commits بسطر واحد لكل نسخة.",
              "expectedCommand": "git log --oneline",
              "acceptedAliases": [
                "git log"
              ],
              "chips": [
                "git",
                "log",
                "--oneline"
              ],
              "simEffect": "log",
              "simulatedOutput": "a1b2c3d (HEAD -> main) Initial website",
              "explanation": "HEAD -> main shows your active branch and latest commit hash."
            }
          ]
        },
        {
          "id": "step-4",
          "title": "4. Link Local PC to GitHub & Push",
          "translation": "٤. ربط جهازك بـ GitHub والرفع للسحابة",
          "objective": "Set branch to main, attach GitHub URL as origin, and push commits live.",
          "objectiveTranslation": "توحيد الفرع إلى main، ربط رابط GitHub باسم origin، ورفع المشروع.",
          "blocks": [
            {
              "type": "guided_terminal",
              "title": "Task 4.1 — Rename Primary Branch to main",
              "translation": "مهمة ٤.١ — ضبط الفرع الرئيسي إلى main",
              "task": "Ensure the active branch is named main.",
              "taskTranslation": "اجعل اسم الفرع الرئيسي main.",
              "expectedCommand": "git branch -M main",
              "acceptedAliases": [
                "git branch -m main"
              ],
              "chips": [
                "git",
                "branch",
                "-M",
                "main"
              ],
              "simEffect": "branch",
              "simulatedOutput": "✓ Branch set to 'main'",
              "explanation": "Matches GitHub's default branch name cleanly."
            },
            {
              "type": "guided_terminal",
              "title": "Task 4.2 — Attach GitHub Remote as origin",
              "translation": "مهمة ٤.٢ — ربط رابط مستودع GitHub",
              "task": "Link origin to https://github.com/alex/my-website.git",
              "taskTranslation": "اربط origin برابط المستودع السحابي.",
              "expectedCommand": "git remote add origin https://github.com/alex/my-website.git",
              "acceptedAliases": [
                "regex:^git\\s+remote\\s+add\\s+origin\\s+https://github\\.com/.+$"
              ],
              "chips": [
                "git",
                "remote",
                "add",
                "origin",
                "https://github.com/alex/my-website.git"
              ],
              "simEffect": "remote",
              "simulatedOutput": "✓ Remote 'origin' linked → https://github.com/alex/my-website.git",
              "explanation": "Run once per project; verify anytime with 'git remote -v'."
            },
            {
              "type": "guided_terminal",
              "title": "Task 4.3 — First Push with Upstream Tracking (-u)",
              "translation": "مهمة ٤.٣ — أول رفع إلى GitHub",
              "task": "Push main to origin and remember the link using -u.",
              "taskTranslation": "ارفع main إلى origin مع -u ليكفيك لاحقاً كتابة git push فقط.",
              "expectedCommand": "git push -u origin main",
              "acceptedAliases": [
                "git push origin main",
                "git push --set-upstream origin main"
              ],
              "chips": [
                "git",
                "push",
                "-u",
                "origin",
                "main"
              ],
              "simEffect": "push",
              "simulatedOutput": "To https://github.com/alex/my-website.git\n * [new branch] main -> main\n🚀 Live on GitHub!",
              "explanation": "Future uploads only need: git add . → git commit -m \"msg\" → git push."
            }
          ]
        },
        {
          "id": "step-5",
          "title": "5. Pulling, Cloning & .gitignore Shield",
          "translation": "٥. السحب من GitHub والاستنساخ وحماية .gitignore",
          "objective": "Clone remote repos, pull cloud edits down, and block sensitive/heavy files.",
          "objectiveTranslation": "استنساخ المشاريع، سحب التعديلات السحابية، ومنع رفع الملفات السرية أو الضخمة.",
          "blocks": [
            {
              "type": "guided_terminal",
              "title": "Task 5.1 — Pull Online GitHub Edits",
              "translation": "مهمة ٥.١ — اسحب التعديلات التي تمت من موقع GitHub",
              "task": "Download and merge online edits from origin/main to your PC.",
              "taskTranslation": "اسحب وادمج أحدث تعديلات GitHub لمجلدك المحلي.",
              "expectedCommand": "git pull origin main",
              "acceptedAliases": [
                "git pull"
              ],
              "chips": [
                "git",
                "pull",
                "origin",
                "main"
              ],
              "simEffect": "pull",
              "simulatedOutput": "Updating a1b2c3d..f9e8d7c\nFast-forward\n README.md | 6 ++++++\n☁️ → 💻 Synced!",
              "explanation": "git pull = git fetch + git merge. Always pull before editing on another device!"
            },
            {
              "type": "code_sandbox",
              "title": "Live .gitignore Privacy Filter Sandbox",
              "translation": "مختبر .gitignore التفاعلي المباشر",
              "language": "gitignore",
              "starterCode": "# Never push secrets or giant folders\n.env\n*.log\n# Add node_modules/ below to protect your repo!",
              "experimentPrompt": "جرّب إضافة node_modules/ أو حذف .env وشاهد فوراً الملفات التي ستُرفع والمحجوبة.",
              "solutionCode": ".env\n*.log\nnode_modules/\n.DS_Store",
              "livePreview": true
            }
          ]
        },
        {
          "id": "step-6",
          "title": "6. Interactive Command & Zone Mapper Challenge",
          "translation": "٦. تحدي تصنيف أوامر ومفاهيم Git على المناطق الأربع",
          "objective": "Classify 12 core Git commands and concepts into their exact operating zone with instant feedback.",
          "objectiveTranslation": "صنّف أوامر ومفاهيم Git الأساسية إلى محطتها الصحيحة مع تغذية راجعة فورية.",
          "blocks": [
            {
              "type": "mapper_lab",
              "title": "Git 4-Zone Command Mapper",
              "translation": "اختر الأمر ثم اضغط على المحطة المناسبة له",
              "categories": [
                {
                  "id": "work",
                  "label": "💻 Working Dir (جهازك)",
                  "color": "#3FB950"
                },
                {
                  "id": "stage",
                  "label": "📦 Staging Area (التجهيز)",
                  "color": "#D29922"
                },
                {
                  "id": "local",
                  "label": "🗂️ Local Repo (.git)",
                  "color": "#BC8CFF"
                },
                {
                  "id": "cloud",
                  "label": "☁️ GitHub Cloud (origin)",
                  "color": "#58A6FF"
                }
              ],
              "items": [
                {
                  "name": "git status",
                  "target": "work",
                  "why": "Inspects untracked and modified files in your Working Directory."
                },
                {
                  "name": "git diff",
                  "target": "work",
                  "why": "Shows unstaged line-by-line edits inside your Working Directory."
                },
                {
                  "name": ".gitignore",
                  "target": "work",
                  "why": "Prevents ignored local files in your Working Dir from ever being tracked."
                },
                {
                  "name": "git add .",
                  "target": "stage",
                  "why": "Moves modified/new files into the Staging Area."
                },
                {
                  "name": "git restore --staged <file>",
                  "target": "stage",
                  "why": "Safely removes a file from the Staging Area without deleting it from PC."
                },
                {
                  "name": "git commit -m \"msg\"",
                  "target": "local",
                  "why": "Seals staged files into a permanent snapshot inside your Local Repo (.git)."
                },
                {
                  "name": "git log --oneline",
                  "target": "local",
                  "why": "Reads the commit history stored inside your Local Repo."
                },
                {
                  "name": "git commit --amend",
                  "target": "local",
                  "why": "Edits the latest local commit message before pushing."
                },
                {
                  "name": "git push -u origin main",
                  "target": "cloud",
                  "why": "Uploads local commits to GitHub Cloud and sets upstream tracking."
                },
                {
                  "name": "git pull origin main",
                  "target": "cloud",
                  "why": "Downloads and merges remote commits from GitHub Cloud down to PC."
                },
                {
                  "name": "git clone <URL>",
                  "target": "cloud",
                  "why": "Copies an entire repository from GitHub Cloud to a new PC."
                },
                {
                  "name": "git remote add origin <URL>",
                  "target": "cloud",
                  "why": "Links your local repo to your GitHub Cloud URL under alias 'origin'."
                }
              ]
            }
          ]
        },
        {
          "id": "step-7",
          "title": "7. Real-World Git Error Tickets & Rapid Cheat Sheet",
          "translation": "٧. تشخيص أعطال Git الواقعية والبطاقة المرجعية",
          "objective": "Diagnose real Git CLI errors like a pro and keep the pocket cheat sheet handy.",
          "objectiveTranslation": "تشخيص أشهر رسائل خطأ Git عملياً مع بطاقة مرجعية سريعة.",
          "blocks": [
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #1: ! [rejected] main -> main (fetch first)",
              "translation": "تذكرة ١: رفض GitHub عملية git push!",
              "problem": "You committed locally and ran 'git push', but GitHub rejected it because README.md was edited online.",
              "problemTranslation": "حفظت تعديلك محلياً ورفعته، فرفض GitHub الرفع لأن هناك تعديلاً أحدث على الموقع غير موجود في جهازك.",
              "diagnosisSteps": [
                "Never blindly run 'git push --force' (it erases online commits!).",
                "Run 'git pull origin main' to fetch and merge remote edits.",
                "Resolve any same-line conflict if prompted, then run 'git push'."
              ],
              "bestDecision": "git pull origin main && git push",
              "why": "Pulling first merges remote work cleanly before uploading your new commit."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #2: Accidentally Staged .env Passwords",
              "translation": "تذكرة ٢: أضفت ملف .env السري بالخطأ إلى Staging",
              "problem": "You ran 'git add .' and noticed '.env' is green inside 'git status' before committing.",
              "problemTranslation": "نفّذت git add . وانتبهت أن ملف كلمات السر .env دخل صندوق التجهيز قبل الحفظ.",
              "diagnosisSteps": [
                "Remove it from Staging WITHOUT deleting it from disk: git restore --staged .env",
                "Add '.env' inside your .gitignore file so it is permanently shielded.",
                "Stage .gitignore and commit safely."
              ],
              "bestDecision": "git restore --staged .env",
              "why": "Keeps your secret keys intact on your computer while blocking them from GitHub."
            },
            {
              "type": "external_lab",
              "provider": "Upgraded Pro Workbench",
              "title": "Launch Full Git ↔ GitHub Pro IDE Workbench",
              "url": "git-github-lab.html",
              "embedUrl": "git-github-lab.html",
              "prompt": "افتح بيئة التطوير الافتراضية الكاملة (محرر ملفات + طرفية Git حية + سحابة GitHub + 8 مهام + 6 تذاكر أعطال)!"
            },
            {
              "type": "cheat_sheet",
              "title": "Git ↔ GitHub Rapid Pocket Matrix",
              "translation": "البطاقة المرجعية السريعة لأوامر Git",
              "commands": [
                {
                  "cmd": "git status",
                  "desc": "Check file states (daily compass) — فحص الحالة"
                },
                {
                  "cmd": "git add .",
                  "desc": "Stage all modified/new files — تجهيز الكل"
                },
                {
                  "cmd": "git commit -m \"msg\"",
                  "desc": "Save local checkpoint — حفظ نسخة محلية"
                },
                {
                  "cmd": "git push",
                  "desc": "Upload commits to GitHub — رفع لـ GitHub"
                },
                {
                  "cmd": "git pull",
                  "desc": "Sync online edits down — سحب من GitHub"
                },
                {
                  "cmd": "git clone <URL>",
                  "desc": "Download repo to PC — استنساخ مستودع"
                },
                {
                  "cmd": "git restore --staged <file>",
                  "desc": "Unstage safely — إخراج من التجهيز"
                },
                {
                  "cmd": "git log --oneline",
                  "desc": "Compact commit history — عرض السجل"
                }
              ],
              "mistakesToAvoid": [
                "Pushing without staging and committing first.",
                "Forgetting git pull before working after an online GitHub edit.",
                "Committing .env secrets or node_modules/ without .gitignore."
              ],
              "nextSteps": [
                "Open the Full Pro Workbench (git-github-lab.html) and complete all 8 Guided Missions.",
                "Practice deploying a static HTML lab to GitHub Pages."
              ]
            }
          ]
        }
      ],
      "cheatSheet": {
        "summary": "Golden loop: git add . → git commit -m \"msg\" → git push. Always git pull when syncing edits from GitHub.com.",
        "items": [
          {
            "label": "Init",
            "value": "git init",
            "note": "Activate local .git tracking"
          },
          {
            "label": "Status",
            "value": "git status",
            "note": "Safe read-only check"
          },
          {
            "label": "Stage",
            "value": "git add .",
            "note": "PC → Staging"
          },
          {
            "label": "Commit",
            "value": "git commit -m \"msg\"",
            "note": "Staging → Local Repo"
          },
          {
            "label": "Push",
            "value": "git push -u origin main",
            "note": "Local Repo → GitHub"
          },
          {
            "label": "Pull",
            "value": "git pull origin main",
            "note": "GitHub → PC"
          },
          {
            "label": "Clone",
            "value": "git clone <URL>",
            "note": "Copy repo first time"
          },
          {
            "label": "Unstage",
            "value": "git restore --staged <file>",
            "note": "Keep file safe on PC"
          }
        ]
      }
    },
    "nodejs-backend-lab": {
      "schemaVersion": "1.0",
      "meta": {
        "id": "nodejs-backend-lab",
        "sectionId": "web-dev",
        "sectionTitle": "Web Dev & Backend",
        "title": "Interactive Node.js Backend Lab (Express • EJS • MongoDB • Postman)",
        "subtitle": "مختبر محاكاة Node.js التفاعلي الشامل: Express وEJS وMongoDB Atlas وعمليات CRUD والنشر عبر Render",
        "mode": "SOURCE_STRICT",
        "language": "bilingual",
        "secondaryLanguage": "ar",
        "estimatedMinutes": 45,
        "tags": [
          "nodejs",
          "express",
          "ejs",
          "mongodb",
          "mongoose",
          "postman",
          "crud",
          "render"
        ],
        "coverImage": "assets/img/nodejs-backend-lab.webp"
      },
      "coverageChecklist": [
        {
          "sourceTopic": "Lesson 1: 3-Tier Web Architecture & What is Node.js (node -v)",
          "coveredInStep": "step-1"
        },
        {
          "sourceTopic": "Lesson 2: Project Setup, npm init, package.json, Express app.listen(3000) & Nodemon",
          "coveredInStep": "step-2"
        },
        {
          "sourceTopic": "Lesson 3: Routes, Endpoints (Host+Port+Path), HTTP Methods (GET/POST/PUT/DELETE/PATCH) & Postman",
          "coveredInStep": "step-3"
        },
        {
          "sourceTopic": "Lesson 4: Passing Data — Path Params (req.params), Query Params (req.query), Body JSON (req.body) & express.json()",
          "coveredInStep": "step-4"
        },
        {
          "sourceTopic": "Lesson 5: Server-Side Rendering with EJS (views/numbers.ejs, res.render, <%= %> vs <% %>)",
          "coveredInStep": "step-5"
        },
        {
          "sourceTopic": "Lesson 6: MongoDB Atlas, Collections/Documents, Mongoose ODM (Schema, Model, models/Article.js) & MVC",
          "coveredInStep": "step-6"
        },
        {
          "sourceTopic": "Lesson 7: Full CRUD Endpoints (/articles POST/GET/GET:id/DELETE:id, /showArticles EJS) & async/await + try/catch",
          "coveredInStep": "step-7"
        },
        {
          "sourceTopic": "Lesson 8: Backend Deployment via GitHub (.gitignore node_modules/) & Render Web Service",
          "coveredInStep": "step-8"
        }
      ],
      "steps": [
        {
          "id": "step-1",
          "title": "1. How Websites Work & What is Node.js?",
          "translation": "١. كيف تعمل المواقع وما هي Node.js؟",
          "objective": "Understand the 3-tier Client ↔ Node.js Server ↔ MongoDB architecture and verify Node.js runtime.",
          "objectiveTranslation": "فهم الطبقات الثلاث لتطبيقات الويب الحديثة ودور بيئة Node.js في تشغيل JavaScript على السيرفر.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "The 3-Tier Architecture: Client, Node.js Server, Database",
              "translation": "المعمارية ثلاثية الطبقات لتطبيقات الويب",
              "bodyHtml": "<p>Every modern web application consists of 3 main tiers communicating over HTTP: <strong>Client (Frontend/Postman)</strong> sends HTTP requests, <strong>Server (Node.js + Express)</strong> executes JavaScript outside the browser to process logic and APIs, and <strong>Database (MongoDB)</strong> persists documents like articles and users permanently.</p>",
              "translationHtml": "<p>أي تطبيق ويب حديث يتكون من 3 طبقات رئيسية: <strong>العميل (Client)</strong> يرسل طلباً (Request) وينتظر الرد، <strong>السيرفر (Node.js)</strong> يشغّل JavaScript خارج المتصفح لمعالجة المنطق والطلبات، و<strong>قاعدة البيانات (MongoDB)</strong> تحفظ البيانات بشكل دائم مثل المقالات والمستخدمين.</p>",
              "keyPoints": [
                "Client: Browser, mobile app, or Postman — sends HTTP Requests & renders Responses.",
                "Node.js Backend: JavaScript runtime on the server (check version with node -v).",
                "MongoDB Atlas: NoSQL cloud database storing test.articles documents."
              ]
            },
            {
              "type": "interactive_svg",
              "title": "3-Tier Architecture Interactive Map",
              "translation": "مخطط الطبقات الثلاث التفاعلي",
              "svgHtml": "<svg viewBox=\"0 0 680 170\" class=\"arch-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs><marker id=\"n-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"currentColor\"/></marker></defs>\n  <g class=\"svg-zone\" data-hotspot=\"0\"><rect x=\"20\" y=\"30\" width=\"175\" height=\"105\" rx=\"14\" class=\"zone-box\"/><text x=\"107\" y=\"68\" text-anchor=\"middle\" class=\"zone-icon\">🌐</text><text x=\"107\" y=\"96\" text-anchor=\"middle\" class=\"zone-title\">Client</text><text x=\"107\" y=\"116\" text-anchor=\"middle\" class=\"zone-sub\">Browser / Postman</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"1\"><rect x=\"252\" y=\"30\" width=\"175\" height=\"105\" rx=\"14\" class=\"zone-box\"/><text x=\"340\" y=\"68\" text-anchor=\"middle\" class=\"zone-icon\">⚡</text><text x=\"340\" y=\"96\" text-anchor=\"middle\" class=\"zone-title\">Node.js + Express</text><text x=\"340\" y=\"116\" text-anchor=\"middle\" class=\"zone-sub\">localhost:3000 + EJS</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"2\"><rect x=\"485\" y=\"30\" width=\"175\" height=\"105\" rx=\"14\" class=\"zone-box\"/><text x=\"572\" y=\"68\" text-anchor=\"middle\" class=\"zone-icon\">🍃</text><text x=\"572\" y=\"96\" text-anchor=\"middle\" class=\"zone-title\">MongoDB Atlas</text><text x=\"572\" y=\"116\" text-anchor=\"middle\" class=\"zone-sub\">test.articles (Mongoose)</text></g>\n  <line x1=\"196\" y1=\"70\" x2=\"248\" y2=\"70\" class=\"flow-arrow\" marker-end=\"url(#n-arr)\"/><text x=\"222\" y=\"60\" text-anchor=\"middle\" class=\"arrow-lbl\">HTTP Req</text>\n  <line x1=\"248\" y1=\"98\" x2=\"196\" y2=\"98\" class=\"flow-arrow\" marker-end=\"url(#n-arr)\"/><text x=\"222\" y=\"116\" text-anchor=\"middle\" class=\"arrow-lbl\">JSON/HTML</text>\n  <line x1=\"428\" y1=\"70\" x2=\"480\" y2=\"70\" class=\"flow-arrow\" marker-end=\"url(#n-arr)\"/><text x=\"454\" y=\"60\" text-anchor=\"middle\" class=\"arrow-lbl\">Mongoose</text>\n  <line x1=\"480\" y1=\"98\" x2=\"428\" y2=\"98\" class=\"flow-arrow\" marker-end=\"url(#n-arr)\"/><text x=\"454\" y=\"116\" text-anchor=\"middle\" class=\"arrow-lbl\">Documents</text>\n</svg>",
              "hotspots": [
                {
                  "label": "🌐 Client (Browser / Postman)",
                  "detail": "Sends HTTP Requests (GET, POST, PUT, DELETE, PATCH) and receives JSON or rendered HTML."
                },
                {
                  "label": "⚡ Node.js + Express (:3000)",
                  "detail": "Processes routes, parses JSON via express.json(), renders EJS templates, and queries MongoDB via Mongoose."
                },
                {
                  "label": "🍃 MongoDB Atlas (test.articles)",
                  "detail": "Cloud NoSQL database storing Article documents with auto-generated ObjectId (_id), title, body, and numberOfLikes."
                }
              ]
            },
            {
              "type": "guided_terminal",
              "title": "Check Installed Node.js Version",
              "translation": "التحقق من وجود وإصدار Node.js في جهازك",
              "task": "Run the command to check the installed Node.js version.",
              "taskTranslation": "نفّذ أمر التحقق من إصدار Node.js.",
              "expectedCommand": "node -v",
              "acceptedAliases": [
                "node --version"
              ],
              "chips": [
                "node",
                "-v"
              ],
              "simEffect": "status",
              "simulatedOutput": "v20.11.0",
              "explanation": "Confirms Node.js v20.11.0 runtime is installed and ready on your workstation."
            }
          ]
        },
        {
          "id": "step-2",
          "title": "2. Project Setup, Express & Nodemon",
          "translation": "٢. تهيئة المشروع وExpress وNodemon",
          "objective": "Initialize package.json, install express/ejs/mongoose, and start the auto-reloading server on port 3000.",
          "objectiveTranslation": "إنشاء package.json وتثبيت المكتبات وتشغيل السيرفر عبر nodemon مع إعادة التشغيل التلقائي.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "npm init, Express Server & Nodemon Auto-Restart",
              "translation": "إدارة المكتبات بـ npm وتشغيل Express بـ Nodemon",
              "bodyHtml": "<p><code>npm init</code> creates <code>package.json</code> tracking metadata and <code>dependencies</code> (<code>express ^4.18.2</code>, <code>ejs ^3.1.9</code>, <code>mongoose ^7.5.0</code>). Express builds an HTTP server in a few lines using <code>app.listen(3000)</code>. Running <code>npx nodemon index.js</code> automatically restarts the server whenever files are saved, unlike plain <code>node index.js</code>.</p>",
              "translationHtml": "<p>أمر <code>npm init</code> ينشئ ملف <code>package.json</code> لتسجيل المكتبات المثبتة. مكتبة Express تتيح إنشاء سيرفر يستمع على المنفذ <code>localhost:3000</code> في أسطر قليلة. ونستخدم <code>npx nodemon index.js</code> أثناء التطوير لإعادة تشغيل السيرفر تلقائياً فور حفظ أي تعديل في الكود.</p>",
              "keyPoints": [
                "package.json: Records project name, main entry (index.js), and dependencies (ejs, express, mongoose).",
                "app.listen(3000, cb): Starts listening for incoming HTTP requests on port 3000.",
                "Ctrl+C (stop): Stops the running Node/Nodemon server process."
              ]
            },
            {
              "type": "guided_terminal",
              "title": "Install Backend Dependencies",
              "translation": "تثبيت مكتبات Express وEJS وMongoose",
              "task": "Install express, ejs, and mongoose via npm.",
              "taskTranslation": "ثبّت الحزم الثلاث دفعة واحدة عبر npm.",
              "expectedCommand": "npm install express ejs mongoose",
              "acceptedAliases": [
                "npm i express ejs mongoose"
              ],
              "chips": [
                "npm",
                "install",
                "express",
                "ejs",
                "mongoose"
              ],
              "simEffect": "stage",
              "simulatedOutput": "added packages (express ejs mongoose) in 0.8s — ready!",
              "explanation": "Adds express, ejs, and mongoose to package.json dependencies and node_modules/."
            },
            {
              "type": "guided_terminal",
              "title": "Mission 1 — Start Server with Nodemon",
              "translation": "المهمة ١ — تشغيل السيرفر عبر Nodemon",
              "task": "Start index.js with nodemon so code saves auto-restart the server.",
              "taskTranslation": "شغّل السيرفر باستخدام npx nodemon index.js.",
              "expectedCommand": "npx nodemon index.js",
              "acceptedAliases": [
                "nodemon index.js",
                "node index.js"
              ],
              "chips": [
                "npx",
                "nodemon",
                "index.js"
              ],
              "simEffect": "push",
              "simulatedOutput": "[nodemon] 3.0.1\n[nodemon] watching path(s): *.*\n[nodemon] starting `node index.js`\nI am listening in port 3000\nConnected successfully to MongoDB",
              "explanation": "Your Express server is now live at http://localhost:3000 and watches for file edits!"
            }
          ]
        },
        {
          "id": "step-3",
          "title": "3. Routes, HTTP Methods & Postman",
          "translation": "٣. المسارات وأنواع الطلبات وPostman",
          "objective": "Understand Endpoint anatomy (Host + Port + Path), HTTP verbs (GET/POST/PUT/DELETE/PATCH), and why Postman is essential.",
          "objectiveTranslation": "إتقان أركان نقطة الاتصال (Endpoint) وأنواع طلبات HTTP ولماذا نحتاج Postman لاختبارها.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Endpoint Pillars & HTTP Verbs",
              "translation": "أركان المسارات وأنواع الطلبات",
              "bodyHtml": "<p>An endpoint like <code>http://localhost:3000/hello</code> combines Host (<code>localhost</code>), Port (<code>3000</code>), and Path (<code>/hello</code>). HTTP methods express intent: <strong>GET</strong> (Read), <strong>POST</strong> (Create), <strong>PUT/PATCH</strong> (Update), <strong>DELETE</strong> (Remove). Because a browser address bar only sends <code>GET</code> requests, developers use <strong>Postman</strong> to send <code>POST</code>, <code>PUT</code>, <code>DELETE</code>, and JSON request bodies.</p>",
              "translationHtml": "<p>كل نقطة اتصال مثل <code>http://localhost:3000/hello</code> تتكون من المضيف والمنفذ والمسار. شريط عنوان المتصفح يرسل طلبات <code>GET</code> فقط، لذلك نستخدم <strong>Postman</strong> لاختبار <code>POST</code> و<code>PUT</code> و<code>DELETE</code> وإرسال بيانات JSON.</p>",
              "keyPoints": [
                "GET / → 'Welcome to Node.js + Express Backend Lab!'",
                "GET /hello → 'hello' (Mission 2).",
                "HTTP 404 Not Found: Returned when no route matches the Method + Path (e.g., Cannot GET /unknown)."
              ]
            },
            {
              "type": "code_sandbox",
              "title": "Basic Express GET Route (index.js)",
              "translation": "كود إنشاء أول مسارات GET في Express",
              "language": "js",
              "starterCode": "const express = require(\"express\");\nconst app = express();\n\napp.get(\"/hello\", (req, res) => {\n  res.send(\"hello\");\n});\n\napp.listen(3000, () => {\n  console.log(\"I am listening in port 3000\");\n});",
              "experimentPrompt": "لاحظ كيف يستقبل المسار الكائنين req (الطلب) وres (الرد) ويرسل نصاً عبر res.send().",
              "solutionCode": "app.get(\"/hello\", (req, res) => {\n  res.send(\"hello\");\n});",
              "livePreview": false
            }
          ]
        },
        {
          "id": "step-4",
          "title": "4. Passing Data: Path, Query & Body JSON Params",
          "translation": "٤. تمرير البيانات عبر Parameters وJSON",
          "objective": "Extract Path Params (req.params), Query Params (req.query), and JSON Body Params (req.body) using app.use(express.json()).",
          "objectiveTranslation": "استقبال البيانات بالطرق الثلاث (Path وQuery وBody) مع تفعيل وسيط express.json().",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Three Ways Clients Send Data on req",
              "translation": "طرق تمرير البيانات الثلاث داخل كائن req",
              "bodyHtml": "<ul><li><strong>Path Params (<code>req.params</code>)</strong>: Embedded in URL path — e.g. <code>GET /findSummation/:number1/:number2</code> (<code>/findSummation/50/70</code> → <code>The total is: 120</code>, Mission 3).</li><li><strong>Query Params (<code>req.query</code>)</strong>: After <code>?</code> in URL — e.g. <code>/sayHello?age=30</code> → <code>req.query.age === '30'</code>.</li><li><strong>Body Params (<code>req.body</code>)</strong>: JSON payload like <code>{\"name\": \"Yarob\"}</code> (Mission 4). <strong>CRITICAL:</strong> You MUST add <code>app.use(express.json())</code> at the top of <code>index.js</code> or <code>req.body</code> will be <code>undefined</code>!</li></ul>",
              "translationHtml": "<p>يرسل العميل البيانات بـ 3 طرق: <strong>Path Params</strong> داخل المسار عبر <code>req.params</code>، و<strong>Query Params</strong> بعد علامة <code>?</code> عبر <code>req.query</code>، و<strong>Body JSON</strong> عبر <code>req.body</code>. تذكّر دائماً إضافة <code>app.use(express.json())</code> وإلا سيصبح <code>req.body</code> غير معرّف (<code>undefined</code>)!</p>",
              "keyPoints": [
                "GET /findSummation/:number1/:number2 → Converts strings with Number(num1) + Number(num2).",
                "GET & POST /sayHello?age=30 + JSON Body {\"name\": \"Yarob\"} → responds via res.json({ name, age, language }).",
                "app.use(express.json()) is mandatory middleware for parsing JSON request bodies."
              ]
            },
            {
              "type": "scenario_walkthrough",
              "title": "Troubleshooting: Why is req.body Undefined?",
              "translation": "تشخيص خطأ شائع: لماذا يظهر req.body كـ undefined؟",
              "problem": "You sent a valid JSON body {\"name\": \"Ahmed\"} in Postman to /sayHello, but Express returns undefined for req.body.name.",
              "problemTranslation": "أرسلت JSON صحيحاً من Postman إلى /sayHello لكن السيرفر قرأ req.body كـ undefined.",
              "diagnosisSteps": [
                "Check if the Postman request Body tab contains valid JSON syntax (double quotes around keys/strings).",
                "Inspect the top of index.js before your routes for the JSON parsing middleware.",
                "Uncomment or add: app.use(express.json()); and save (nodemon restarts automatically)."
              ],
              "bestDecision": "Add app.use(express.json()); before route definitions",
              "why": "Express does not parse raw HTTP JSON bodies by default unless express.json() middleware is registered."
            }
          ]
        },
        {
          "id": "step-5",
          "title": "5. Dynamic Server-Side HTML with EJS",
          "translation": "٥. صفحات HTML الديناميكية باستخدام EJS",
          "objective": "Render dynamic HTML templates from views/ using res.render() and distinguish <%= %> from <% %>.",
          "objectiveTranslation": "بناء صفحات HTML ديناميكية على السيرفر في مجلد views/ باستخدام res.render() ووسوم EJS.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "views/ Folder, res.render() & EJS Tag Syntax",
              "translation": "مجلد views/ والفرق بين وسوم <%= %> و <% %>",
              "bodyHtml": "<p><strong>EJS (Embedded JavaScript)</strong> enables Server-Side Rendering (SSR). Store <code>.ejs</code> templates inside <code>views/</code> (such as <code>views/numbers.ejs</code> and <code>views/articles.ejs</code>) and pass variables via <code>res.render(\"numbers.ejs\", { name: \"Yarob\", numbers })</code> (Mission 5). The server evaluates all EJS tags and sends <strong>pure HTML</strong> to the browser.</p>",
              "translationHtml": "<p>يحوّل السيرفر قوالب <code>.ejs</code> الموجودة داخل مجلد <code>views/</code> إلى كود HTML صافي تماماً قبل إرسالها للمتصفح عبر <code>res.render()</code>.</p>",
              "keyPoints": [
                "<%= expr %> : Outputs/prints a variable value into the HTML (e.g., <h1>Hello <%= name %></h1>).",
                "<% code %> : Executes JavaScript control flow like if (name == \"Yarob\") or for (let article of allArticles).",
                "GET /numbers builds string 0 - 1 - ... - 20 - and renders views/numbers.ejs."
              ]
            },
            {
              "type": "code_sandbox",
              "title": "views/numbers.ejs Template",
              "translation": "قالب views/numbers.ejs الفعلي من المختبر",
              "language": "html",
              "starterCode": "<h1>Hello <%= name %></h1>\n<div><%= numbers %></div>\n<% if (name == \"Yarob\") { %>\n  <div>Welcome Instructor Yarob!</div>\n<% } %>",
              "experimentPrompt": "لاحظ الفرق بين <%= name %> (طباعة) و <% if (...) { %> (منطق برمجي لا يظهر في HTML الناتج).",
              "solutionCode": "<h1>Hello <%= name %></h1>\n<div><%= numbers %></div>\n<% if (name == \"Yarob\") { %>\n  <div>Welcome Instructor Yarob!</div>\n<% } %>",
              "livePreview": false
            }
          ]
        },
        {
          "id": "step-6",
          "title": "6. MongoDB Atlas, Mongoose ODM & MVC",
          "translation": "٦. قواعد البيانات MongoDB Atlas ومكتبة Mongoose",
          "objective": "Connect Node.js to MongoDB Atlas, define a Mongoose Schema and Model in models/Article.js, and organize MVC folders.",
          "objectiveTranslation": "ربط Node.js بـ MongoDB Atlas وتصميم Schema وModel داخل models/Article.js بتنظيم MVC.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Collections, Documents, Schema & Model",
              "translation": "المجموعات والمستندات وهيكل البيانات في Mongoose",
              "bodyHtml": "<p><strong>MongoDB Atlas</strong> stores JSON-like <em>Documents</em> inside <em>Collections</em> (<code>Cluster0 / test.articles</code>), each with a unique <code>_id: ObjectId(...)</code>. <strong>Mongoose (ODM)</strong> connects via <code>mongoose.connect(uri).then(...).catch(...)</code> and maps data using a <strong>Schema</strong> (blueprint: <code>title: String</code>, <code>body: String</code>, <code>numberOfLikes: Number</code>) and a <strong>Model</strong> (<code>mongoose.model(\"Article\", articleSchema)</code>) stored in <code>models/Article.js</code> under MVC structure.</p>",
              "translationHtml": "<p>تحفظ MongoDB البيانات كمستندات شبيهة بـ JSON داخل مجموعات مثل <code>test.articles</code>. تربط مكتبة <strong>Mongoose</strong> بين Node.js وMongoDB عبر <strong>Schema</strong> (تحديد الحقول وأنواعها) و<strong>Model</strong> (أداة القراءة والكتابة) داخل مجلد <code>models/</code> وفق نمط MVC.</p>",
              "keyPoints": [
                "models/Article.js exports Article via module.exports = Article.",
                "index.js imports it via const Article = require(\"./models/Article\").",
                "MVC layout: models/ (data), views/ (EJS UI), index.js (routes/controllers)."
              ]
            }
          ]
        },
        {
          "id": "step-7",
          "title": "7. Full CRUD Endpoints & async/await",
          "translation": "٧. عمليات CRUD الكاملة مع async/await وtry/catch",
          "objective": "Implement Create, Read All, Read One by _id, Delete by _id, and render MongoDB articles with EJS.",
          "objectiveTranslation": "تنفيذ جميع عمليات CRUD الأربع على المقالات ودمج MongoDB مع قالب views/articles.ejs.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Async Database Operations & All 5 Article Routes",
              "translation": "التعامل غير المتزامن مع قاعدة البيانات ومسارات المقالات الخمسة",
              "bodyHtml": "<p>Database calls are asynchronous and take network time, so route handlers use <code>async (req, res)</code> with <code>await</code> and <code>try/catch</code> for safe error handling (HTTP 404 / 500):</p>",
              "translationHtml": "<p>التواصل مع قاعدة البيانات عملية غير متزامنة تستغرق وقتاً، لذا نستخدم <code>async/await</code> داخل <code>try/catch</code>:</p>",
              "keyPoints": [
                "CREATE (Mission 6): POST /articles → new Article() + await newArticle.save() + res.json(newArticle).",
                "READ ALL: GET /articles → const articles = await Article.find(); res.json(articles).",
                "READ ONE (Mission 7): GET /articles/:articleId → await Article.findById(id) (returns 404 if missing, 500 on CastError).",
                "DELETE (Mission 7): DELETE /articles/:articleId → await Article.findByIdAndDelete(id).",
                "MONGODB + EJS (Mission 8): GET /showArticles → await Article.find() then res.render(\"articles.ejs\", { allArticles: articles })."
              ]
            }
          ]
        },
        {
          "id": "step-8",
          "title": "8. Deployment via GitHub & Render",
          "translation": "٨. رفع المشروع على الإنترنت (GitHub & Render)",
          "objective": "Prepare .gitignore (excluding node_modules/) and deploy a live Node.js Web Service on Render.",
          "objectiveTranslation": "إعداد .gitignore لاستبعاد node_modules/ ونشر السيرفر على منصة Render برابط HTTPS حقيقي.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Hosting Backend Services Live on Render",
              "translation": "نشر الـ Backend على Render بدلاً من الاستضافة الثابتة",
              "bodyHtml": "<p>Unlike static frontend sites, a Node.js backend requires a live runtime server. Before pushing to GitHub, add <code>node_modules/</code> to <code>.gitignore</code> so you never upload thousands of heavy library files — Render automatically installs them from <code>package.json</code>.</p>",
              "translationHtml": "<p>أضف <code>node_modules/</code> داخل <code>.gitignore</code> قبل الرفع إلى GitHub، ثم اربط المستودع بمنصة <strong>Render (Web Service)</strong> لتشغيل السيرفر برابط HTTPS عالمي يعمل من أي جهاز.</p>",
              "keyPoints": [
                ".gitignore: Must include node_modules/ (huge folder recreated via npm install).",
                "Render Build Command: npm install",
                "Render Start Command: node index.js"
              ]
            },
            {
              "type": "cheat_sheet",
              "title": "Node.js Backend Lab Cheat Sheet",
              "translation": "المرجع السريع لمختبر Node.js",
              "commands": [
                {
                  "cmd": "node -v",
                  "desc": "Verify installed Node.js version"
                },
                {
                  "cmd": "npm init -y",
                  "desc": "Initialize package.json"
                },
                {
                  "cmd": "npm install express ejs mongoose",
                  "desc": "Install core backend stack"
                },
                {
                  "cmd": "npx nodemon index.js",
                  "desc": "Run server with live auto-restart on save"
                },
                {
                  "cmd": "app.use(express.json())",
                  "desc": "Required middleware to parse req.body JSON"
                },
                {
                  "cmd": "await Article.find()",
                  "desc": "Read all MongoDB documents"
                },
                {
                  "cmd": "await newArticle.save()",
                  "desc": "Persist new document to MongoDB Atlas"
                },
                {
                  "cmd": "await Article.findByIdAndDelete(id)",
                  "desc": "Delete document by ObjectId"
                }
              ],
              "mistakesToAvoid": [
                "Forgetting app.use(express.json()) and getting undefined req.body.",
                "Using browser URL bar to test POST/DELETE routes instead of Postman.",
                "Pushing node_modules/ to GitHub instead of listing it in .gitignore."
              ],
              "nextSteps": [
                "Connect a real MongoDB Atlas free cluster using environment variables (.env).",
                "Deploy your Express API as a Render Web Service."
              ]
            }
          ]
        }
      ],
      "cheatSheet": {
        "summary": "Node.js + Express + EJS + MongoDB Atlas full-stack workflow: init → express.json() → routes & EJS → Mongoose CRUD → Render deployment.",
        "items": [
          {
            "label": "Start Dev Server",
            "value": "npx nodemon index.js",
            "note": "Auto-restarts on file save"
          },
          {
            "label": "JSON Middleware",
            "value": "app.use(express.json())",
            "note": "Enables req.body"
          },
          {
            "label": "EJS Render",
            "value": "res.render('numbers.ejs', data)",
            "note": "Server-side HTML"
          },
          {
            "label": "Create Doc",
            "value": "await newArticle.save()",
            "note": "POST /articles"
          },
          {
            "label": "Read All",
            "value": "await Article.find()",
            "note": "GET /articles"
          },
          {
            "label": "Read One",
            "value": "await Article.findById(id)",
            "note": "GET /articles/:articleId"
          },
          {
            "label": "Delete One",
            "value": "await Article.findByIdAndDelete(id)",
            "note": "DELETE /articles/:articleId"
          },
          {
            "label": "Render Deploy",
            "value": "Build: npm install | Start: node index.js",
            "note": "Ignore node_modules/"
          }
        ]
      }
    },
    "special-relativity-lab": {
      "schemaVersion": "1.0",
      "meta": {
        "id": "special-relativity-lab",
        "sectionId": "physics",
        "sectionTitle": "Physics",
        "title": "RelativityLab — Special Relativity Interactive Workbench",
        "subtitle": "مختبر النسبية الخاصة التفاعلي: ساعة الضوء وتمدد الزمن، انكماش الطول وتحلل الميونات، مخطط مينكوفسكي، جمع السرعات النسبي، ومثلث الطاقة والزخم",
        "mode": "SOURCE_STRICT",
        "language": "bilingual",
        "secondaryLanguage": "ar",
        "estimatedMinutes": 45,
        "tags": [
          "physics",
          "special-relativity",
          "lorentz",
          "minkowski",
          "muon-decay",
          "ap-physics"
        ],
        "coverImage": "assets/img/special-relativity-lab.webp"
      },
      "coverageChecklist": [
        {
          "sourceTopic": "Einstein Postulates I & II + Lorentz Factor γ = (1 - β²)^(-1/2) & Natural Units c = 1",
          "coveredInStep": "step-1"
        },
        {
          "sourceTopic": "Module 01: Einstein Light Clock, Proper vs Lab Time (Δt = γ·Δt₀), Pythagorean Derivation & Presets",
          "coveredInStep": "step-1"
        },
        {
          "sourceTopic": "Module 02: Length Contraction (L = L₀/γ), Transverse Invariance & Cosmic-Ray Muon Decay Duality",
          "coveredInStep": "step-2"
        },
        {
          "sourceTopic": "Module 03: Minkowski Spacetime Diagram, Scissoring Axes tan(θ)=β, Lorentz Matrix, 4 Presets & Invariant Δs²",
          "coveredInStep": "step-3"
        },
        {
          "sourceTopic": "Module 04: Relativistic Velocity Addition u = (v + u')/(1 + v·u'/c²), Galilean Failure & Hyperbolic Rapidity φ",
          "coveredInStep": "step-4"
        },
        {
          "sourceTopic": "Module 05: Relativistic Dynamics, E² = (p·c)² + (m₀·c²)², K = (γ-1)·m₀·c², Binomial Limit (1/2)m₀·v² & E-p Triangle",
          "coveredInStep": "step-5"
        }
      ],
      "steps": [
        {
          "id": "step-1",
          "title": "1. Postulates & Einstein Light Clock (Time Dilation)",
          "translation": "١. مسلّمتا أينشتاين وساعة الضوء وتمدد الزمن",
          "objective": "Derive Δt = γ · Δt₀ geometrically from the photon light clock and distinguish proper time from coordinate time.",
          "objectiveTranslation": "اشتقاق قانون تمدد الزمن هندسياً من ساعة الضوء والتمييز بين الزمن الذاتي (Proper Time) والزمن المختبري.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Two Postulates & Pythagorean Time Dilation",
              "translation": "مسلّمتا النسبية الخاصة واشتقاق تمدد الزمن",
              "bodyHtml": "<p><strong>Postulate I:</strong> Laws of physics are invariant in all inertial frames. <strong>Postulate II:</strong> Speed of light in vacuum is invariant (<code>c = 2.998 · 10⁸ m/s</code>, or <code>c = 1.000</code> in natural units). Inside a spaceship frame <code>S'</code>, a photon bounces vertically across mirror separation <code>L₀</code> in proper half-tick time <code>Δt₀/2 = L₀/c</code>. In lab frame <code>S</code> moving at relative speed <code>β = v/c</code>, the photon travels diagonal hypotenuse <code>D = c · (Δt/2) = γ · L₀</code> while the ship shifts horizontally by <code>Δx = v · (Δt/2)</code>.</p>",
              "translationHtml": "<p><strong>المسلّمة الأولى:</strong> قوانين الفيزياء متماثلة في جميع الأطر القصورية. <strong>المسلّمة الثانية:</strong> سرعة الضوء في الفراغ ثابتة دائماً لجميع المراقبين. لأن الفوتون يقطع مساراً قطرياً أطول في إطار المختبر <code>S</code> بنفس السرعة <code>c</code>، فإن الزمن يتمدد بمعامل لورنتز <code>γ</code> لجميع العمليات الفيزيائية والبيولوجية وليس لساعات الضوء فقط.</p>",
              "formulaHtml": "(c · Δt / 2)² = (v · Δt / 2)² + (c · Δt₀ / 2)²  ⇒  Δt = γ · Δt₀ ,   γ = (1 − β²)^(-1/2)",
              "keyPoints": [
                "Physical Presets: β = 0 (γ = 1.00), β = 0.60c (γ = 1.25), β = 0.80c (γ = 1.667), β = 0.866c (γ = 2.00), β = 0.98c (γ = 5.03).",
                "Proper Time (Δt₀ or Δτ): Measured between two events occurring at the SAME spatial coordinate (Δx' = 0).",
                "Misconception Fix: By Postulate I, mechanical, atomic, and biological clocks MUST dilate identically to the light clock."
              ]
            },
            {
              "type": "interactive_svg",
              "title": "Geometric Right Triangles of Special Relativity",
              "translation": "المثلثان القائمان في النسبية الخاصة (ساعة الضوء والطاقة-الزخم)",
              "svgHtml": "<svg viewBox=\"0 0 680 220\" class=\"arch-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g class=\"svg-zone\" data-hotspot=\"0\"><polygon points=\"60,180 260,180 260,40\" class=\"zone-box\"/><text x=\"160\" y=\"202\" text-anchor=\"middle\" class=\"arrow-lbl\">v · Δt / 2</text><text x=\"295\" y=\"115\" text-anchor=\"middle\" class=\"arrow-lbl\">L₀ = c · Δt₀ / 2</text><text x=\"132\" y=\"96\" text-anchor=\"middle\" class=\"arrow-lbl\">D = c · Δt / 2</text><text x=\"180\" y=\"24\" text-anchor=\"middle\" class=\"zone-title\">Light Clock Triangle</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"1\"><polygon points=\"410,180 610,180 410,40\" class=\"zone-box\"/><text x=\"510\" y=\"202\" text-anchor=\"middle\" class=\"arrow-lbl\">p · c = γ · β · m₀ · c²</text><text x=\"368\" y=\"115\" text-anchor=\"middle\" class=\"arrow-lbl\">E₀ = m₀ · c²</text><text x=\"542\" y=\"96\" text-anchor=\"middle\" class=\"arrow-lbl\">E = γ · m₀ · c²</text><text x=\"510\" y=\"24\" text-anchor=\"middle\" class=\"zone-title\">Energy-Momentum Triangle</text></g>\n</svg>",
              "hotspots": [
                {
                  "label": "Light Clock Triangle (Module 01)",
                  "detail": "Vertical leg L₀ = c·Δt₀/2, base Δx = v·Δt/2, hypotenuse D = c·Δt/2 = γ·L₀. Yields Δt = γ·Δt₀."
                },
                {
                  "label": "Energy-Momentum Triangle (Module 05)",
                  "detail": "Vertical leg E₀ = m₀·c², base p·c = γ·β·m₀·c², hypotenuse E = γ·m₀·c². Notice sin(θ) = (p·c)/E = β."
                }
              ]
            }
          ]
        },
        {
          "id": "step-2",
          "title": "2. Length Contraction & Cosmic-Ray Muon Decay",
          "translation": "٢. انكماش الطول وتحلل الميونات الكونية",
          "objective": "Understand longitudinal-only contraction L = L₀ / γ and the frame duality explaining how cosmic muons reach sea level.",
          "objectiveTranslation": "فهم انكماش الطول الموازي للحركة فقط وتكافؤ تفسير وصول الميونات لسطح الأرض في الإطارين.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Spacecraft & Hangar + Atmospheric Muon Duality",
              "translation": "السفينة والحظيرة + ازدواجية الميونات الكونية",
              "bodyHtml": "<p>Length contraction <code>L = L₀ / γ</code> occurs <strong>exclusively parallel</strong> to velocity (<code>Δx = Δx' / γ</code>), while transverse dimensions remain strictly invariant (<code>Δy' = Δy</code>). Measuring a moving rod requires recording both ends simultaneously (<code>Δt = 0</code> in S). For cosmic muons created at <code>H₀ = 10 km</code> with rest mean lifetime <code>τ₀ = 2.20 μs</code> (classical range <code>c · τ₀ ≈ 0.66 km</code>) moving at <code>β = 0.995c (γ ≈ 10)</code>:</p>",
              "translationHtml": "<p>يحدث انكماش الطول فقط في اتجاه الحركة بينما تبقى الأبعاد العمودية ثابتة. في تجربة الميونات الكونية، يتفق المراقب الأرضي والميون على نفس نسبة البقاء تماماً لكن بتفسيرين متكاملين:</p>",
              "formulaHtml": "L = L₀ / γ  |  Survival Fraction: P = exp(−H₀ / (γ · v · τ₀)) = exp(−H' / (v · τ₀))",
              "keyPoints": [
                "Earth Frame (S): Atmosphere is full H₀ = 10 km, but muon lifetime dilates to τ = γ · τ₀ = 22 μs.",
                "Muon Rest Frame (S'): Muon lives only τ₀ = 2.2 μs, but atmosphere contracts to H' = H₀ / γ = 1.0 km.",
                "Both frames predict the exact same invariant fraction of muons reaching the sea-level detector!"
              ]
            }
          ]
        },
        {
          "id": "step-3",
          "title": "3. Minkowski Spacetime Diagram & Simultaneity",
          "translation": "٣. مخطط مينكوفسكي للزمكان ونسبية التزامن",
          "objective": "Interpret scissoring axes tan(θ) = β, Lorentz transformations, light cones, and invariant interval Δs².",
          "objectiveTranslation": "قراءة ميل محوري x' وct' نحو مخروط الضوء، وتصنيف الفواصل الزمكانية وحفظ السببية.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Scissoring Axes, Lorentz Matrix & Causality",
              "translation": "انضمام المحاور نحو مخروط الضوء وحفظ السببية",
              "bodyHtml": "<p>In frame <code>S'</code> moving at <code>β = v/c</code>, the <code>ct'</code>-axis (<code>x' = 0 ⇒ x = β · ct</code>) tilts clockwise by <code>θ = arctan(β)</code>, and the <code>x'</code>-axis (<code>ct' = 0 ⇒ ct = β · x</code>) tilts counter-clockwise by the same angle <code>θ</code>. The 45° Light Cone (<code>x = ±ct</code>) bisects both frames identically.</p>",
              "translationHtml": "<p>يميل محورا الإطار المتحرك <code>x'</code> و<code>ct'</code> بتماثل نحو خط الضوء بزاوية <code>θ = arctan(β)</code>، ويبقى الفاصل الزمكاني <code>Δs²</code> ثابتاً لا يتغير بين الأطر.</p>",
              "formulaHtml": "x' = γ · (x − β · c · t) ,   c · t' = γ · (c · t − β · x) ,   Δs² = (c · Δt)² − Δx² = (c · Δt')² − Δx'²",
              "keyPoints": [
                "Timelike (Δs² > 0): Causally connected inside Light Cone; time order is strictly invariant across all frames.",
                "Lightlike / Null (Δs² = 0): Connected by a vacuum photon ray (|Δx| = |c · Δt|).",
                "Spacelike (Δs² < 0): Outside Light Cone; observers disagree on time order (Relativity of Simultaneity) and no causal signal can connect A and B.",
                "4 Classic Scenarios: Simultaneous in S (Δt=0), Simultaneous in S' (Δt'=0), Timelike Causal Pair, Lightlike Photon Ray."
              ]
            }
          ]
        },
        {
          "id": "step-4",
          "title": "4. Relativistic Velocity Addition & Rapidity",
          "translation": "٤. جمع السرعات النسبي والسرعة الزائدية (Rapidity)",
          "objective": "Compare Einstein velocity addition against Galilean addition and understand hyperbolic rapidity.",
          "objectiveTranslation": "مقارنة جمع السرعات النسبي بجمع غاليليو وإثبات استحالة تجاوز سرعة الضوء.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Why 0.75c + 0.80c Equals 0.9688c, Never 1.55c",
              "translation": "اشتقاق قانون جمع السرعات النسبي من تحويلات لورنتز",
              "bodyHtml": "<p>Dividing differential Lorentz transforms <code>dx = γ · (dx' + v · dt')</code> by <code>dt = γ · (dt' + (v/c²) · dx')</code> cancels <code>γ</code> directly. Galilean addition (<code>u_gal = v + u'</code>) fails because it ignores the relativity-of-simultaneity term <code>(v/c²) · dx'</code> in the denominator. Even launching a laser beam (<code>u' = 1.00c</code>) from a ship at <code>v = 0.85c</code> yields exactly <code>u = 1.0000c</code>!</p>",
              "translationHtml": "<p>بقسمة التفاضل <code>dx</code> على <code>dt</code> من تحويلات لورنتز ينتج قانون أينشتاين لجمع السرعات، والذي يحفظ الحد الأقصى لسرعة الضوء حتى عند إطلاق شعاع ليزر من سفينة متحركة.</p>",
              "formulaHtml": "u = (v + u') / (1 + (v · u') / c²)  |  Rapidity: φ = artanh(β) ,  φ_total = φ₁ + φ₂",
              "keyPoints": [
                "Preset 1: 0.75c + 0.80c → Galilean 1.55c (Illegal), Relativistic 0.9688c.",
                "Preset 2: 0.90c + 0.90c → Relativistic 0.9945c.",
                "Preset 3: Laser Beam (0.85c + 1.00c) → Exactly 1.0000c.",
                "Preset 4: Backward Launch (0.80c + (-0.50c)) → Relativistic 0.5000c.",
                "Hyperbolic Rapidity φ = artanh(β) makes collinear Lorentz boosts linearly additive."
              ]
            }
          ]
        },
        {
          "id": "step-5",
          "title": "5. Relativistic Dynamics & Energy-Momentum Triangle",
          "translation": "٥. الديناميكا النسبية ومثلث الطاقة والزخم",
          "objective": "Master relativistic momentum, total & kinetic energy, low-speed binomial limit, and the massless photon case.",
          "objectiveTranslation": "إتقان الزخم النسبي والطاقة الكلية والحركية واستعادة القانون الكلاسيكي عند السرعات البطيئة.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Invariant Rest Mass m₀, Kinetic Energy & E-p Geometry",
              "translation": "الكتلة السكونية الثابتة ومثلث الطاقة والزخم",
              "bodyHtml": "<p>Modern physics uses invariant rest mass <code>m₀</code> (not 'relativistic mass'). Total energy is <code>E = γ · m₀ · c²</code>, momentum is <code>p = γ · m₀ · v</code>, and kinetic energy is <code>K = (γ − 1) · m₀ · c²</code> (note: <code>(1/2) · γ · m₀ · v²</code> is <strong>FALSE</strong>!). Expanding <code>γ = (1 − β²)^(-1/2) ≈ 1 + (1/2) · β² + (3/8) · β⁴</code> recovers classical <code>K ≈ (1/2) · m₀ · v²</code> for <code>β ≪ 1</code>. For a massless photon (<code>m₀ = 0</code>), <code>E = p · c</code>.</p>",
              "translationHtml": "<p>تستخدم الفيزياء الحديثة الكتلة السكونية الثابتة <code>m₀</code>. الطاقة الحركية النسبية هي الفرق بين الطاقة الكلية والطاقة السكونية، وتؤول عبر مفكوك ذي الحدين عند السرعات الصغيرة إلى الصيغة الكلاسيكية <code>(1/2) · m₀ · v²</code>. أما للفوتون عديم الكتلة فتصبح العلاقة <code>E = p · c</code>.</p>",
              "formulaHtml": "E² = (p · c)² + (m₀ · c²)²  |  K = (γ − 1) · m₀ · c² ≈ (1/2) · m₀ · v² + (3/8) · m₀ · v⁴ / c²",
              "keyPoints": [
                "At Rest (β = 0): E = E₀ = m₀ · c², p = 0, K = 0.",
                "Threshold β = 0.866c (γ = 2): Kinetic energy equals Rest Energy (K = E₀).",
                "Massless Photon (m₀ = 0): β = 1.00c, sin(θ) = (p · c)/E = 1, E = p · c.",
                "Asymptote at β = 1: Momentum and kinetic energy diverge to infinity, forbidding massive particles from reaching c."
              ]
            },
            {
              "type": "cheat_sheet",
              "title": "Special Relativity Formula Reference",
              "translation": "البطاقة المرجعية لمعادلات النسبية الخاصة",
              "commands": [
                {
                  "cmd": "γ = (1 − β²)^(-1/2)",
                  "desc": "Lorentz factor (β = v/c)"
                },
                {
                  "cmd": "Δt = γ · Δt₀",
                  "desc": "Time dilation (Δt₀ = proper time)"
                },
                {
                  "cmd": "L = L₀ / γ",
                  "desc": "Longitudinal length contraction"
                },
                {
                  "cmd": "Δs² = (c · Δt)² − Δx²",
                  "desc": "Invariant spacetime interval"
                },
                {
                  "cmd": "u = (v + u') / (1 + v · u' / c²)",
                  "desc": "Einstein velocity addition"
                },
                {
                  "cmd": "E² = (p · c)² + (m₀ · c²)²",
                  "desc": "Energy-momentum dispersion relation"
                },
                {
                  "cmd": "K = (γ − 1) · m₀ · c²",
                  "desc": "Relativistic kinetic energy (low-v limit: (1/2) · m₀ · v²)"
                }
              ],
              "mistakesToAvoid": [
                "Never write K = (1/2) · γ · m₀ · v² — always use K = (γ − 1) · m₀ · c².",
                "Length contraction never shrinks transverse dimensions perpendicular to motion.",
                "Never confuse spacelike non-simultaneity with causality violation (timelike order is invariant)."
              ],
              "nextSteps": [
                "Practice linking Minkowski diagrams with numerical Lorentz transformations.",
                "Explore relativistic Doppler shift and 4-momentum conservation in collisions."
              ]
            }
          ]
        }
      ],
      "cheatSheet": {
        "summary": "All Special Relativity effects stem from invariant c: γ = (1 - β²)^(-1/2), Δt = γ·Δt₀, L = L₀/γ, Δs² = (c·Δt)² - Δx², E² = (p·c)² + (m₀·c²)².",
        "items": [
          {
            "label": "Lorentz Factor",
            "value": "γ = (1 − β²)^(-1/2)",
            "note": "β = v/c"
          },
          {
            "label": "Time Dilation",
            "value": "Δt = γ · Δt₀",
            "note": "Moving clocks run slow"
          },
          {
            "label": "Length Contraction",
            "value": "L = L₀ / γ",
            "note": "Parallel to motion only"
          },
          {
            "label": "Spacetime Interval",
            "value": "Δs² = (c · Δt)² − Δx²",
            "note": ">0 timelike, =0 null, <0 spacelike"
          },
          {
            "label": "Velocity Addition",
            "value": "u = (v + u') / (1 + v · u' / c²)",
            "note": "Never exceeds c"
          },
          {
            "label": "E-p Relation",
            "value": "E² = (p · c)² + (m₀ · c²)²",
            "note": "sin(θ) = p·c / E = β"
          }
        ]
      }
    },
    "osi-model-7-layer-lab": {
      "schemaVersion": "1.0",
      "meta": {
        "id": "osi-model-7-layer-lab",
        "sectionId": "cybersecurity",
        "sectionTitle": "Networking & Cybersecurity",
        "title": "OSI Model 7-Layer Virtual Lab & NOC Simulator",
        "subtitle": "مختبر نموذج OSI ذي الطبقات السبع: معمارية الطبقات، محاكاة التغليف عبر 15 خطوة، تصنيف 28 بروتوكولاً وجهازاً، و10 تذاكر أعطال شبكية",
        "mode": "SOURCE_STRICT",
        "language": "bilingual",
        "secondaryLanguage": "ar",
        "estimatedMinutes": 50,
        "tags": [
          "networking",
          "osi-model",
          "cybersecurity",
          "tcp-ip",
          "encapsulation",
          "troubleshooting"
        ],
        "coverImage": "assets/img/osi-model-7-layer-lab.webp"
      },
      "coverageChecklist": [
        {
          "sourceTopic": "Module 1: Complete 7-Layer Architecture, PDUs, Addressing, Protocols, Devices, 3 Mnemonics & TCP/IP Mapping",
          "coveredInStep": "step-1"
        },
        {
          "sourceTopic": "Module 2: 15-Step Encapsulation (L7→L1) & Decapsulation (L1→L7) across HTTPS/SMTP/UDP + L2 Header & FCS Trailer Rule",
          "coveredInStep": "step-2"
        },
        {
          "sourceTopic": "Module 3: Full 28-Item Protocol, PDU & Hardware Classification Mapper",
          "coveredInStep": "step-3"
        },
        {
          "sourceTopic": "Module 4: All 10 Real-World NOC Troubleshooting Tickets (DNS, No-Carrier, Default Gateway, Port 443, CRC/FCS, EBCDIC, STP Loop, RPC Checkpoints, ARP, Hub Collisions)",
          "coveredInStep": "step-4"
        },
        {
          "sourceTopic": "1-Page Rapid Exam Reference Matrix Cheat Sheet",
          "coveredInStep": "step-5"
        }
      ],
      "steps": [
        {
          "id": "step-1",
          "title": "1. The 7-Layer OSI Architecture, Mnemonics & TCP/IP",
          "translation": "١. معمارية طبقات OSI السبع وحيل الحفظ ومقارنة TCP/IP",
          "objective": "Master all 7 layers, their PDUs, addressing, protocols, hardware, mnemonics, and mapping to the 4-layer TCP/IP model.",
          "objectiveTranslation": "إتقان الطبقات السبع ووحدات البيانات (PDU) والعنونة والبروتوكولات والأجهزة ومقارنتها بنموذج TCP/IP.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Memory Tricks & OSI vs. TCP/IP Suite",
              "translation": "حيل الحفظ الذكية ومقارنة OSI مع TCP/IP",
              "bodyHtml": "<p>Layers 7–5 are <strong>Upper/Host Software Layers</strong> (PDU: <code>Data</code>); Layers 4–1 are <strong>Lower Data Transport Layers</strong> (<code>Segment/Datagram</code> → <code>Packet</code> → <code>Frame</code> → <code>Bits</code>). In the 4-Layer TCP/IP model: OSI L5–L7 merge into <strong>Application</strong>, L4 stays <strong>Transport</strong>, L3 is <strong>Internet</strong>, and L1–L2 merge into <strong>Network Access / Link</strong>.</p>",
              "translationHtml": "<p>الطبقات 7 إلى 5 هي طبقات التطبيقات (PDU = Data)، والطبقات 4 إلى 1 هي طبقات النقل والشبكة والربط والفيزياء. وفي نموذج TCP/IP تندمج L5–L7 في Application وL1–L2 في Network Access.</p>",
              "keyPoints": [
                "L1→L7 Mnemonic: Please Do Not Throw Sausage Pizza Away.",
                "L7→L1 Mnemonic: All People Seem To Need Data Processing.",
                "PDU Trick (L7→L1): Don't Some People Fear Birthdays (Data, Segments, Packets, Frames, Bits).",
                "Key Exam Traps: Chrome is NOT Layer 7 (HTTP/DNS are!); Hubs are L1; Switches/NICs/ARP are L2; Routers/ICMP(ping) are L3."
              ]
            },
            {
              "type": "interactive_svg",
              "title": "Interactive 7-Layer OSI Stack Explorer",
              "translation": "اضغط على أي طبقة لاستعراض وظيفتها وأجهزتها وملاحظاتها المهمة",
              "svgHtml": "<svg viewBox=\"0 0 700 300\" class=\"arch-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g class=\"svg-zone\" data-hotspot=\"0\"><rect x=\"30\" y=\"12\" width=\"640\" height=\"34\" rx=\"8\" class=\"zone-box\"/><text x=\"350\" y=\"34\" text-anchor=\"middle\" class=\"arrow-lbl\">L7 Application (Data) — HTTP/HTTPS, DNS, DHCP, SSH, FTP, SMTP, SNMP</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"1\"><rect x=\"30\" y=\"52\" width=\"640\" height=\"34\" rx=\"8\" class=\"zone-box\"/><text x=\"350\" y=\"74\" text-anchor=\"middle\" class=\"arrow-lbl\">L6 Presentation (Data) — SSL/TLS, ASCII/UTF-8, JPEG/MPEG, GZIP</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"2\"><rect x=\"30\" y=\"92\" width=\"640\" height=\"34\" rx=\"8\" class=\"zone-box\"/><text x=\"350\" y=\"114\" text-anchor=\"middle\" class=\"arrow-lbl\">L5 Session (Data) — NetBIOS, RPC, SIP, Dialog Control &amp; Checkpoints</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"3\"><rect x=\"30\" y=\"132\" width=\"640\" height=\"34\" rx=\"8\" class=\"zone-box\"/><text x=\"350\" y=\"154\" text-anchor=\"middle\" class=\"arrow-lbl\">L4 Transport (Segment/Datagram) — TCP, UDP, Ports 0-65535, 3-Way Handshake</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"4\"><rect x=\"30\" y=\"172\" width=\"640\" height=\"34\" rx=\"8\" class=\"zone-box\"/><text x=\"350\" y=\"194\" text-anchor=\"middle\" class=\"arrow-lbl\">L3 Network (Packet) — IPv4/IPv6, ICMP (ping), OSPF/BGP, Routers</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"5\"><rect x=\"30\" y=\"212\" width=\"640\" height=\"34\" rx=\"8\" class=\"zone-box\"/><text x=\"350\" y=\"234\" text-anchor=\"middle\" class=\"arrow-lbl\">L2 Data Link (Frame + FCS) — Ethernet 802.3, MAC, ARP, VLAN/STP, Switches</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"6\"><rect x=\"30\" y=\"252\" width=\"640\" height=\"34\" rx=\"8\" class=\"zone-box\"/><text x=\"350\" y=\"274\" text-anchor=\"middle\" class=\"arrow-lbl\">L1 Physical (Bits 1s &amp; 0s) — Cat6/Fiber/RF, Hubs, Repeaters, Voltage</text></g>\n</svg>",
              "hotspots": [
                {
                  "label": "L7 Application (Data)",
                  "detail": "URI/Domain addressing. Protocols: HTTP/HTTPS (80/443), DNS (53), DHCP (67/68), SSH (22), Telnet (23), FTP (20/21), SMTP (25), SNMP (161/162). Devices: NGFW, WAF, L7 Load Balancer."
                },
                {
                  "label": "L6 Presentation (Data)",
                  "detail": "3 Keywords: Translation (ASCII/UTF-8/EBCDIC), Encryption (SSL/TLS), Compression (GZIP, JPEG, MPEG)."
                },
                {
                  "label": "L5 Session (Data)",
                  "detail": "3 Keywords: Dialog Control (simplex/half/full-duplex), Checkpoints (sync), Session Establishment/Teardown. Protocols: NetBIOS, RPC, SIP, PPTP/L2TP."
                },
                {
                  "label": "L4 Transport (Segment/Datagram)",
                  "detail": "Port Numbers (0–65535). TCP (reliable, 3-way handshake SYN/SYN-ACK/ACK, flow control windowing → Segment) vs UDP (connectionless, fast → Datagram)."
                },
                {
                  "label": "L3 Network (Packet)",
                  "detail": "Logical IPv4/IPv6 addressing & inter-network routing. Protocols: IP, ICMP (ping/traceroute), OSPF, BGP, EIGRP, IPsec, NAT. Devices: Routers, L3 Switches."
                },
                {
                  "label": "L2 Data Link (Frame)",
                  "detail": "48-bit MAC addressing & LAN switching. LLC (802.2) + MAC (802.3/802.11) sublayers. ONLY layer adding BOTH Header (MAC) + Trailer (FCS/CRC-32). Protocols: Ethernet, Wi-Fi, ARP, VLAN 802.1Q, STP. Devices: Switches, Bridges, NIC, WAP."
                },
                {
                  "label": "L1 Physical (Bits)",
                  "detail": "Raw 1s & 0s via electrical voltages, light pulses, RF. Cat5e/Cat6 RJ-45, Fiber SMF/MMF. Devices: Hubs (multiport repeaters — one giant collision domain), Repeaters, Modems."
                }
              ]
            }
          ]
        },
        {
          "id": "step-2",
          "title": "2. 15-Step Packet Encapsulation & Decapsulation",
          "translation": "٢. محاكاة التغليف وفك التغليف عبر 15 خطوة",
          "objective": "Trace how headers & trailers wrap top-down (L7→L1) on the sender and unwrap bottom-up (L1→L7) on the receiver.",
          "objectiveTranslation": "تتبّع إضافة الترويسات والتذييلات من الأعلى للأسفل عند المرسل ثم نزعها من الأسفل للأعلى عند المستقبل.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "3 Transmission Scenarios & Golden Layer 2 Rule",
              "translation": "سيناريوهات النقل الثلاثة والقاعدة الذهبية للطبقة الثانية",
              "bodyHtml": "<p><strong>Encapsulation (Sender L7 → L1):</strong> L7 creates App Data → L6 encrypts/compresses → L5 tags Session ID → L4 prepends TCP/UDP Port Header (<strong>Segment/Datagram</strong>) → L3 prepends Src/Dst IP Header (<strong>Packet</strong>) → L2 wraps with <strong>MAC Header + FCS CRC-32 Trailer</strong> (<strong>Frame</strong>) → L1 serializes to <strong>Bits</strong> on fiber/copper/RF. <strong>Decapsulation (Receiver L1 → L7)</strong> reverses every step, verifying FCS CRC-32, Dst MAC, Dst IP, and Dst Port.</p>",
              "translationHtml": "<p>في التغليف (المرسل) تُضاف الترويسات من الطبقة 7 حتى الطبقة 1، وتنفرد <strong>الطبقة الثانية (Data Link)</strong> بإضافة ترويسة MAC في البداية وتذييل FCS/CRC-32 في النهاية. وفي فك التغليف (المستقبل) تُفحص وتُنزع بالترتيب المعاكس.</p>",
              "keyPoints": [
                "Scenario 1 (HTTPS): TCP Port 443, TLS 1.3 + GZIP, Segment → Packet → Frame → Bits.",
                "Scenario 2 (SMTP Email): TCP Port 25, MIME Base64 + STARTTLS, Segment.",
                "Scenario 3 (Live Video Stream): UDP Port 5004 (RTP/RTSP), H.264/AAC, Connectionless Datagram (no handshake/ACKs)."
              ]
            }
          ]
        },
        {
          "id": "step-3",
          "title": "3. Interactive 28-Item Protocol, PDU & Hardware Mapper",
          "translation": "٣. تحدي تصنيف 28 بروتوكولاً وجهازاً ومفهوماً على طبقات OSI",
          "objective": "Classify every high-yield protocol, PDU, and device into its exact OSI layer (L7–L1).",
          "objectiveTranslation": "صنّف جميع البروتوكولات والأجهزة ووحدات البيانات إلى طبقتها الدقيقة.",
          "blocks": [
            {
              "type": "mapper_lab",
              "title": "OSI 7-Layer Complete Exam Pool Mapper (28 Items)",
              "translation": "اختر العنصر ثم اضغط على الطبقة الصحيحة (L7–L1)",
              "categories": [
                {
                  "id": "7",
                  "label": "L7 Application (Data)",
                  "color": "#F43F5E"
                },
                {
                  "id": "6",
                  "label": "L6 Presentation (Data)",
                  "color": "#F97316"
                },
                {
                  "id": "5",
                  "label": "L5 Session (Data)",
                  "color": "#F59E0B"
                },
                {
                  "id": "4",
                  "label": "L4 Transport (Segment/Datagram)",
                  "color": "#10B981"
                },
                {
                  "id": "3",
                  "label": "L3 Network (Packet)",
                  "color": "#06B6D4"
                },
                {
                  "id": "2",
                  "label": "L2 Data Link (Frame)",
                  "color": "#6366F1"
                },
                {
                  "id": "1",
                  "label": "L1 Physical (Bits)",
                  "color": "#A855F7"
                }
              ],
              "items": [
                {
                  "name": "HTTP / HTTPS",
                  "target": "7",
                  "why": "Web application services at Layer 7."
                },
                {
                  "name": "DNS (Port 53)",
                  "target": "7",
                  "why": "Resolves domain names to IP addresses at Layer 7."
                },
                {
                  "name": "DHCP",
                  "target": "7",
                  "why": "Assigns IP configuration automatically at Layer 7."
                },
                {
                  "name": "SSH & FTP",
                  "target": "7",
                  "why": "Remote CLI and file transfer protocols at Layer 7."
                },
                {
                  "name": "SSL / TLS Encryption",
                  "target": "6",
                  "why": "Encryption/decryption tested at Layer 6 (Presentation)."
                },
                {
                  "name": "JPEG / MPEG / ASCII",
                  "target": "6",
                  "why": "Character encoding and media codecs belong to Layer 6."
                },
                {
                  "name": "GZIP Compression",
                  "target": "6",
                  "why": "Payload compression occurs at Layer 6."
                },
                {
                  "name": "NetBIOS & RPC",
                  "target": "5",
                  "why": "Application dialog sessions at Layer 5."
                },
                {
                  "name": "Dialog Checkpoints",
                  "target": "5",
                  "why": "Synchronization checkpoints belong to Layer 5."
                },
                {
                  "name": "SIP (VoIP Session)",
                  "target": "5",
                  "why": "Sets up and tears down VoIP call sessions at Layer 5."
                },
                {
                  "name": "TCP & UDP",
                  "target": "4",
                  "why": "Core reliable and connectionless Layer 4 Transport protocols."
                },
                {
                  "name": "PDU: Segment / Datagram",
                  "target": "4",
                  "why": "TCP Segments and UDP Datagrams are Layer 4 PDUs."
                },
                {
                  "name": "Port Numbers (80, 443)",
                  "target": "4",
                  "why": "Process multiplexing uses Port Numbers at Layer 4."
                },
                {
                  "name": "3-Way Handshake & Flow Control",
                  "target": "4",
                  "why": "SYN/SYN-ACK/ACK and windowing happen at Layer 4."
                },
                {
                  "name": "Router",
                  "target": "3",
                  "why": "Routes Packets across networks using IP at Layer 3."
                },
                {
                  "name": "ICMP (ping / traceroute)",
                  "target": "3",
                  "why": "Layer 3 diagnostics protocol."
                },
                {
                  "name": "PDU: Packet",
                  "target": "3",
                  "why": "Official PDU of Layer 3 (Network)."
                },
                {
                  "name": "IPv4 / IPv6 & OSPF / BGP",
                  "target": "3",
                  "why": "Logical IP addressing and dynamic routing at Layer 3."
                },
                {
                  "name": "Layer 3 Multilayer Switch",
                  "target": "3",
                  "why": "Hardware-accelerated inter-VLAN IP routing at Layer 3."
                },
                {
                  "name": "Layer 2 Switch & Bridge",
                  "target": "2",
                  "why": "Forward Frames using MAC address tables at Layer 2."
                },
                {
                  "name": "PDU: Frame (+ FCS Trailer)",
                  "target": "2",
                  "why": "Layer 2 PDU with MAC header and FCS CRC-32 trailer."
                },
                {
                  "name": "ARP (IP → MAC)",
                  "target": "2",
                  "why": "Resolves IP to MAC on local LAN at Layer 2."
                },
                {
                  "name": "MAC Address (48-bit Hex)",
                  "target": "2",
                  "why": "Physical hardware addressing at Layer 2 MAC sublayer."
                },
                {
                  "name": "Ethernet (802.3) & VLAN (802.1Q)",
                  "target": "2",
                  "why": "Wired LAN framing, VLAN tagging, and STP at Layer 2."
                },
                {
                  "name": "Hub & Repeater",
                  "target": "1",
                  "why": "Unintelligent bit repeaters in one collision domain at Layer 1."
                },
                {
                  "name": "PDU: Bits (1s & 0s)",
                  "target": "1",
                  "why": "Raw binary bitstream at Layer 1."
                },
                {
                  "name": "Cat6 Copper & Fiber Optic Cable",
                  "target": "1",
                  "why": "Physical transmission media at Layer 1."
                },
                {
                  "name": "Voltage Levels & RF Signals",
                  "target": "1",
                  "why": "Electrical, optical, and radio modulation at Layer 1."
                }
              ]
            }
          ]
        },
        {
          "id": "step-4",
          "title": "4. Real-World NOC Troubleshooting Lab (All 10 Tickets)",
          "translation": "٤. مختبر تشخيص الأعطال الشبكية الواقعية (10 تذاكر NOC)",
          "objective": "Diagnose all 10 classic network failures by identifying the failing OSI layer, PDU, and root cause.",
          "objectiveTranslation": "تشخيص التذاكر العشر الواقعية وتحديد الطبقة المعطلة ووحدة البيانات والسبب الجذري.",
          "blocks": [
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #01: Ping 8.8.8.8 Works, Domain Fails",
              "translation": "تذكرة ١: نجاح ping 8.8.8.8 وفشل فتح المواقع بالاسم",
              "problem": "ping 8.8.8.8 succeeds (0% loss) but ping www.google.com returns 'Unknown host'.",
              "problemTranslation": "الاتصال عبر الـ IP يعمل لكن حل أسماء النطاقات يفشل.",
              "diagnosisSteps": [
                "Ping 8.8.8.8 proves L1, L2, and L3 work.",
                "Domain-to-IP translation is DNS (Port 53)."
              ],
              "bestDecision": "Layer 7 (Application) • PDU: Data — DNS Failure",
              "why": "DNS operates at Layer 7."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #02: Network Cable Unplugged / NO-CARRIER",
              "translation": "تذكرة ٢: انطفاء لمبة المنفذ وظهور NO-CARRIER",
              "problem": "ethtool shows Link detected: no and NIC/Switch LEDs are completely dark.",
              "problemTranslation": "لا توجد إشارة كهربائية أو ضوئية نهائياً على المنفذ.",
              "diagnosisSteps": [
                "Check patch cable, RJ-45 connector, or SFP transceiver."
              ],
              "bestDecision": "Layer 1 (Physical) • PDU: Bits — Severed/Unplugged Cable",
              "why": "No physical carrier signal is always Layer 1."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #03: Local LAN Pings Work, External Subnets Fail",
              "translation": "تذكرة ٣: نجاح الاتصال داخل الشبكة المحلية وفشله خارجها",
              "problem": "ipconfig shows Default Gateway: 0.0.0.0. Same-subnet ping works; external 10.20.30.10 fails.",
              "problemTranslation": "البوابة الافتراضية مفقودة (0.0.0.0) فينجح الاتصال المحلي ويفشل الخارجي.",
              "diagnosisSteps": [
                "Same-subnet uses L2 Switch.",
                "Cross-subnet routing requires a L3 Default Gateway Router."
              ],
              "bestDecision": "Layer 3 (Network) • PDU: Packet — Missing Default Gateway",
              "why": "Routers route Packets between subnets at Layer 3."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #04: Ping & HTTP (80) Work, HTTPS (443) Refused",
              "translation": "تذكرة ٤: نجاح ping والمنفذ 80 ورفض المنفذ 443",
              "problem": "nc -zv 10.0.0.50 80 succeeds, but port 443 returns TCP Connection refused.",
              "problemTranslation": "جدار الحماية يحجب منفذ TCP رقم 443 فقط.",
              "diagnosisSteps": [
                "TCP/UDP Port numbers belong to Transport layer."
              ],
              "bestDecision": "Layer 4 (Transport) • PDU: Segment — Firewall Blocking TCP Port 443",
              "why": "Port filtering and TCP handshakes are Layer 4."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #05: Switch Port Logs 14,285 CRC / FCS Errors",
              "translation": "تذكرة ٥: ارتفاع أخطاء CRC / FCS على منفذ السويتش",
              "problem": "show interfaces Gi0/12 displays massive CRC input errors on Ethernet frames.",
              "problemTranslation": "أخطاء تحقق CRC في تذييل FCS للإطارات على السويتش.",
              "diagnosisSteps": [
                "CRC is verified against the Layer 2 FCS trailer (or duplex mismatch)."
              ],
              "bestDecision": "Layer 2 (Data Link) • PDU: Frame — FCS/CRC Corruption or Duplex Mismatch",
              "why": "Layer 2 frames carry the FCS CRC-32 error-detection trailer."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #06: Garbled Mainframe Text (EBCDIC vs UTF-8)",
              "translation": "تذكرة ٦: وصول البيانات سليمة لكنها رموز غير مفهومة",
              "problem": "Zero packet loss, but mainframe EBCDIC bytes fail Linux UTF-8 parser.",
              "problemTranslation": "اختلاف ترميز الأحرف بين EBCDIC وUTF-8.",
              "diagnosisSteps": [
                "Character translation/formatting is Presentation layer."
              ],
              "bestDecision": "Layer 6 (Presentation) • PDU: Data — Character Encoding Mismatch",
              "why": "Layer 6 handles translation, compression, and encryption."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #07: Broadcast Storm & MAC Flapping on Switch",
              "translation": "تذكرة ٧: عاصفة بث وتجمد الشبكة المحلية بعد توصيل كابل دائري",
              "problem": "Switch CPU hits 99% with MACFLAP_NOTIF between Gi0/1 and Gi0/2 because STP is disabled.",
              "problemTranslation": "توصيل منفذين ببعضهما دون تفعيل STP يسبب حلقة بث لا نهائية.",
              "diagnosisSteps": [
                "Enable Spanning Tree Protocol (STP) to block redundant L2 loops."
              ],
              "bestDecision": "Layer 2 (Data Link) • PDU: Frame — Switching Loop (STP Disabled)",
              "why": "Broadcast frames loop endlessly at Layer 2 without STP."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #08: RPC Database Sync Restarts from 0% (Checkpoint Lost)",
              "translation": "تذكرة ٨: فشل استئناف نقل قاعدة بيانات RPC من نقطة التحقق",
              "problem": "RPC Session ID dialog state lost and checkpoint token expired at 85%.",
              "problemTranslation": "انقطاع حالة الجلسة وفشل نقطة الاستئناف (Checkpoint).",
              "diagnosisSteps": [
                "RPC, Session ID, dialog state, and checkpoints identify Layer 5."
              ],
              "bestDecision": "Layer 5 (Session) • PDU: Data — Session Checkpoint & Dialog Failure",
              "why": "Layer 5 manages dialog control and sync checkpoints."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #09: Incomplete ARP Entry (00-00-00-00-00-00)",
              "translation": "تذكرة ٩: فشل اكتشاف عنوان MAC للبوابة عبر ARP",
              "problem": "arp -a shows 192.168.1.1 mapped to 00-00-00-00-00-00 invalid.",
              "problemTranslation": "الجهاز يعرف الـ IP لكنه يعجز عن معرفة عنوان MAC عبر ARP.",
              "diagnosisSteps": [
                "ARP resolves L3 IP → L2 MAC so Ethernet Frames can be built."
              ],
              "bestDecision": "Layer 2 (Data Link) • PDU: Frame — ARP Resolution Failure",
              "why": "ARP operates at Layer 2 on the local broadcast domain."
            },
            {
              "type": "scenario_walkthrough",
              "title": "Ticket #10: Legacy Hub Causes 4,821 Collisions",
              "translation": "تذكرة ١٠: تصادمات ضخمة بسبب استخدام Hub قديم",
              "problem": "12 PCs on a 10BASE-T multiport Hub suffer constant half-duplex CSMA/CD collisions.",
              "problemTranslation": "الموزّع Hub يكرر البتات لكل المنافذ في نطاق تصادم واحد.",
              "diagnosisSteps": [
                "Replace the Layer 1 Hub with a Layer 2 Switch (each port = own collision domain)."
              ],
              "bestDecision": "Layer 1 (Physical) • PDU: Bits — Shared Hub Collision Domain",
              "why": "Hubs are Layer 1 multiport repeaters with zero MAC/IP intelligence."
            }
          ]
        },
        {
          "id": "step-5",
          "title": "5. 1-Page OSI Rapid Reference Matrix",
          "translation": "٥. مصفوفة المراجعة السريعة لنموذج OSI",
          "objective": "Review the condensed 7-layer OSI cheat sheet for rapid recall.",
          "objectiveTranslation": "مراجعة مركّزة لجميع طبقات OSI ووحداتها وأجهزتها.",
          "blocks": [
            {
              "type": "cheat_sheet",
              "title": "OSI 7-Layer Rapid Matrix",
              "translation": "ملخص طبقات OSI السبع",
              "commands": [
                {
                  "cmd": "L7 Application → Data",
                  "desc": "HTTP/HTTPS, DNS, DHCP, SSH, FTP, SMTP, SNMP | WAF/NGFW"
                },
                {
                  "cmd": "L6 Presentation → Data",
                  "desc": "SSL/TLS, ASCII/UTF-8, JPEG/MPEG, GZIP | Encryption & Format"
                },
                {
                  "cmd": "L5 Session → Data",
                  "desc": "NetBIOS, RPC, SIP, PPTP | Dialog Control & Checkpoints"
                },
                {
                  "cmd": "L4 Transport → Segment / Datagram",
                  "desc": "TCP (Reliable) / UDP (Fast), Ports 0–65535 | Stateful FW"
                },
                {
                  "cmd": "L3 Network → Packet",
                  "desc": "IPv4/IPv6, ICMP (ping), OSPF/BGP | Routers & L3 Switches"
                },
                {
                  "cmd": "L2 Data Link → Frame (+ FCS)",
                  "desc": "Ethernet 802.3, MAC, ARP, VLAN 802.1Q, STP | Switches, NIC"
                },
                {
                  "cmd": "L1 Physical → Bits (1s & 0s)",
                  "desc": "Cat6, Fiber, RF, Voltage | Hubs, Repeaters, Cables"
                }
              ],
              "mistakesToAvoid": [
                "Calling Chrome/Outlook Layer 7 protocols instead of HTTP/SMTP.",
                "Confusing Hub (Layer 1) with Switch (Layer 2) or Router (Layer 3).",
                "Forgetting that Layer 2 is the ONLY layer adding both a Header AND a Trailer (FCS)."
              ],
              "nextSteps": [
                "Practice inspecting real HTTP/TCP/IP/Ethernet headers in Wireshark."
              ]
            }
          ]
        }
      ],
      "cheatSheet": {
        "summary": "Please Do Not Throw Sausage Pizza Away (L1→L7) | PDUs: Data (L7–5), Segment/Datagram (L4), Packet (L3), Frame (L2), Bits (L1).",
        "items": [
          {
            "label": "L7 Application",
            "value": "Data | HTTP, DNS, DHCP, SSH",
            "note": "User network protocols"
          },
          {
            "label": "L6 Presentation",
            "value": "Data | TLS/SSL, UTF-8, GZIP",
            "note": "Format, encrypt, compress"
          },
          {
            "label": "L5 Session",
            "value": "Data | NetBIOS, RPC, SIP",
            "note": "Dialogs & checkpoints"
          },
          {
            "label": "L4 Transport",
            "value": "Segment/Datagram | TCP, UDP",
            "note": "Ports 0–65535 & reliability"
          },
          {
            "label": "L3 Network",
            "value": "Packet | IP, ICMP, OSPF",
            "note": "Routers & logical IP"
          },
          {
            "label": "L2 Data Link",
            "value": "Frame (+FCS) | MAC, ARP, STP",
            "note": "Switches & NICs"
          },
          {
            "label": "L1 Physical",
            "value": "Bits | Cat6, Fiber, RF",
            "note": "Hubs & repeaters"
          }
        ]
      }
    },
    "lills-method-cubic-lab": {
      "schemaVersion": "1.0",
      "meta": {
        "id": "lills-method-cubic-lab",
        "sectionId": "mathematics",
        "sectionTitle": "Mathematics",
        "title": "Lill's Method (1867) — Interactive Cubic Equation Lab",
        "subtitle": "مختبر طريقة ليل الهندسية (1867) لحل المعادلات التكعيبية بيانياً عبر مسار السلحفاة والأشعة المتعامدة x = −tan(θ)",
        "mode": "SOURCE_STRICT",
        "language": "bilingual",
        "secondaryLanguage": "ar",
        "estimatedMinutes": 25,
        "tags": [
          "math",
          "cubic-equations",
          "lills-method",
          "geometry",
          "horner",
          "roots"
        ],
        "coverImage": "assets/img/lills-method-cubic-lab.webp"
      },
      "coverageChecklist": [
        {
          "sourceTopic": "Rule 1 (90° CCW Base Compass → ↑ ← ↓), Rule 2 (Positive With / Negative Opposite), Rule 3 (x = -tan(θ))",
          "coveredInStep": "step-1"
        },
        {
          "sourceTopic": "6-Step Guided Construction Walkthrough on Classic Cubic x³ - 6x² + 11x - 6 = 0",
          "coveredInStep": "step-2"
        },
        {
          "sourceTopic": "Exact Turtle Vertices P0..P4 & Orthogonal Ray Bounce Formulas Q0..Q3 (Horner Geometry)",
          "coveredInStep": "step-3"
        },
        {
          "sourceTopic": "All 5 Classic Learning Presets (Classic, Zero Constant, Repeated Root, Leading Coeff ≠ 1, Missing x²)",
          "coveredInStep": "step-4"
        },
        {
          "sourceTopic": "All 8 Challenge Mode Cubics & Real Roots Reference",
          "coveredInStep": "step-5"
        }
      ],
      "steps": [
        {
          "id": "step-1",
          "title": "1. The Three Rules of Lill's Method (1867)",
          "translation": "١. القواعد الثلاث لطريقة ليل الهندسية",
          "objective": "Learn how any cubic a·x³ + b·x² + c·x + d = 0 converts into a 4-segment right-angle turtle path and bouncing light ray.",
          "objectiveTranslation": "تعلّم كيف تتحول أي معادلة تكعيبية إلى مسار سلحفاة من 4 قطع وشعاع ينعكس بزاوية 90 درجة لإيجاد الجذور.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Turtle Compass, Sign Rule & Root Formula",
              "translation": "بوصلة السلحفاة وقاعدة الإشارة ومعادلة الجذر",
              "bodyHtml": "<p>Austrian engineer Eduard Lill (1867) discovered a pure geometric machine for finding real roots of polynomials:</p>",
              "translationHtml": "<p>ابتكر المهندس النمساوي إدوارد ليل (1867) طريقة هندسية بحتة لإيجاد الجذور الحقيقية لكثيرات الحدود عبر 3 قواعد بسيطة:</p>",
              "formulaHtml": "a · x³ + b · x² + c · x + d = 0   ⇒   x = −tan(θ)",
              "keyPoints": [
                "Rule 1 (90° CCW Turns): Base directions rotate counterclockwise for each coefficient: a → (Right), b ↑ (Up), c ← (Left), d ↓ (Down).",
                "Rule 2 (Coefficient Sign): Positive walks WITH the base direction (emerald green); Negative walks OPPOSITE (warm orange); Zero skips length while still rotating the compass!",
                "Rule 3 (Orthogonal Ray & Root): Launch a ray from START at angle θ, bouncing at strict 90° off each extended segment line. When it hits END, x = −tan(θ) is an exact real root!"
              ]
            },
            {
              "type": "interactive_svg",
              "title": "Classic Example: x³ − 6·x² + 11·x − 6 = 0 (Tap Segments)",
              "translation": "اضغط على أي قطعة أو على الشعاع لاستعراض خطوة البناء",
              "svgHtml": "<svg viewBox=\"0 0 660 240\" class=\"arch-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <g class=\"svg-zone\" data-hotspot=\"0\"><line x1=\"280\" y1=\"70\" x2=\"320\" y2=\"70\" stroke=\"#22C55E\" stroke-width=\"5\"/><text x=\"300\" y=\"55\" text-anchor=\"middle\" class=\"arrow-lbl\">a = +1 (→)</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"1\"><line x1=\"320\" y1=\"70\" x2=\"320\" y2=\"200\" stroke=\"#F97316\" stroke-width=\"5\"/><text x=\"366\" y=\"138\" text-anchor=\"middle\" class=\"arrow-lbl\">b = -6 (↓ opp ↑)</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"2\"><line x1=\"320\" y1=\"200\" x2=\"90\" y2=\"200\" stroke=\"#22C55E\" stroke-width=\"5\"/><text x=\"205\" y=\"222\" text-anchor=\"middle\" class=\"arrow-lbl\">c = +11 (←)</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"3\"><line x1=\"90\" y1=\"200\" x2=\"90\" y2=\"70\" stroke=\"#F97316\" stroke-width=\"5\"/><text x=\"48\" y=\"138\" text-anchor=\"middle\" class=\"arrow-lbl\">d = -6 (↑ opp ↓)</text></g>\n  <g class=\"svg-zone\" data-hotspot=\"4\"><polyline points=\"280,70 320,110 230,200 90,70\" fill=\"none\" stroke=\"#FACC15\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/><circle cx=\"280\" cy=\"70\" r=\"7\" fill=\"#38BDF8\"/><text x=\"242\" y=\"65\" class=\"arrow-lbl\">START</text><circle cx=\"90\" cy=\"70\" r=\"7\" fill=\"#F43F5E\"/><text x=\"90\" y=\"55\" text-anchor=\"middle\" class=\"arrow-lbl\">END</text><text x=\"495\" y=\"125\" text-anchor=\"middle\" class=\"zone-title\">θ = -45° ⇒ x = -tan(θ) = 1</text></g>\n</svg>",
              "hotspots": [
                {
                  "label": "Segment a = +1 (Right →)",
                  "detail": "Start at P0=(0,0). Base direction is Right (→). Since a=+1 > 0, walk 1 unit Right to P1=(1,0)."
                },
                {
                  "label": "Segment b = −6 (Opposite ↑ ⇒ Down ↓)",
                  "detail": "Turn 90° CCW to Up (↑). Since b=−6 < 0, walk 6 units OPPOSITE (Down) to P2=(1,−6)."
                },
                {
                  "label": "Segment c = +11 (Left ←)",
                  "detail": "Turn 90° CCW to Left (←). Since c=+11 > 0, walk 11 units Left to P3=(−10,−6)."
                },
                {
                  "label": "Segment d = −6 (Opposite ↓ ⇒ Up ↑)",
                  "detail": "Turn 90° CCW to Down (↓). Since d=−6 < 0, walk 6 units OPPOSITE (Up) to END P4=(−10,0)."
                },
                {
                  "label": "Golden Ray θ = −45° ⇒ Root x = 1",
                  "detail": "Shooting at θ = −45° bounces cleanly at 90° off x=1 and y=−6 and strikes END=(−10,0), proving x = −tan(−45°) = +1!"
                }
              ]
            }
          ]
        },
        {
          "id": "step-2",
          "title": "2. Step-by-Step Construction Walkthrough (6 Steps)",
          "translation": "٢. جولة البناء التفصيلية (6 خطوات)",
          "objective": "Follow the 6 tutorial stages from empty origin to hitting END with the golden ray.",
          "objectiveTranslation": "تتبّع خطوات البناء الست من نقطة البداية حتى إصابة نقطة النهاية بالشعاع.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "6 Guided Stages on x³ − 6·x² + 11·x − 6 = 0",
              "translation": "الخطوات الست على المثال الكلاسيكي",
              "bodyHtml": "<ol><li><strong>Stage 1:</strong> Anchor at START (0,0) and establish CCW compass (→ ↑ ← ↓).</li><li><strong>Stage 2:</strong> Walk <code>a = +1</code> Right (green).</li><li><strong>Stage 3:</strong> Base is Up, walk <code>b = −6</code> Down (orange).</li><li><strong>Stage 4:</strong> Base is Left, walk <code>c = +11</code> Left (green).</li><li><strong>Stage 5:</strong> Base is Down, walk <code>d = −6</code> Up (orange) to END.</li><li><strong>Stage 6:</strong> Aim ray at <code>θ = −45.0°</code> (<code>x = 1</code>), <code>θ = −63.4°</code> (<code>x = 2</code>), or <code>θ = −71.6°</code> (<code>x = 3</code>) — all 3 hit END!</li></ol>",
              "translationHtml": "<p>تنتج المعادلة التكعيبية <code>x³ − 6·x² + 11·x − 6 = 0</code> ثلاثة جذور حقيقية هي <code>1, 2, 3</code> تقابل ثلاث زوايا إطلاق مختلفة تضرب جميعها النقطة <code>END</code> بدقة.</p>",
              "keyPoints": [
                "Zero residual P(x) = 0 corresponds geometrically to Q3 landing exactly on P4 (END)."
              ]
            }
          ]
        },
        {
          "id": "step-3",
          "title": "3. Exact Coordinates & Horner's Method Proof",
          "translation": "٣. الإحداثيات الدقيقة وإثبات الارتباط بطريقة هورنر",
          "objective": "Verify mathematically why the orthogonal ray computes P(r) at the final bounce Q3.",
          "objectiveTranslation": "فهم البرهان الرياضي لسبب حساب الشعاع لقيمة كثيرة الحدود P(x) عند الانعكاس الأخير.",
          "blocks": [
            {
              "type": "concept_card",
              "title": "Turtle Vertices & Ray Bounce Coordinates",
              "translation": "إحداثيات رؤوس السلحفاة ونقاط انعكاس الشعاع",
              "bodyHtml": "<p>With <code>r = −tan(θ)</code>, each right triangle along the bouncing ray multiplies the previous leg by <code>r</code> and adds the next coefficient — which is literally <strong>Horner's nested evaluation</strong> <code>((a · r + b) · r + c) · r + d</code>!</p>",
              "translationHtml": "<p>بوضع <code>r = −tan(θ)</code> فإن كل مثلث قائم في مسار الشعاع يضرب الضلع السابق في <code>r</code> ويجمع المعامل التالي، وهو تمثيل هندسي مطابق تماماً لطريقة هورنر!</p>",
              "formulaHtml": "P0=(0,0), P1=(a,0), P2=(a,b), P3=(a−c,b), P4=(a−c, b−d)  |  Q3_y − P4_y = a·r³ + b·r² + c·r + d = P(r)",
              "keyPoints": [
                "Q0 = (0, 0)",
                "Q1 = (a, −a · r) on extended line x = a",
                "Q2 = (a + b · r + a · r², b) on extended line y = b",
                "Q3 = (a − c, b + c · r + b · r² + a · r³) on extended line x = a − c",
                "Distance from Q3 to END P4 = (a−c, b−d) equals |P(r)| — zero iff r is an exact root!"
              ]
            }
          ]
        },
        {
          "id": "step-4",
          "title": "4. Five Classic Learning Presets (Special Cases)",
          "translation": "٤. الحالات الخاصة الخمس في المختبر",
          "objective": "Explore zero constants, repeated triple roots, non-monic cubics, and missing x² terms.",
          "objectiveTranslation": "فحص الحالات الخاصة: الحد الثابت الصفري، الجذر المكرر، المعامل الرئيسي ≠ 1، وغياب حد x².",
          "blocks": [
            {
              "type": "concept_card",
              "title": "All 5 Special Cubic Presets",
              "translation": "النماذج التعليمية الخمسة",
              "bodyHtml": "<p>Testing edge cases reveals the full geometric elegance of Lill's Method:</p>",
              "translationHtml": "<p>تجربة الحالات الخاصة تكشف كيف تتعامل الطريقة مع المعاملات الصفرية والجذور المكررة:</p>",
              "keyPoints": [
                "1. Classic Example: x³ − 6·x² + 11·x − 6 = 0 → Roots: 1, 2, 3 (default θ = −45°).",
                "2. Zero Constant: x³ − 6·x² + 5·x = 0 (d=0) → END sits on P3, so horizontal ray θ = 0° gives root x = 0 alongside 1 and 5.",
                "3. Repeated Root: x³ − 6·x² + 12·x − 8 = 0 = (x − 2)³ → Only 1 real triple root x = 2 at θ = −63.4°.",
                "4. Leading Coeff ≠ 1: 2·x³ − 12·x² + 22·x − 12 = 0 → Scales the entire polygon by factor 2, keeping identical angles & roots 1, 2, 3!",
                "5. Missing x² Term: x³ − 7·x + 6 = 0 (b=0) → Segment b has zero length, yet compass still rotates 90° CCW! Roots: −3 (θ=+71.6°), 1, 2."
              ]
            }
          ]
        },
        {
          "id": "step-5",
          "title": "5. Challenge Mode Cubics & Reference Cheat Sheet",
          "translation": "٥. تحديات المعادلات التكعيبية الثمانية والبطاقة المرجعية",
          "objective": "Review the 8 challenge cubics and memorize the root-angle relationship.",
          "objectiveTranslation": "استعراض تحديات المعادلات التكعيبية الثمانية وتثبيت العلاقة بين الزاوية والجذر.",
          "blocks": [
            {
              "type": "cheat_sheet",
              "title": "Lill's Method 8 Challenge Cubics & Rules",
              "translation": "تحديات طريقة ليل الثمانية",
              "commands": [
                {
                  "cmd": "#1: x³ − 3·x² + 2·x = 0",
                  "desc": "Real Roots: 0, 1, 2"
                },
                {
                  "cmd": "#2: x³ − 6·x² + 11·x − 6 = 0",
                  "desc": "Real Roots: 1, 2, 3"
                },
                {
                  "cmd": "#3: x³ − 4·x = 0",
                  "desc": "Real Roots: −2, 0, 2"
                },
                {
                  "cmd": "#4: x³ − 2·x² − 5·x + 6 = 0",
                  "desc": "Real Roots: −2, 1, 3"
                },
                {
                  "cmd": "#5: x³ + 2·x² − 5·x − 6 = 0",
                  "desc": "Real Roots: −3, −1, 2"
                },
                {
                  "cmd": "#6: x³ − 4·x² + 5·x − 2 = 0",
                  "desc": "Real Roots: 1 (double), 2"
                },
                {
                  "cmd": "#7: 2·x³ − 6·x² + 4·x = 0",
                  "desc": "Real Roots: 0, 1, 2"
                },
                {
                  "cmd": "#8: x³ − x² − 4·x + 4 = 0",
                  "desc": "Real Roots: −2, 1, 2"
                }
              ],
              "mistakesToAvoid": [
                "Forgetting to rotate the compass 90° CCW even when a coefficient is 0 (missing term).",
                "Forgetting the minus sign in x = −tan(θ): negative angles (downward) give POSITIVE roots!"
              ],
              "nextSteps": [
                "Verify Beloch's Origami Fold connection: folding paper to align START and END solves any cubic via Lill's Method!"
              ]
            }
          ]
        }
      ],
      "cheatSheet": {
        "summary": "Lill's Method turns a·x³ + b·x² + c·x + d = 0 into a 90° CCW turtle walk (→ ↑ ← ↓); bouncing rays hitting END give real roots x = −tan(θ).",
        "items": [
          {
            "label": "Rule 1 (Compass)",
            "value": "→ ↑ ← ↓ (90° CCW)",
            "note": "Rotate every term even if coeff = 0"
          },
          {
            "label": "Rule 2 (Sign)",
            "value": "+ With | − Opposite",
            "note": "Green = positive, Orange = negative"
          },
          {
            "label": "Rule 3 (Root)",
            "value": "x = −tan(θ)",
            "note": "Downward θ < 0 ⇒ positive root x > 0"
          },
          {
            "label": "Residual Distance",
            "value": "Q3_y − P4_y = P(x)",
            "note": "Zero residual = exact hit on END"
          }
        ]
      }
    }
  }
};
