window.__LAB_DATA__ = {
  "schemaVersion": "1.0",
  "meta": {
    "id": "git-github-sync-lab",
    "sectionId": "git-github",
    "sectionTitle": "Git & GitHub",
    "title": "Git ↔ GitHub File Sync Mastery Lab",
    "subtitle": "مختبر عملي تفاعلي لإتقان مزامنة الملفات بين جهازك وموقع GitHub خطوة بخطوة (مصمم للهاتف والكمبيوتر)",
    "mode": "PRACTICAL_FROM_SCRATCH",
    "language": "bilingual",
    "secondaryLanguage": "ar",
    "estimatedMinutes": 30,
    "tags": [
      "git",
      "github",
      "cli",
      "sync",
      "workflow",
      "mobile-first"
    ],
    "coverImage": "assets/img/git-github-sync.webp"
  },
  "coverageChecklist": [
    {
      "sourceTopic": "4-Zone Architecture (Working Dir, Staging, Local Repo, GitHub)",
      "coveredInStep": "step-1"
    },
    {
      "sourceTopic": "Initial Git Identity & Repository Setup (config, init, status)",
      "coveredInStep": "step-2"
    },
    {
      "sourceTopic": "Local Snapshot Cycle (add, commit, log)",
      "coveredInStep": "step-3"
    },
    {
      "sourceTopic": "Connecting PC to GitHub & First Upload (branch -M, remote add, push -u)",
      "coveredInStep": "step-4"
    },
    {
      "sourceTopic": "Downloading & Syncing from GitHub (clone, pull, fetch) + .gitignore",
      "coveredInStep": "step-5"
    },
    {
      "sourceTopic": "Troubleshooting Sync Conflicts & Undoing Mistakes (restore, amend, pull)",
      "coveredInStep": "step-6"
    },
    {
      "sourceTopic": "Full Hands-On Daily Sync Mini-Lab & Reference Cheat Sheet",
      "coveredInStep": "step-7"
    }
  ],
  "steps": [
    {
      "id": "step-1",
      "title": "1. The 4-Zone Map: PC ↔ GitHub",
      "translation": "١. خريطة المناطق الأربع: كيف تنتقل ملفاتك بين الكمبيوتر وGitHub",
      "objective": "Understand the exact 4 stops a file passes through so every Git command makes instant sense.",
      "objectiveTranslation": "فهم المحطات الأربع التي تمر بها ملفاتك حتى تفهم معنى كل أمر بدون حفظ أعمى.",
      "blocks": [
        {
          "type": "concept_card",
          "title": "Why 3 Commands Instead of One Upload Button?",
          "translation": "لماذا نحتاج 3 أوامر بدلاً من زر رفع واحد؟",
          "bodyHtml": "<p>Think of <strong>Git</strong> as the local tracking engine inside your computer, and <strong>GitHub</strong> as the online cloud shelf where you publish and back up your work. Moving a file from your PC to GitHub goes through 3 deliberate steps: <strong>pick</strong> what you want (<code>add</code>), <strong>seal a snapshot</strong> with a note (<code>commit</code>), and <strong>upload</strong> to GitHub (<code>push</code>).</p>",
          "translationHtml": "<p>تخيّل <strong>Git</strong> كمحرك تتبع محلي داخل جهازك، بينما <strong>GitHub</strong> هو الرف السحابي على الإنترنت الذي تحفظ وتنشر عليه مشاريعك. لنقل ملفاتك من جهازك إلى GitHub تمر بـ 3 خطوات واعية: <strong>تختار</strong> الملفات الجاهزة (<code>add</code>)، ثم <strong>تحفظ لقطة رسمية</strong> برسالة توضيحية (<code>commit</code>)، ثم <strong>ترفعها</strong> إلى السحابة (<code>push</code>).</p>",
          "keyPoints": [
            "Working Directory: Your normal project folder on PC where you create and edit files. — مجلد المشروع العادي على جهازك.",
            "Staging Area: A preparation box holding only the files ready for the next save. — صندوق التجهيز للملفات المختارة.",
            "Local Repository (.git): Your private time-machine history stored on your PC. — أرشيف النسخ المحفوظة على جهازك.",
            "Remote Repository (GitHub): The online copy you push to and pull from. — النسخة السحابية على موقع GitHub."
          ]
        },
        {
          "type": "interactive_svg",
          "title": "Tap Each Zone to Inspect How Files Move",
          "translation": "اضغط على أي محطة في الرسم لاكتشاف دورها والأمر المرتبط بها",
          "svgHtml": "<svg viewBox=\"0 0 760 270\" class=\"arch-svg\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <marker id=\"arr-fwd\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"currentColor\"/>\n    </marker>\n  </defs>\n  <g class=\"svg-zone\" data-hotspot=\"0\">\n    <rect x=\"15\" y=\"45\" width=\"155\" height=\"125\" rx=\"14\" class=\"zone-box z-work\"/>\n    <text x=\"92\" y=\"84\" text-anchor=\"middle\" class=\"zone-icon\">💻</text>\n    <text x=\"92\" y=\"114\" text-anchor=\"middle\" class=\"zone-title\">Working Dir</text>\n    <text x=\"92\" y=\"136\" text-anchor=\"middle\" class=\"zone-sub\">ملفات جهازك</text>\n  </g>\n  <g class=\"svg-zone\" data-hotspot=\"1\">\n    <rect x=\"208\" y=\"45\" width=\"155\" height=\"125\" rx=\"14\" class=\"zone-box z-stage\"/>\n    <text x=\"285\" y=\"84\" text-anchor=\"middle\" class=\"zone-icon\">📦</text>\n    <text x=\"285\" y=\"114\" text-anchor=\"middle\" class=\"zone-title\">Staging Area</text>\n    <text x=\"285\" y=\"136\" text-anchor=\"middle\" class=\"zone-sub\">صندوق التجهيز</text>\n  </g>\n  <g class=\"svg-zone\" data-hotspot=\"2\">\n    <rect x=\"401\" y=\"45\" width=\"155\" height=\"125\" rx=\"14\" class=\"zone-box z-repo\"/>\n    <text x=\"478\" y=\"84\" text-anchor=\"middle\" class=\"zone-icon\">🗂️</text>\n    <text x=\"478\" y=\"114\" text-anchor=\"middle\" class=\"zone-title\">Local Repo</text>\n    <text x=\"478\" y=\"136\" text-anchor=\"middle\" class=\"zone-sub\">سجل النسخ (.git)</text>\n  </g>\n  <g class=\"svg-zone\" data-hotspot=\"3\">\n    <rect x=\"594\" y=\"45\" width=\"155\" height=\"125\" rx=\"14\" class=\"zone-box z-remote\"/>\n    <text x=\"671\" y=\"84\" text-anchor=\"middle\" class=\"zone-icon\">☁️</text>\n    <text x=\"671\" y=\"114\" text-anchor=\"middle\" class=\"zone-title\">GitHub Cloud</text>\n    <text x=\"671\" y=\"136\" text-anchor=\"middle\" class=\"zone-sub\">المستودع السحابي</text>\n  </g>\n  <line x1=\"170\" y1=\"95\" x2=\"205\" y2=\"95\" class=\"flow-arrow a-add\" marker-end=\"url(#arr-fwd)\"/>\n  <text x=\"188\" y=\"83\" text-anchor=\"middle\" class=\"arrow-lbl\">add</text>\n\n  <line x1=\"363\" y1=\"95\" x2=\"398\" y2=\"95\" class=\"flow-arrow a-commit\" marker-end=\"url(#arr-fwd)\"/>\n  <text x=\"380\" y=\"83\" text-anchor=\"middle\" class=\"arrow-lbl\">commit</text>\n\n  <line x1=\"556\" y1=\"95\" x2=\"591\" y2=\"95\" class=\"flow-arrow a-push\" marker-end=\"url(#arr-fwd)\"/>\n  <text x=\"573\" y=\"83\" text-anchor=\"middle\" class=\"arrow-lbl\">push</text>\n\n  <path d=\"M 671 175 L 671 225 L 92 225 L 92 175\" fill=\"none\" class=\"flow-arrow a-pull\" marker-end=\"url(#arr-fwd)\"/>\n  <rect x=\"305\" y=\"209\" width=\"150\" height=\"28\" rx=\"14\" class=\"pull-pill\"/>\n  <text x=\"380\" y=\"228\" text-anchor=\"middle\" class=\"arrow-lbl-inv\">git pull / clone</text>\n</svg>",
          "hotspots": [
            {
              "label": "💻 Working Directory (مجلد الجهاز)",
              "detail": "Where you freely edit HTML, JS, or project files. Changes here are NOT saved in Git history yet. Check anytime with: git status — هنا تعدّل ملفاتك بحرية قبل إضافتها للـ Git."
            },
            {
              "label": "📦 Staging Area (صندوق التجهيز)",
              "detail": "Holds files marked via 'git add'. Lets you pick specific files to commit while leaving unfinished files out. — صندوق التجهيز الذي تجمع فيه الملفات الجاهزة للحفظ."
            },
            {
              "label": "🗂️ Local Repo .git (المستودع المحلي)",
              "detail": "Permanent offline snapshots created via 'git commit -m \"...\"'. Even without internet, your full version history lives safely here. — سجل النسخ الدائم داخل جهازك."
            },
            {
              "label": "☁️ GitHub Remote (السحابة)",
              "detail": "Your online repository. Use 'git push' to send local commits up, and 'git pull' to bring online edits down to your PC. — مستودعك السحابي على موقع GitHub."
            }
          ]
        }
      ]
    },
    {
      "id": "step-2",
      "title": "2. First-Time Setup & Starting a Project",
      "translation": "٢. الإعداد لأول مرة وتهيئة مجلد المشروع على جهازك",
      "objective": "Configure your Git identity once, initialize a local folder, and read project status.",
      "objectiveTranslation": "تعريف هويتك في Git مرة واحدة، تحويل أي مجلد عادي لمستودع Git، وفحص حالته.",
      "blocks": [
        {
          "type": "concept_card",
          "title": "Setting Your Signature & Waking Up Git",
          "translation": "توقيعك الشخصي وتفعيل Git داخل المجلد",
          "bodyHtml": "<p>Before your first save, Git needs your name and email once per computer so GitHub knows who made each edit. Inside any project folder, running <code>git init</code> creates a hidden <code>.git</code> folder that starts tracking everything. Whenever you feel lost, <code>git status</code> is your compass.</p>",
          "translationHtml": "<p>قبل أول حفظ، يحتاج Git إلى اسمك وبريدك مرة واحدة فقط في الجهاز ليعرف GitHub صاحب التعديلات. وداخل أي مجلد مشروع على كمبيوترك، أمر <code>git init</code> ينشئ مجلد <code>.git</code> المخفي ويبدأ التتبع. ومتى شعرت بالتشتت، أمر <code>git status</code> هو بوصلتك الدائمة.</p>",
          "keyPoints": [
            "git config --global: Runs once per PC to save your name & email. — يُنفذ مرة واحدة في الجهاز.",
            "git init: Converts the current folder into a Git repository. — يحوّل المجلد الحالي إلى مستودع Git.",
            "git status: Safe read-only command showing modified, staged, and untracked files. — يفحص حالة الملفات بأمان دون تعديل أي شيء."
          ]
        },
        {
          "type": "guided_terminal",
          "title": "Task 2.1 — Set Your Git Name (One-Time Setup)",
          "translation": "مهمة ٢.١ — عرّف اسمك في Git (مرة واحدة في الجهاز)",
          "task": "Tell Git your global username (use \"Alex\" or any name inside quotes). Tap the quick-chips below on mobile or type directly.",
          "taskTranslation": "أخبر Git باسمك العام (اضغط الرقائق السريعة بالأسفل على الهاتف أو اكتب الأمر مباشرة).",
          "expectedCommand": "git config --global user.name \"Alex\"",
          "acceptedAliases": [
            "git config --global user.name 'Alex'",
            "regex:^git\\s+config\\s+--global\\s+user\\.name\\s+[\"']?.+[\"']?$"
          ],
          "chips": [
            "git",
            "config",
            "--global",
            "user.name",
            "\"Alex\""
          ],
          "simEffect": "config",
          "simulatedOutput": "✓ Global identity saved in ~/.gitconfig\n  user.name = Alex\n(Tip: Next you'd run git config --global user.email \"you@example.com\")",
          "explanation": "Every commit you push to GitHub will carry this author signature automatically. — سيُرفق هذا التوقيع تلقائياً بكل حفظ ترفعه لـ GitHub."
        },
        {
          "type": "guided_terminal",
          "title": "Task 2.2 — Initialize Your Local Folder",
          "translation": "مهمة ٢.٢ — تفعيل Git داخل مجلد المشروع",
          "task": "You are inside folder ~/my-website containing index.html. Turn it into a Git repository.",
          "taskTranslation": "أنت داخل المجلد ~/my-website وبداخله index.html. حوّله إلى مستودع Git الآن.",
          "expectedCommand": "git init",
          "acceptedAliases": [
            "git init ."
          ],
          "chips": [
            "git",
            "init"
          ],
          "simEffect": "init",
          "simulatedOutput": "Initialized empty Git repository in ~/my-website/.git/\n📁 Hidden .git tracking engine is now active!",
          "explanation": "Your folder is now tracked locally, though nothing is saved or uploaded yet. — أصبح مجلدك مراقَباً محلياً، لكن لم يُحفظ أو يُرفع شيء بعد."
        },
        {
          "type": "guided_terminal",
          "title": "Task 2.3 — Check What Git Sees",
          "translation": "مهمة ٢.٣ — افحص ما يراه Git حالياً",
          "task": "Inspect the current state of your files before taking any action.",
          "taskTranslation": "افحص حالة ملفاتك الحالية قبل تنفيذ أي خطوة.",
          "expectedCommand": "git status",
          "acceptedAliases": [
            "git status -s"
          ],
          "chips": [
            "git",
            "status"
          ],
          "simEffect": "status",
          "simulatedOutput": "On branch main\nNo commits yet\n\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\tindex.html\n\tstyle.css\n\nnothing added to commit but untracked files present",
          "explanation": "Untracked files means Git sees them in your folder, but they are not inside the Staging box yet. — ظهور الملفات كـ Untracked يعني أن Git يراها لكنها لم تدخل صندوق التجهيز بعد."
        }
      ]
    },
    {
      "id": "step-3",
      "title": "3. The Daily Local Save: Stage & Commit",
      "translation": "٣. الحفظ المحلي اليومي: التجهيز (add) ثم الالتقاط (commit)",
      "objective": "Move modified PC files into Staging, seal a clean Commit snapshot, and view history.",
      "objectiveTranslation": "نقل الملفات المعدّلة لصندوق التجهيز، حفظ نسخة رسمية برسالة واضحة، واستعراض السجل.",
      "blocks": [
        {
          "type": "concept_card",
          "title": "Stage First, Seal Second",
          "translation": "جهّز أولاً، ثم اختم النسخة",
          "bodyHtml": "<p>Use <code>git add filename</code> to stage one specific file, or <code>git add .</code> to stage every new and edited file in the folder. Then run <code>git commit -m \"clear message\"</code> to permanently record that snapshot in your local history. Good messages describe <em>what</em> changed (e.g., <code>\"Add dark mode toggle\"</code>).</p>",
          "translationHtml": "<p>استخدم <code>git add filename</code> لاختيار ملف واحد، أو <code>git add .</code> لإدخال كل الملفات الجديدة والمعدّلة دفعة واحدة. بعدها نفّذ <code>git commit -m \"رسالة واضحة\"</code> لتثبيت اللقطة في سجل جهازك. الرسالة الجيدة تصف التعديل باختصار مثل <code>\"Add navbar\"</code>.</p>",
          "keyPoints": [
            "git add . : Stages all modified/new files in the current folder. — يجهز كل التعديلات في المجلد.",
            "git commit -m \"...\" : Saves a permanent checkpoint on your PC. — يختم نقطة حفظ محلية.",
            "git log --oneline : Displays a compact list of all saved checkpoints. — يعرض سجل النسخ بسطر لكل نسخة."
          ]
        },
        {
          "type": "guided_terminal",
          "title": "Task 3.1 — Stage All Project Files",
          "translation": "مهمة ٣.١ — أدخل جميع الملفات إلى صندوق التجهيز",
          "task": "Stage both index.html and style.css at once using the dot shortcut.",
          "taskTranslation": "أضف ملفي index.html و style.css معاً إلى Staging باستخدام اختصار النقطة.",
          "expectedCommand": "git add .",
          "acceptedAliases": [
            "git add -A",
            "git add --all",
            "git add index.html style.css"
          ],
          "chips": [
            "git",
            "add",
            "."
          ],
          "simEffect": "stage",
          "simulatedOutput": "✓ Staged: index.html\n✓ Staged: style.css\n📦 Both files moved from Working Dir → Staging Area!",
          "explanation": "Watch the top pipeline animation! Your files are now boxed and ready to be sealed. — لاحظ حركة الملفات في الشريط العلوي! ملفاتك الآن داخل صندوق التجهيز."
        },
        {
          "type": "guided_terminal",
          "title": "Task 3.2 — Create Your First Commit",
          "translation": "مهمة ٣.٢ — احفظ أول نسخة رسمية (Commit)",
          "task": "Seal the staged files with the message \"Initial website files\".",
          "taskTranslation": "اختم الملفات المجهزة برسالة \"Initial website files\".",
          "expectedCommand": "git commit -m \"Initial website files\"",
          "acceptedAliases": [
            "git commit -m 'Initial website files'",
            "regex:^git\\s+commit\\s+-m\\s+[\"'].+[\"']$"
          ],
          "chips": [
            "git",
            "commit",
            "-m",
            "\"Initial website files\""
          ],
          "simEffect": "commit",
          "simulatedOutput": "[main (root-commit) a1b2c3d] Initial website files\n 2 files changed, 48 insertions(+)\n create mode 100644 index.html\n create mode 100644 style.css",
          "explanation": "Commit a1b2c3d is now locked safely in your local .git repository! — النسخة a1b2c3d أصبحت محفوظة بأمان داخل المستودع المحلي."
        },
        {
          "type": "guided_terminal",
          "title": "Task 3.3 — Inspect Your History",
          "translation": "مهمة ٣.٣ — استعرض سجل النسخ المحفوظة",
          "task": "View your commit history in compact one-line format.",
          "taskTranslation": "اعرض سجل الحفظ بشكل مختصر (سطر لكل نسخة).",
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
          "simulatedOutput": "a1b2c3d (HEAD -> main) Initial website files",
          "explanation": "HEAD -> main shows which snapshot your folder is currently standing on. — يشير HEAD -> main إلى النسخة الحالية التي تقف عليها الآن."
        }
      ]
    },
    {
      "id": "step-4",
      "title": "4. Connect PC to GitHub & Push Files Up",
      "translation": "٤. ربط جهازك بـ GitHub ورفع الملفات للسحابة",
      "objective": "Name the main branch, link your GitHub URL as 'origin', and push your commits online.",
      "objectiveTranslation": "تسمية الفرع الرئيسي main، ربط رابط مستودع GitHub باسم origin، ورفع الملفات لأول مرة.",
      "blocks": [
        {
          "type": "concept_card",
          "title": "Bridging Your Computer to GitHub.com",
          "translation": "بناء الجسر بين الكمبيوتر وموقع GitHub",
          "bodyHtml": "<p>After creating an empty repository on GitHub.com, GitHub gives you a URL like <code>https://github.com/user/my-website.git</code>. Instead of typing that long link every day, we save it under the nickname <strong>origin</strong> using <code>git remote add origin &lt;URL&gt;</code>. On the very first upload, adding <code>-u</code> links local <code>main</code> to GitHub's <code>main</code> so future uploads only need <code>git push</code>.</p>",
          "translationHtml": "<p>بعد إنشاء مستودع فارغ على موقع GitHub، يعطيك رابطاً مثل <code>https://github.com/user/my-website.git</code>. بدلاً من كتابة الرابط الطويل كل يوم، نحفظه بالاسم المختصر <strong>origin</strong> عبر <code>git remote add origin</code>. وفي أول رفع فقط نضيف <code>-u</code> لربط الفرعين، وبعدها يكفيك كتابة <code>git push</code> فقط في الأيام القادمة!</p>",
          "keyPoints": [
            "git branch -M main : Ensures your primary branch is named 'main' (GitHub standard). — توحيد اسم الفرع الرئيسي إلى main.",
            "git remote add origin <URL> : Saves your GitHub link under the alias 'origin'. — حفظ رابط GitHub باسم origin.",
            "git push -u origin main : First upload + remembers the target for future plain 'git push'. — أول رفع مع حفظ الربط للمرات القادمة."
          ]
        },
        {
          "type": "guided_terminal",
          "title": "Task 4.1 — Standardize Branch Name to main",
          "translation": "مهمة ٤.١ — ضبط اسم الفرع الرئيسي إلى main",
          "task": "Rename your current branch to main.",
          "taskTranslation": "أعد تسمية الفرع الحالي إلى main ليتطابق مع معيار GitHub.",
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
          "simulatedOutput": "✓ Active branch set to 'main'",
          "explanation": "Older Git setups sometimes default to 'master'; -M main guarantees smooth sync with GitHub. — يضمن التوافق التام مع الفرع الافتراضي في GitHub."
        },
        {
          "type": "guided_terminal",
          "title": "Task 4.2 — Link Your GitHub Repository URL",
          "translation": "مهمة ٤.٢ — ربط مجلدك برابط مستودع GitHub",
          "task": "Add the remote named origin pointing to https://github.com/alex/my-website.git",
          "taskTranslation": "أضف الرابط السحابي باسم origin للمستودع https://github.com/alex/my-website.git",
          "expectedCommand": "git remote add origin https://github.com/alex/my-website.git",
          "acceptedAliases": [
            "regex:^git\\s+remote\\s+add\\s+origin\\s+https://github\\.com/.+\\.git$"
          ],
          "chips": [
            "git",
            "remote",
            "add",
            "origin",
            "https://github.com/alex/my-website.git"
          ],
          "simEffect": "remote",
          "simulatedOutput": "✓ Remote 'origin' linked → https://github.com/alex/my-website.git\n(Verify anytime with: git remote -v)",
          "explanation": "You only run 'git remote add' once per project! — هذا الأمر يُنفّذ مرة واحدة فقط لكل مشروع."
        },
        {
          "type": "guided_terminal",
          "title": "Task 4.3 — Upload Your Commits to GitHub!",
          "translation": "مهمة ٤.٣ — ارفع ملفاتك الآن إلى GitHub!",
          "task": "Push your local main branch to origin and set upstream (-u).",
          "taskTranslation": "ارفع فرع main إلى origin مع تفعيل الربط الدائم (-u).",
          "expectedCommand": "git push -u origin main",
          "acceptedAliases": [
            "git push --set-upstream origin main",
            "git push origin main"
          ],
          "chips": [
            "git",
            "push",
            "-u",
            "origin",
            "main"
          ],
          "simEffect": "push",
          "simulatedOutput": "Enumerating objects: 4, done.\nWriting objects: 100% (4/4), 1.42 KiB | 1.42 MiB/s, done.\nTo https://github.com/alex/my-website.git\n * [new branch]      main -> main\n🚀 Your files are now LIVE on GitHub!",
          "explanation": "Next time you edit files, just do: git add . → git commit -m \"msg\" → git push. — في المرات القادمة يكفيك git push فقط!"
        }
      ]
    },
    {
      "id": "step-5",
      "title": "5. Pulling from GitHub, Cloning & .gitignore",
      "translation": "٥. سحب التعديلات من GitHub، استنساخ المشاريع، وملف .gitignore",
      "objective": "Bring remote projects and edits down to your PC, and block private/heavy files from uploading.",
      "objectiveTranslation": "تنزيل المشاريع أو التعديلات من GitHub لجهازك، ومنع رفع الملفات الحساسة أو الضخمة.",
      "blocks": [
        {
          "type": "concept_card",
          "title": "GitHub → PC Direction & Keeping Junk Out",
          "translation": "الاتجاه المعاكس (من GitHub للكمبيوتر) وحماية خصوصية ملفاتك",
          "bodyHtml": "<p>When starting on a new computer or grabbing an existing GitHub repo, use <code>git clone &lt;URL&gt;</code> once — it downloads all files, history, and automatically configures <code>origin</code>. Later, if you edited a file directly on GitHub.com (or from another PC), run <code>git pull</code> to download and merge those updates into your local folder. Use a <code>.gitignore</code> file to tell Git which files (like passwords <code>.env</code> or huge <code>node_modules/</code>) must NEVER leave your PC.</p>",
          "translationHtml": "<p>إذا كان المشروع موجوداً أصلاً على GitHub وتريد تنزيله لجهازك أول مرة، استخدم <code>git clone</code> (ينزّل الملفات ويربط origin تلقائياً). أما إذا عدّلت ملفاً من موقع GitHub مباشرة أو من جهاز آخر، فاستخدم <code>git pull</code> لسحب التحديثات لمجلدك. وملف <code>.gitignore</code> يمنع رفع الملفات السرية مثل <code>.env</code> أو المجلدات الضخمة مثل <code>node_modules/</code>.</p>",
          "keyPoints": [
            "git clone <URL> : Downloads an entire repo to your PC (run once). — استنساخ مشروع كامل لجهازك.",
            "git pull : Downloads AND merges latest GitHub updates into your folder. — سحب ودمج أحدث تعديلات GitHub.",
            "git fetch : Downloads updates to inspect safely WITHOUT changing your working files yet. — جلب التحديثات للمعاينة فقط دون دمج.",
            ".gitignore : Plain text list of filenames/patterns Git will completely ignore. — قائمة الملفات الممنوع رفعها."
          ]
        },
        {
          "type": "guided_terminal",
          "title": "Task 5.1 — Clone a Repo to a New Computer",
          "translation": "مهمة ٥.١ — استنساخ مستودع من GitHub لجهازك",
          "task": "Download the project https://github.com/alex/my-website.git to your computer.",
          "taskTranslation": "نزّل المستودع https://github.com/alex/my-website.git إلى جهازك بأمر واحد.",
          "expectedCommand": "git clone https://github.com/alex/my-website.git",
          "acceptedAliases": [
            "regex:^git\\s+clone\\s+https://github\\.com/.+$"
          ],
          "chips": [
            "git",
            "clone",
            "https://github.com/alex/my-website.git"
          ],
          "simEffect": "pull",
          "simulatedOutput": "Cloning into 'my-website'...\nReceiving objects: 100% (12/12), done.\n✓ Folder 'my-website/' created with full history & origin pre-linked!",
          "explanation": "After cloning, remember to enter the folder with 'cd my-website' before running other git commands. — بعد الاستنساخ لا تنسَ الدخول للمجلد بأمر cd."
        },
        {
          "type": "guided_terminal",
          "title": "Task 5.2 — Pull Edits Made on GitHub Website",
          "translation": "مهمة ٥.٢ — سحب تعديل أجريته على موقع GitHub",
          "task": "You edited README.md directly on GitHub.com. Sync your local PC folder with those cloud changes.",
          "taskTranslation": "عدّلت ملف README.md مباشرة من موقع GitHub. اسحب التعديل الآن لمجلدك المحلي.",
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
          "simulatedOutput": "Updating a1b2c3d..f9e8d7c\nFast-forward\n README.md | 6 ++++++\n 1 file changed, 6 insertions(+)\n☁️ → 💻 Local folder is now 100% synced with GitHub!",
          "explanation": "Golden habit: always run 'git pull' before starting work if you edit from multiple devices! — عادة ذهبية: نفّذ git pull قبل بدء العمل إذا كنت تعمل من أكثر من جهاز."
        },
        {
          "type": "code_sandbox",
          "title": "Interactive .gitignore Filter Lab",
          "translation": "مختبر .gitignore التفاعلي — شاهد أي الملفات ستُرفع وأيها ستُحجب",
          "language": "gitignore",
          "starterCode": "# Block secret keys & logs\n.env\n*.log\n# Try adding node_modules/ below!",
          "experimentPrompt": "أضف السطر node_modules/ أو احذف .env وشاهد فوراً ما الذي سيُرفع إلى GitHub وما الذي سيبقى محجوباً على جهازك!",
          "solutionCode": "# Block secret keys, logs & dependencies\n.env\n*.log\nnode_modules/\n.DS_Store",
          "livePreview": true
        }
      ]
    },
    {
      "id": "step-6",
      "title": "6. Real-World Errors & Safe Undo Moves",
      "translation": "٦. حل أشهر أخطاء المزامنة والتراجع الآمن عن الأخطاء",
      "objective": "Diagnose rejected pushes, safely unstage or undo edits, and fix commit messages without panic.",
      "objectiveTranslation": "تشخيص رفض الرفع (Push Rejected)، التراجع الآمن عن التعديلات، وتصحيح رسائل الحفظ بدون قلق.",
      "blocks": [
        {
          "type": "scenario_walkthrough",
          "title": "Scenario A: \"! [rejected] main -> main (fetch first)\"",
          "translation": "سيناريو أ: حاولت تنفيذ git push فرفض GitHub الرفع!",
          "problem": "You updated index.html on your PC, committed it, and ran 'git push'. GitHub blocked you with: error: failed to push some refs — Updates were rejected because the remote contains work that you do not have locally.",
          "problemTranslation": "عدّلت index.html على جهازك وحفظته، وعند تنفيذ git push رفض GitHub الرفع لأن النسخة السحابية تحتوي تعديلاً غير موجود عندك (مثلاً تعديل README من الموقع).",
          "diagnosisSteps": [
            "Don't panic and NEVER use 'git push --force' unless you intentionally want to erase cloud history. — لا تستخدم --force أبداً حتى لا تمسح تعديلات السحابة.",
            "Pull the remote changes first: run 'git pull origin main' (or 'git pull --rebase origin main' for cleaner history). — اسحب التعديلات السحابية أولاً.",
            "If two different lines were edited, Git merges them automatically. If the exact same line was edited, pick the line you want in the file, then run 'git add .' and 'git commit'. — يدمج Git التعديلات تلقائياً ما لم تتعارض في نفس السطر.",
            "Now push again: 'git push' succeeds cleanly! — أعد الرفع وسينجح فوراً."
          ],
          "bestDecision": "Run git pull origin main → verify merge → git push",
          "why": "GitHub protects you from accidentally overwriting newer online commits. Pulling first merges both worlds safely. — يحميك GitHub من حذف تعديلات سابقة بالخطأ، لذا السحب أولاً يجمع العملين بأمان."
        },
        {
          "type": "scenario_walkthrough",
          "title": "Scenario B: Oops! Wrong File Staged or Typo in Commit Message",
          "translation": "سيناريو ب: أضفت ملفاً بالخطأ أو أخطأت في رسالة آخر commit",
          "problem": "Before pushing to GitHub, you realize you ran 'git add secret.txt' by mistake, OR you made a typo in your last commit message.",
          "problemTranslation": "قبل الرفع، اكتشفت أنك أدخلت ملفاً خاطئاً لصندوق التجهيز، أو كتبت رسالة commit غير واضحة.",
          "diagnosisSteps": [
            "To remove a file from Staging WITHOUT deleting the file from your PC: git restore --staged secret.txt",
            "To discard messy unsaved edits inside a file and revert to the last commit: git restore index.html",
            "To rewrite the last commit message (before pushing): git commit --amend -m \"Better message\""
          ],
          "bestDecision": "Use 'git restore --staged' to unbox safely, or 'git commit --amend' to polish the last message.",
          "why": "Everything before 'git push' is completely local and effortless to tidy up! — كل ما قبل الرفع محلي بالكامل ويمكن تعديله وتنظيفه بسهولة تامة."
        },
        {
          "type": "guided_terminal",
          "title": "Task 6.1 — Rescue a Wrongly Staged File",
          "translation": "مهمة ٦.١ — أخرج ملف secret.txt من صندوق التجهيز دون حذفه",
          "task": "Unstage secret.txt safely so it stays on your PC but won't be committed.",
          "taskTranslation": "أخرج secret.txt من الـ Staging بأمان بحيث يبقى على جهازك ولا يُرفع.",
          "expectedCommand": "git restore --staged secret.txt",
          "acceptedAliases": [
            "git reset HEAD secret.txt",
            "git reset secret.txt"
          ],
          "chips": [
            "git",
            "restore",
            "--staged",
            "secret.txt"
          ],
          "simEffect": "unstage",
          "simulatedOutput": "✓ secret.txt removed from Staging Area (file preserved safely on your PC).",
          "explanation": "Your file is untouched on disk, just taken out of the shipping box! — الملف سليم تماماً على جهازك، فقط أخرجناه من صندوق التجهيز."
        }
      ]
    },
    {
      "id": "step-7",
      "title": "7. Live PC ↔ GitHub Virtual Simulator & Cheat Sheet",
      "translation": "٧. المحاكي الافتراضي الشامل (PC ↔ GitHub) والبطاقة المرجعية",
      "objective": "Complete a full real-world sync mission inside the live virtual environment and bookmark the quick cheat sheet.",
      "objectiveTranslation": "نفّذ مهمة مزامنة حقيقية كاملة داخل المحاكي الافتراضي التفاعلي، واحتفظ بالبطاقة المرجعية السريعة.",
      "blocks": [
        {
          "type": "virtual_workbench",
          "title": "Interactive PC ↔ GitHub Sync Workbench",
          "translation": "بيئة المحاكاة التفاعلية المباشرة (كمبيوترك ↔ موقع GitHub)",
          "mission": "أكمل المهام الأربع العملية: (1) عدّل أو أنشئ ملفاً على جهازك، (2) جهّزه واحفظه محلياً (add + commit)، (3) جرّب تعديل ملف من GitHub ثم سحبه (pull)، (4) ارفع كل شيء إلى GitHub (push) لتصل لمزامنة 100%!"
        },
        {
          "type": "external_lab",
          "provider": "Learn Git Branching",
          "title": "Visual Git Branching Playground",
          "url": "https://learngitbranching.js.org/",
          "embedUrl": "https://learngitbranching.js.org/",
          "prompt": "بعد إتقان المزامنة الأساسية هنا، جرّب هذا المختبر البصري المفتوح للتعمق في الفروع (Branches) والدمج (Merge)."
        },
        {
          "type": "cheat_sheet",
          "title": "Daily Git ↔ GitHub Pocket Cheat Sheet",
          "translation": "البطاقة المرجعية السريعة للمزامنة اليومية",
          "commands": [
            {
              "cmd": "git status",
              "desc": "Check current changes & branch (your daily compass) — فحص الحالة"
            },
            {
              "cmd": "git add .",
              "desc": "Stage all modified & new files — تجهيز كل الملفات"
            },
            {
              "cmd": "git commit -m \"msg\"",
              "desc": "Save local snapshot with message — حفظ نسخة محلية"
            },
            {
              "cmd": "git push",
              "desc": "Upload local commits to GitHub — رفع النسخ لـ GitHub"
            },
            {
              "cmd": "git pull",
              "desc": "Download & merge latest GitHub changes — سحب تحديثات GitHub"
            },
            {
              "cmd": "git clone <url>",
              "desc": "Download a GitHub repo for the first time — استنساخ مستودع"
            },
            {
              "cmd": "git restore --staged <file>",
              "desc": "Remove file from Staging safely — إخراج ملف من التجهيز"
            },
            {
              "cmd": "git log --oneline",
              "desc": "Compact commit history — عرض سجل النسخ"
            }
          ],
          "mistakesToAvoid": [
            "Running 'git push' without running 'git add' and 'git commit' first. — محاولة الرفع قبل التجهيز والحفظ.",
            "Forgetting 'git pull' after editing files directly on GitHub.com. — نسيان السحب بعد التعديل من الموقع.",
            "Uploading .env passwords or giant node_modules folders (always add .gitignore!). — رفع كلمات السر أو مجلدات ضخمة.",
            "Using 'git push --force' on shared/synced repos without understanding it overwrites history. — استخدام force بالخطأ."
          ],
          "nextSteps": [
            "Create a free test repo on GitHub.com and practice the 3-step loop (add → commit → push).",
            "Enable GitHub Pages in Repo Settings → Pages to publish your static labs live.",
            "Next Lab Idea: Git Branches & Pull Requests for safe feature experiments."
          ]
        }
      ]
    }
  ],
  "cheatSheet": {
    "summary": "The golden 3-command upload loop is: git add . → git commit -m \"message\" → git push. Always run git pull before working if changes were made online.",
    "items": [
      {
        "label": "Setup Identity",
        "value": "git config --global user.name \"Name\"",
        "note": "Run once per PC"
      },
      {
        "label": "Start Repo",
        "value": "git init",
        "note": "Turns local folder into a Git repo"
      },
      {
        "label": "Check Status",
        "value": "git status",
        "note": "Safe check anytime"
      },
      {
        "label": "Stage All",
        "value": "git add .",
        "note": "Move edits into Staging box"
      },
      {
        "label": "Commit Snapshot",
        "value": "git commit -m \"message\"",
        "note": "Save checkpoint locally"
      },
      {
        "label": "Link GitHub",
        "value": "git remote add origin <URL>",
        "note": "Run once per project"
      },
      {
        "label": "First Push",
        "value": "git push -u origin main",
        "note": "Links & uploads to GitHub"
      },
      {
        "label": "Daily Push",
        "value": "git push",
        "note": "Upload new commits"
      },
      {
        "label": "Sync Down",
        "value": "git pull",
        "note": "Fetch + merge remote edits"
      },
      {
        "label": "Download Repo",
        "value": "git clone <URL>",
        "note": "Copy existing GitHub project to PC"
      },
      {
        "label": "Unstage Safely",
        "value": "git restore --staged <file>",
        "note": "Keeps file intact on PC"
      }
    ]
  }
};
