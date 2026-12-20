// Git <-> GitHub Sync Pro Workbench Engine (v2)
(() => {
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  let theme = localStorage.getItem('platform_theme') || 'dark';
  let lang = localStorage.getItem('platform_lang') || 'bilingual';
  let guideOpen = window.innerWidth >= 1120;
  let missionsVisible = true;
  let activeGuideIdx = 0;
  let activeMissionIdx = 0;
  let completedMissions = new Set();
  let hintOpen = false;

  // ---------------- STUDY GUIDE (7 CONCISE BILINGUAL LESSONS) ----------------
  const GUIDE_LESSONS = [
    {
      title: '1. The 4-Zone Map',
      ar: '١. خريطة المناطق الأربع',
      body: 'Every file travels across 4 stops: Working Dir (your PC folder) → Staging Area (selection box) → Local Repo (.git snapshots) → GitHub Cloud (origin).',
      bodyAr: 'تمر ملفاتك بـ 4 محطات: مجلد جهازك ← صندوق التجهيز ← المستودع المحلي (.git) ← سحابة GitHub (origin).',
      code: 'PC Files --(git add)--> Staging --(git commit)--> Local Repo --(git push)--> GitHub',
      action: { tab: 'ide', mission: 0, file: 'index.html' }
    },
    {
      title: '2. Wake Up Git & Compass',
      ar: '٢. تفعيل Git وبوصلة status',
      body: 'Run git init once inside a local folder to create the hidden .git engine. Use git status anytime to safely inspect untracked, modified, and staged files.',
      bodyAr: 'أمر git init يُنفذ مرة واحدة لتحويل مجلدك إلى مستودع Git، وأمر git status يفحص الحالة بأمان في أي وقت.',
      code: 'git init\ngit status',
      action: { tab: 'ide', mission: 0, file: 'index.html' }
    },
    {
      title: '3. Stage & Commit Snapshots',
      ar: '٣. التجهيز والحفظ المحلي',
      body: 'Move chosen files into Staging with git add . (or git add <file>), then seal an offline checkpoint with git commit -m "clear message".',
      bodyAr: 'أدخل التعديلات لصندوق التجهيز عبر git add . ثم اختم نسخة دائمة برسالة واضحة عبر git commit -m.',
      code: 'git add .\ngit commit -m "Initial website"',
      action: { tab: 'ide', mission: 2, file: 'index.html' }
    },
    {
      title: '4. Link GitHub & First Push',
      ar: '٤. ربط GitHub والرفع الأول',
      body: 'Standardize branch name with git branch -M main, save your GitHub link as origin, and push with -u so future uploads only need plain git push.',
      bodyAr: 'اضبط الفرع لـ main، اربط رابط GitHub باسم origin، وارفع أول مرة بـ -u لتكتفي لاحقاً بـ git push فقط.',
      code: 'git branch -M main\ngit remote add origin https://github.com/alex/my-website.git\ngit push -u origin main',
      action: { tab: 'ide', mission: 4, file: 'README.md' }
    },
    {
      title: '5. Pull Online Edits & Rejected Push',
      ar: '٥. سحب تعديلات الموقع وحل رفض الرفع',
      body: 'If you edit README.md directly on GitHub.com, GitHub blocks git push (! [rejected] fetch first) to protect cloud history. Run git pull first, then git push!',
      bodyAr: 'عند تعديل ملف من موقع GitHub مباشرة، سيرفض GitHub أمر push لحماية النسخة السحابية. اسحب أولاً بـ git pull ثم ارفع!',
      code: 'git pull origin main\ngit push',
      action: { tab: 'ide', mission: 6, file: 'README.md' }
    },
    {
      title: '6. .gitignore Shield & Safe Undo',
      ar: '٦. درع .gitignore والتراجع الآمن',
      body: 'List .env and node_modules/ inside .gitignore so secrets never upload. If you stage a file by mistake, unbox it safely with git restore --staged <file>.',
      bodyAr: 'أضف .env وnode_modules/ في .gitignore لحماية أسرارك، وإذا جهّزت ملفاً بالخطأ أخرجه بأمان عبر git restore --staged.',
      code: 'git restore --staged .env',
      action: { tab: 'gitignore', mission: 7, file: '.gitignore' }
    },
    {
      title: '7. Classify & Diagnose Like a Pro',
      ar: '٧. التثبيت العملي وتشخيص الأعطال',
      body: 'Lock in muscle memory using Tab 2 (16-item 4-Zone Mapper) and Tab 3 (6 Real-World Git Error Tickets).',
      bodyAr: 'ثبّت الفهم العملي بتجربة تبويب تصنيف الأوامر (16 عنصراً) وتبويب تذاكر الأعطال الواقعية (6 سيناريوهات).',
      code: '# Golden Daily Loop:\ngit pull -> edit -> git add . -> git commit -m "msg" -> git push',
      action: { tab: 'tickets', mission: 7 }
    }
  ];

  // ---------------- 8 GUIDED PRACTICAL MISSIONS ----------------
  const MISSIONS = [
    { id: 1, title: 'Initialize Local Repo', ar: 'تهيئة المستودع المحلي', desc: 'Run `git init` in the terminal to activate hidden .git tracking.', arDesc: 'نفّذ الأمر git init في الطرفية لتفعيل تتبع Git داخل المجلد.', hint: 'Tap the "git init" chip below the terminal or type: git init' },
    { id: 2, title: 'Inspect with Compass', ar: 'فحص الحالة بالبوصلة', desc: 'Run `git status` to inspect untracked PC files.', arDesc: 'نفّذ الأمر git status لرؤية الملفات الجديدة في جهازك.', hint: 'Run: git status' },
    { id: 3, title: 'Stage All Project Files', ar: 'تجهيز الملفات (Staging)', desc: 'Move your non-ignored PC files into Staging using `git add .`.', arDesc: 'أدخل ملفات المشروع إلى صندوق التجهيز عبر git add .', hint: 'Notice .env stays safely ignored! Run: git add .' },
    { id: 4, title: 'Create First Commit', ar: 'حفظ أول لقطة محلية', desc: 'Seal your staged files with `git commit -m "Initial commit"`.', arDesc: 'اختم النسخة المحلية برسالة عبر git commit -m "Initial commit".', hint: 'Run: git commit -m "Initial commit"' },
    { id: 5, title: 'Link GitHub Remote', ar: 'ربط رابط GitHub', desc: 'Attach origin with `git remote add origin https://github.com/alex/my-website.git`.', arDesc: 'اربط مجلدك السحابي باسم origin باستخدام git remote add origin ...', hint: 'Tap the "remote add origin" chip in the terminal!' },
    { id: 6, title: 'First Push to GitHub', ar: 'أول رفع إلى السحابة', desc: 'Upload your local commits with `git push -u origin main`.', arDesc: 'ارفع التزاماتك إلى GitHub عبر git push -u origin main.', hint: 'Run: git push -u origin main' },
    { id: 7, title: 'Sync Online GitHub Edit', ar: 'سحب تعديل من موقع GitHub', desc: 'Click "✏️ Edit README Online" on the GitHub panel, then pull it down with `git pull`.', arDesc: 'اضغط زر "Edit README Online" في لوحة GitHub ثم اسحب التعديل عبر git pull.', hint: 'Click the online edit button, then run: git pull' },
    { id: 8, title: 'Edit PC File & Daily Push', ar: 'تعديل محلي ورفع يومي كامل', desc: 'Edit index.html in the IDE, Save it, then run `git add .` → `git commit -m "v2"` → `git push`.', arDesc: 'عدّل index.html واضغط Save ثم نفّذ الدورة الذهبية: add ثم commit ثم push.', hint: 'Edit code → 💾 Save → git add . → git commit -m "v2" → git push' }
  ];

  // ---------------- VIRTUAL GIT + GITHUB STATE ----------------
  const initialRepo = () => ({
    initialized: false,
    branch: 'main',
    remoteUrl: null,
    upstreamSet: false,
    files: {
      'index.html': { content: '<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello GitHub!</h1>\n</body>\n</html>', state: 'untracked' },
      'style.css': { content: 'body { background: #050507; color: #fff; font-family: sans-serif; }', state: 'untracked' },
      'README.md': { content: '# My Website\nSynced between Local PC and GitHub.', state: 'untracked' },
      '.gitignore': { content: '# Protect secrets & logs\n.env\n*.log\nnode_modules/', state: 'untracked' },
      '.env': { content: 'API_SECRET=super_secret_key_do_not_push', state: 'ignored' }
    },
    activeFile: 'index.html',
    dirtyEditor: false,
    localCommits: [],
    remoteCommits: [],
    remoteAhead: false,
    cliHistory: [],
    historyIdx: 0,
    logs: [
      { type: 'info', text: '⚡ Git ↔ GitHub Pro Workbench Ready (Simulated Git v2.45)' },
      { type: 'muted', text: 'Start Mission 1: Tap "git init" chip below or type any Git command.' }
    ]
  });

  let repo = initialRepo();

  function hashId() { return Math.random().toString(16).slice(2, 9); }

  function isFileIgnored(name) {
    const ig = repo.files['.gitignore']?.content || '';
    const rules = ig.split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('#'));
    return rules.some(r => (r.endsWith('/') && name.startsWith(r)) || (r.startsWith('*.') && name.endsWith(r.slice(1))) || name === r);
  }

  function refreshIgnoredStates() {
    Object.keys(repo.files).forEach(name => {
      const f = repo.files[name];
      if (isFileIgnored(name)) f.state = 'ignored';
      else if (f.state === 'ignored') f.state = 'untracked';
    });
  }

  function addLog(text, type = 'info') {
    repo.logs.push({ type, text });
    if (repo.logs.length > 60) repo.logs.shift();
  }

  // ---------------- ANIMATED 4-ZONE PACKET VISUALIZER ----------------
  function animatePacket(trackIdx, direction = 'fwd', label = null) {
    const track = document.getElementById(`track-${trackIdx}`);
    const nFrom = document.getElementById(`z-node-${direction === 'fwd' ? trackIdx : trackIdx + 1}`);
    const nTo = document.getElementById(`z-node-${direction === 'fwd' ? trackIdx + 1 : trackIdx}`);
    if (label) {
      const tl = document.getElementById(`tlbl-${trackIdx}`);
      if (tl) tl.textContent = label;
    }
    if (nFrom) { nFrom.classList.add('glow'); setTimeout(() => nFrom.classList.remove('glow'), 500); }
    if (track) {
      const orb = document.createElement('div');
      orb.className = `packet-orb ${direction === 'fwd' ? 'orb-fwd' : 'orb-rev'}`;
      track.appendChild(orb);
      setTimeout(() => {
        orb.remove();
        if (nTo) { nTo.classList.add('glow'); setTimeout(() => nTo.classList.remove('glow'), 650); }
      }, 560);
    }
  }

  function pulseZone(idx) {
    const n = document.getElementById(`z-node-${idx}`);
    if (n) { n.classList.add('glow'); setTimeout(() => n.classList.remove('glow'), 600); }
  }

  function completeMission(id) {
    if (completedMissions.has(id)) return;
    completedMissions.add(id);
    const m = MISSIONS.find(x => x.id === id);
    showPlatformToast(`✅ Mission ${id} Done: ${m ? m.title : ''}`, 'ok');
    if (completedMissions.size === MISSIONS.length) {
      SoundFX.fanfare();
      FXCanvas.burst(window.innerWidth / 2, window.innerHeight / 3, 60);
      showPlatformToast('🏆 ALL 8 MISSIONS MASTERED!');
    }
    if (MISSIONS[activeMissionIdx]?.id === id && activeMissionIdx < MISSIONS.length - 1) {
      activeMissionIdx++;
      hintOpen = false;
    }
    renderMissions();
  }

  // ---------------- GIT CLI COMMAND INTERPRETER ----------------
  function runGit(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    repo.cliHistory.push(cmd);
    repo.historyIdx = repo.cliHistory.length;
    addLog(`$ ${cmd}`, 'cmd');

    if (cmd === 'clear') { repo.logs = []; SoundFX.click(); renderIDE(); return; }
    if (cmd === 'help') {
      addLog('Supported: git init | git status | git add . | git add <file> | git commit -m "msg" | git commit --amend -m "msg" | git branch -M main | git remote add origin <URL> | git remote -v | git push [-u origin main] | git pull [origin main] | git fetch | git clone <URL> | git log --oneline | git diff | git restore --staged <file> | clear', 'info');
      SoundFX.click(); renderIDE(); return;
    }

    if (cmd.startsWith('git config ')) {
      addLog(`✓ Saved configuration: ${cmd.replace('git config ', '')}`, 'ok');
      SoundFX.success(); renderIDE(); return;
    }

    if (cmd.startsWith('git clone ')) {
      const url = cmd.replace(/^git\s+clone\s+/, '').trim();
      repo.initialized = true;
      repo.remoteUrl = url;
      repo.upstreamSet = true;
      if (!repo.remoteCommits.length) {
        const h = hashId();
        repo.remoteCommits.push({ id: h, msg: 'Initial remote commit' });
        repo.localCommits.push({ id: h, msg: 'Initial remote commit', pushed: true });
      }
      Object.values(repo.files).forEach(f => { if (f.state !== 'ignored') f.state = 'synced'; });
      addLog(`Cloning into 'my-website'...\n✓ Downloaded files & linked origin → ${url}`, 'ok');
      SoundFX.pull(); animatePacket(2, 'rev', 'git clone');
      renderAll(); return;
    }

    if (cmd === 'git init' || cmd === 'git init .') {
      repo.initialized = true;
      refreshIgnoredStates();
      addLog('Initialized empty Git repository in ~/my-website/.git/\n📁 Hidden .git engine is now active!', 'ok');
      SoundFX.success(); pulseZone(0); pulseZone(2);
      completeMission(1);
      renderAll(); return;
    }

    if (!repo.initialized) {
      addLog('fatal: not a git repository (or any of the parent directories): .git\nHint: Run "git init" first!', 'err');
      SoundFX.error(); renderIDE(); return;
    }

    if (cmd === 'git status' || cmd === 'git status -s') {
      refreshIgnoredStates();
      const entries = Object.entries(repo.files);
      const staged = entries.filter(([, f]) => f.state === 'staged').map(([n]) => n);
      const mod = entries.filter(([, f]) => f.state === 'modified').map(([n]) => n);
      const untr = entries.filter(([, f]) => f.state === 'untracked').map(([n]) => n);
      const unpushed = repo.localCommits.filter(c => !c.pushed).length;
      let out = `On branch ${repo.branch}\n`;
      if (unpushed) out += `Your branch is ahead of 'origin/${repo.branch}' by ${unpushed} commit(s).\n`;
      if (repo.remoteAhead) out += `⚠️ Remote 'origin/${repo.branch}' has newer commits (run "git pull").\n`;
      if (staged.length) out += `Changes to be committed:\n  ✓ ${staged.join(', ')}\n`;
      if (mod.length) out += `Changes not staged:\n  ✏️ ${mod.join(', ')}\n`;
      if (untr.length) out += `Untracked files:\n  📄 ${untr.join(', ')}\n`;
      if (!staged.length && !mod.length && !untr.length) out += 'nothing to commit, working tree clean';
      addLog(out.trim(), 'info');
      SoundFX.click(); pulseZone(0);
      completeMission(2);
      renderAll(); return;
    }

    if (cmd === 'git diff') {
      const mod = Object.entries(repo.files).filter(([, f]) => f.state === 'modified');
      if (!mod.length) addLog('No unstaged changes in tracked files.', 'muted');
      else addLog(mod.map(([n, f]) => `diff --git a/${n} b/${n}\n+ ${f.content.split('\n')[0]} ...`).join('\n'), 'info');
      SoundFX.click(); renderIDE(); return;
    }

    if (cmd === 'git add .' || cmd === 'git add -A' || cmd === 'git add --all' || cmd.startsWith('git add ')) {
      refreshIgnoredStates();
      const target = cmd.replace(/^git\s+add\s+/, '').trim();
      let count = 0;
      Object.entries(repo.files).forEach(([name, f]) => {
        if (f.state === 'ignored') return;
        if (target === '.' || target === '-A' || target === '--all' || target === name) {
          if (f.state === 'untracked' || f.state === 'modified') {
            f.state = 'staged';
            count++;
          }
        }
      });
      if (count > 0) {
        addLog(`📦 Staged ${count} file(s) → Working Dir ➜ Staging Area`, 'ok');
        SoundFX.stage(); animatePacket(0, 'fwd', 'git add');
        completeMission(3);
      } else {
        addLog('Nothing new to stage (edit or create a file first, or check .gitignore).', 'warn');
        SoundFX.error();
      }
      renderAll(); return;
    }

    if (cmd.startsWith('git restore --staged ')) {
      const fname = cmd.replace(/^git\s+restore\s+--staged\s+/, '').trim();
      const f = repo.files[fname];
      if (f && f.state === 'staged') {
        f.state = 'modified';
        addLog(`✓ Safely unstaged ${fname} (file intact on PC).`, 'ok');
        SoundFX.unstage(); animatePacket(0, 'rev', 'restore');
      } else {
        addLog(`"${fname}" is not currently in Staging.`, 'warn');
        SoundFX.error();
      }
      renderAll(); return;
    }

    const amendMatch = cmd.match(/^git\s+commit\s+--amend\s+-m\s+["'](.+)["']$/);
    if (amendMatch) {
      if (!repo.localCommits.length) {
        addLog('No commit yet to amend.', 'err'); SoundFX.error();
      } else {
        repo.localCommits[repo.localCommits.length - 1].msg = amendMatch[1];
        addLog(`✓ Updated latest commit message → "${amendMatch[1]}"`, 'ok');
        SoundFX.commit(); pulseZone(2);
      }
      renderAll(); return;
    }

    const commitMatch = cmd.match(/^git\s+commit\s+-m\s+["'](.+)["']$/);
    if (commitMatch) {
      const staged = Object.entries(repo.files).filter(([, f]) => f.state === 'staged');
      if (!staged.length) {
        addLog('nothing added to commit! Run "git add ." first.', 'err');
        SoundFX.error();
      } else {
        const h = hashId();
        staged.forEach(([, f]) => { f.state = 'committed'; });
        repo.localCommits.push({ id: h, msg: commitMatch[1], pushed: false });
        addLog(`[${repo.branch} ${h}] ${commitMatch[1]}\n ${staged.length} file(s) committed to Local Repo (.git)`, 'ok');
        SoundFX.commit(); animatePacket(1, 'fwd', 'git commit');
        completeMission(4);
      }
      renderAll(); return;
    }

    if (cmd === 'git branch -M main' || cmd === 'git branch -m main') {
      repo.branch = 'main';
      addLog("✓ Primary branch standardized to 'main'", 'ok');
      SoundFX.chip(); pulseZone(2);
      renderAll(); return;
    }

    const remMatch = cmd.match(/^git\s+remote\s+add\s+origin\s+(\S+)$/);
    if (remMatch) {
      repo.remoteUrl = remMatch[1];
      addLog(`✓ Linked remote 'origin' → ${repo.remoteUrl}`, 'ok');
      SoundFX.success(); animatePacket(2, 'fwd', 'remote add');
      completeMission(5);
      renderAll(); return;
    }

    if (cmd === 'git remote -v') {
      addLog(repo.remoteUrl ? `origin  ${repo.remoteUrl} (fetch)\norigin  ${repo.remoteUrl} (push)` : '(no remotes configured yet)', 'info');
      SoundFX.click(); renderIDE(); return;
    }

    if (cmd === 'git fetch' || cmd === 'git fetch origin') {
      addLog(repo.remoteAhead ? 'Fetched remote commits from origin/main (ready to merge with git pull).' : 'Origin is up to date.', 'info');
      SoundFX.pull(); animatePacket(2, 'rev', 'git fetch');
      renderAll(); return;
    }

    if (cmd === 'git pull' || cmd === 'git pull origin main') {
      if (!repo.remoteUrl) { addLog('fatal: No remote "origin" configured yet.', 'err'); SoundFX.error(); renderIDE(); return; }
      if (!repo.remoteAhead) {
        addLog('Already up to date. (Try clicking "✏️ Edit README Online" in the GitHub panel!)', 'info');
        SoundFX.click();
      } else {
        repo.remoteAhead = false;
        const latest = repo.remoteCommits[repo.remoteCommits.length - 1];
        if (latest && !repo.localCommits.find(c => c.id === latest.id)) {
          repo.localCommits.push({ id: latest.id, msg: latest.msg + ' (pulled)', pushed: true });
        }
        repo.files['README.md'].content += '\n- Synced edit from GitHub.com!';
        repo.files['README.md'].state = 'synced';
        addLog(`☁️ → 💻 Pulled & merged origin/main (${latest?.id || ''}) into your PC!`, 'ok');
        SoundFX.pull(); animatePacket(2, 'rev', 'git pull');
        completeMission(7);
      }
      renderAll(); return;
    }

    if (cmd === 'git push' || cmd === 'git push origin main' || cmd === 'git push -u origin main') {
      if (!repo.remoteUrl) {
        addLog('fatal: No configured push destination! Run: git remote add origin https://github.com/alex/my-website.git', 'err');
        SoundFX.error(); renderIDE(); return;
      }
      if (repo.remoteAhead) {
        addLog('! [rejected] main -> main (fetch first)\nerror: failed to push some refs to origin\nhint: Updates were rejected because GitHub contains work you do not have locally. Run "git pull" first!', 'err');
        SoundFX.error(); renderIDE(); return;
      }
      const unpushed = repo.localCommits.filter(c => !c.pushed);
      if (!unpushed.length) {
        addLog('Everything up-to-date on GitHub.', 'info'); SoundFX.click();
      } else {
        if (cmd.includes('-u')) repo.upstreamSet = true;
        unpushed.forEach(c => {
          c.pushed = true;
          repo.remoteCommits.push({ id: c.id, msg: c.msg });
        });
        Object.values(repo.files).forEach(f => { if (f.state === 'committed') f.state = 'synced'; });
        addLog(`🚀 Pushed ${unpushed.length} commit(s) to ${repo.remoteUrl}\n * main -> main (100% Synced!)`, 'ok');
        SoundFX.push(); animatePacket(2, 'fwd', 'git push');
        FXCanvas.burst(window.innerWidth * 0.72, 160, 30);
        completeMission(6);
        if (repo.remoteCommits.length >= 2) completeMission(8);
      }
      renderAll(); return;
    }

    if (cmd === 'git log' || cmd === 'git log --oneline') {
      if (!repo.localCommits.length) addLog('fatal: your current branch does not have any commits yet.', 'warn');
      else {
        const lines = [...repo.localCommits].reverse().map((c, i) => `${c.id}${i === 0 ? ' (HEAD -> main)' : ''} ${c.msg} ${c.pushed ? '☁️' : '💻'}`);
        addLog(lines.join('\n'), 'info');
      }
      SoundFX.click(); renderIDE(); return;
    }

    addLog(`Command not recognized: "${cmd}". Type "help" or tap a chip above.`, 'err');
    SoundFX.error(); renderIDE();
  }

  // ---------------- RENDERERS ----------------
  function renderTopStatus() {
    const entries = Object.entries(repo.files);
    const staged = entries.filter(([, f]) => f.state === 'staged').length;
    const unpushed = repo.localCommits.filter(c => !c.pushed).length;

    document.getElementById('z-cnt-0').textContent = `${entries.length} files`;
    document.getElementById('z-cnt-1').textContent = `${staged} staged`;
    document.getElementById('z-cnt-2').textContent = `${repo.localCommits.length} commits`;
    document.getElementById('z-cnt-3').textContent = repo.remoteUrl ? `${repo.remoteCommits.length} on cloud` : 'unlinked';

    const pill = document.getElementById('repo-status-pill');
    const br = document.getElementById('branch-pill');
    br.textContent = repo.initialized ? `branch: ${repo.branch}` : 'branch: (none)';

    if (!repo.initialized) { pill.className = 'badge b-warn'; pill.textContent = 'Not Initialized'; }
    else if (repo.remoteAhead) { pill.className = 'badge b-err'; pill.textContent = '⚠️ Remote Ahead (Pull!)'; }
    else if (unpushed > 0) { pill.className = 'badge b-acc'; pill.textContent = `⬆️ Ahead by ${unpushed} (Push)`; }
    else if (repo.remoteUrl && repo.remoteCommits.length > 0) { pill.className = 'badge b-ok'; pill.textContent = '✅ 100% Cloud Synced'; }
    else { pill.className = 'badge b-purp'; pill.textContent = 'Local Git Active'; }
  }

  function renderMissions() {
    const m = MISSIONS[activeMissionIdx];
    const done = completedMissions.has(m.id);
    document.getElementById('m-progress-badge').textContent = `Progress: ${completedMissions.size}/${MISSIONS.length}`;
    document.getElementById('m-dots').innerHTML = MISSIONS.map((x, idx) => `
      <button class="m-dot ${completedMissions.has(x.id) ? 'done' : ''} ${idx === activeMissionIdx ? 'active' : ''}" data-mi="${idx}">
        ${completedMissions.has(x.id) ? '✓' : x.id}
      </button>
    `).join('');
    document.getElementById('m-dots').querySelectorAll('[data-mi]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeMissionIdx = Number(btn.dataset.mi);
        hintOpen = false;
        SoundFX.click();
        renderMissions();
      });
    });
    document.getElementById('m-icon').textContent = done ? '✅' : '🎯';
    document.getElementById('m-title').textContent = `Mission ${m.id}: ${m.title}`;
    document.getElementById('m-title-ar').textContent = `— ${m.ar}`;
    document.getElementById('m-desc').textContent = m.desc;
    document.getElementById('m-desc-ar').textContent = m.arDesc;
    const hb = document.getElementById('m-hint-box');
    hb.textContent = `💡 ${m.hint}`;
    hb.style.display = hintOpen ? 'block' : 'none';
  }

  function renderGuide() {
    const g = GUIDE_LESSONS[activeGuideIdx];
    document.getElementById('guide-tabs').innerHTML = GUIDE_LESSONS.map((_, i) => `
      <button class="wb-gtab ${i === activeGuideIdx ? 'active' : ''}" data-gi="${i}">${i + 1}</button>
    `).join('');
    document.getElementById('guide-tabs').querySelectorAll('[data-gi]').forEach(btn => {
      btn.addEventListener('click', () => { activeGuideIdx = Number(btn.dataset.gi); SoundFX.click(); renderGuide(); });
    });
    document.getElementById('guide-body').innerHTML = `
      <h3 class="en-block" dir="ltr" style="margin:0 0 4px;">${esc(g.title)}</h3>
      <h4 class="ar-block" dir="rtl" style="margin:0 0 10px;color:var(--accent);">${esc(g.ar)}</h4>
      <p class="en-block" dir="ltr" style="margin:0 0 8px;">${esc(g.body)}</p>
      <div class="ar-block ar-box" dir="rtl">${esc(g.bodyAr)}</div>
      <pre class="formula-box" dir="ltr" style="white-space:pre-wrap;font-size:0.76rem;">${esc(g.code)}</pre>
      <button id="btn-apply-guide" class="ctrl-btn primary" style="width:100%;justify-content:center;margin-top:8px;">⚡ Apply in Workbench Now / طبّق الآن</button>
    `;
    document.getElementById('btn-apply-guide').addEventListener('click', () => {
      SoundFX.chip();
      if (g.action.tab) switchTab(g.action.tab);
      if (typeof g.action.mission === 'number') { activeMissionIdx = g.action.mission; renderMissions(); }
      if (g.action.file && repo.files[g.action.file]) { repo.activeFile = g.action.file; renderIDE(); }
      if (window.innerWidth < 1120) { guideOpen = false; updateGuideVis(); }
      showPlatformToast('⚡ Workbench synced to this lesson!');
    });
    document.getElementById('g-counter').textContent = `${activeGuideIdx + 1} / ${GUIDE_LESSONS.length}`;
    document.getElementById('g-prev').disabled = activeGuideIdx === 0;
    document.getElementById('g-next').disabled = activeGuideIdx === GUIDE_LESSONS.length - 1;
  }

  function renderIDE() {
    refreshIgnoredStates();
    const stateBadge = s => ({
      synced: '<span class="badge b-ok">☁️</span>',
      committed: '<span class="badge b-acc">🗂️</span>',
      staged: '<span class="badge b-purp">📦</span>',
      modified: '<span class="badge b-warn">M</span>',
      untracked: '<span class="badge b-acc">U</span>',
      ignored: '<span class="badge b-mut">🚫</span>'
    }[s] || '');

    const ft = document.getElementById('file-tree');
    ft.innerHTML = Object.entries(repo.files).map(([name, f]) => `
      <button class="ft-btn ${name === repo.activeFile ? 'active' : ''}" data-fn="${esc(name)}">
        <span>${esc(name)}</span>${stateBadge(f.state)}
      </button>
    `).join('');
    ft.querySelectorAll('[data-fn]').forEach(btn => btn.addEventListener('click', () => {
      repo.activeFile = btn.dataset.fn;
      repo.dirtyEditor = false;
      document.getElementById('unsaved-flag').style.display = 'none';
      SoundFX.click();
      renderIDE();
    }));

    const editor = document.getElementById('code-area');
    if (!repo.dirtyEditor) editor.value = repo.files[repo.activeFile]?.content || '';

    const cliLog = document.getElementById('cli-log');
    cliLog.innerHTML = repo.logs.map(l => `<div class="log-${l.type}" style="white-space:pre-wrap;word-break:break-word;">${esc(l.text)}</div>`).join('');
    cliLog.scrollTop = cliLog.scrollHeight;

    // Cloud Inspector
    const cloud = document.getElementById('cloud-inspector');
    cloud.innerHTML = `
      <div style="font-size:0.8rem;display:flex;justify-content:space-between;">
        <span style="color:var(--muted);">Remote URL:</span>
        <code dir="ltr">${esc(repo.remoteUrl || 'Not linked yet')}</code>
      </div>
      <div style="font-size:0.8rem;display:flex;justify-content:space-between;">
        <span style="color:var(--muted);">Cloud Commits:</span>
        <strong>${repo.remoteCommits.length}</strong>
      </div>
      <div style="font-size:0.8rem;display:flex;justify-content:space-between;">
        <span style="color:var(--muted);">Sync Status:</span>
        <strong>${repo.remoteAhead ? '⚠️ Remote has online edit (Pull!)' : (repo.localCommits.some(c => !c.pushed) ? '⬆️ Local commits ready to push' : (repo.remoteCommits.length ? '✅ Up to date' : 'Empty cloud repo'))}</strong>
      </div>
      <div style="border-top:1px solid var(--border);padding-top:8px;" dir="ltr">
        <div style="font-size:0.72rem;color:var(--muted);margin-bottom:6px;">Latest on GitHub.com:</div>
        ${repo.remoteCommits.length ? [...repo.remoteCommits].reverse().slice(0, 4).map(c => `
          <div style="padding:5px 8px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border);font-family:monospace;font-size:0.74rem;margin-bottom:4px;">
            ☁️ <strong>${c.id}</strong> ${esc(c.msg)}
          </div>
        `).join('') : '<div style="font-size:0.76rem;color:var(--muted);">No commits pushed to GitHub yet.</div>'}
      </div>
    `;

    // Visual Commit Graph
    const graph = document.getElementById('commit-graph-box');
    if (!repo.localCommits.length) {
      graph.innerHTML = '<div style="font-size:0.78rem;color:var(--muted);">No commits yet. Stage files and run <code>git commit -m "msg"</code> to spawn your first commit node!</div>';
    } else {
      graph.innerHTML = repo.localCommits.slice(-5).map((c, idx) => `
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;font-family:monospace;font-size:0.76rem;">
          <span style="width:12px;height:12px;border-radius:50%;background:${c.pushed ? 'var(--ok)' : 'var(--warn)'};display:inline-block;"></span>
          <strong>${c.id}</strong>
          <span style="flex:1;">${esc(c.msg)}</span>
          <span class="badge ${c.pushed ? 'b-ok' : 'b-warn'}">${c.pushed ? '☁️ Synced' : '💻 Local'}</span>
        </div>
      `).join('');
    }
  }

  // ---------------- TAB 2: 16-ITEM 4-ZONE MAPPER ----------------
  const MAP_CATS = [
    { id: 'work', label: '💻 Working Dir (جهازك)', color: '#3FB950' },
    { id: 'stage', label: '📦 Staging Area (التجهيز)', color: '#D29922' },
    { id: 'local', label: '🗂️ Local Repo (.git)', color: '#BC8CFF' },
    { id: 'cloud', label: '☁️ GitHub Cloud (origin)', color: '#58A6FF' }
  ];
  const MAP_ITEMS = [
    { name: 'git status', target: 'work', why: 'Inspects modified & untracked files in your Working Directory.' },
    { name: 'git diff', target: 'work', why: 'Shows unstaged line-by-line changes in your Working Directory.' },
    { name: '.gitignore', target: 'work', why: 'Tells Git which local files in Working Dir to completely ignore.' },
    { name: 'git restore index.html', target: 'work', why: 'Discards unsaved local edits in Working Dir.' },
    { name: 'git add .', target: 'stage', why: 'Moves all modified/new files into the Staging Area.' },
    { name: 'git add index.html', target: 'stage', why: 'Stages one specific file into the Staging Area.' },
    { name: 'git restore --staged .env', target: 'stage', why: 'Safely unstages a file without deleting it from disk.' },
    { name: 'git diff --staged', target: 'stage', why: 'Previews exact edits currently boxed inside Staging.' },
    { name: 'git init', target: 'local', why: 'Creates the hidden .git Local Repository database.' },
    { name: 'git commit -m "msg"', target: 'local', why: 'Seals staged files into a permanent Local Repo snapshot.' },
    { name: 'git log --oneline', target: 'local', why: 'Reads compact commit history stored inside Local Repo.' },
    { name: 'git commit --amend', target: 'local', why: 'Polishes the latest Local Repo commit before pushing.' },
    { name: 'git remote add origin', target: 'cloud', why: 'Saves your GitHub Cloud URL under alias origin.' },
    { name: 'git push -u origin main', target: 'cloud', why: 'Uploads local commits up to GitHub Cloud.' },
    { name: 'git pull origin main', target: 'cloud', why: 'Downloads and merges online commits from GitHub Cloud.' },
    { name: 'git clone <URL>', target: 'cloud', why: 'Copies an entire repository from GitHub Cloud to a PC.' }
  ];
  let mapPool = [], mapPlaced = {}, mapSel = null, mapTries = 0, mapOk = 0;

  function initMapper() {
    mapPool = [...MAP_ITEMS].sort(() => Math.random() - 0.5);
    mapPlaced = { work: [], stage: [], local: [], cloud: [] };
    mapSel = mapPool[0]?.name || null;
    mapTries = 0; mapOk = 0;
    renderMapper();
  }

  function renderMapper() {
    const done = MAP_ITEMS.length - mapPool.length;
    const acc = mapTries ? Math.round((mapOk / mapTries) * 100) : 100;
    document.getElementById('map-stats').textContent = `Mapped: ${done}/${MAP_ITEMS.length} • ${acc}%`;
    const pEl = document.getElementById('map-pool');
    pEl.innerHTML = mapPool.length
      ? mapPool.map(it => `<button class="m-card ${it.name === mapSel ? 'selected' : ''}" data-mn="${esc(it.name)}">${esc(it.name)}</button>`).join('')
      : '<div style="grid-column:span 2;padding:24px;text-align:center;font-weight:800;color:var(--ok);">🏆 All 16 Git Commands Mastered!</div>';

    const tEl = document.getElementById('map-targets');
    tEl.innerHTML = MAP_CATS.map(c => `
      <div class="m-target" data-mc="${c.id}" style="border-left:4px solid ${c.color};">
        <div class="m-target-head"><span>${c.label}</span><small>${mapPlaced[c.id].length}</small></div>
        <div class="m-assigned">${mapPlaced[c.id].map(n => `<span class="m-pill">✓ ${esc(n)}</span>`).join('')}</div>
      </div>
    `).join('');

    pEl.querySelectorAll('[data-mn]').forEach(b => b.addEventListener('click', () => {
      mapSel = b.dataset.mn; SoundFX.chip(); renderMapper();
    }));
    tEl.querySelectorAll('[data-mc]').forEach(box => box.addEventListener('click', () => {
      if (!mapSel) return;
      const idx = mapPool.findIndex(x => x.name === mapSel);
      if (idx === -1) return;
      const item = mapPool[idx];
      const fb = document.getElementById('map-feedback');
      mapTries++;
      if (item.target === box.dataset.mc) {
        mapOk++;
        mapPool.splice(idx, 1);
        mapPlaced[box.dataset.mc].push(item.name);
        mapSel = mapPool[0]?.name || null;
        fb.className = 'mapper-fb ok';
        fb.innerHTML = `✅ <strong>${esc(item.name)}</strong>: ${esc(item.why)}`;
        SoundFX.success();
        if (!mapPool.length) { SoundFX.fanfare(); FXCanvas.burst(window.innerWidth / 2, window.innerHeight / 2, 50); }
      } else {
        fb.className = 'mapper-fb err';
        fb.innerHTML = `✗ Not quite! Think which station <strong>${esc(item.name)}</strong> operates on.`;
        SoundFX.error();
      }
      renderMapper();
    }));
  }

  // ---------------- TAB 3: 6 REAL-WORLD GIT TROUBLESHOOTING TICKETS ----------------
  const TICKETS = [
    {
      id: 1, title: '! [rejected] main -> main (fetch first)', ar: 'رفض GitHub الرفع بسبب تعديل أحدث على الموقع',
      cli: '$ git push\n! [rejected] main -> main (fetch first)\nerror: failed to push some refs to github.com/alex/my-website.git',
      options: ['git push --force', 'git pull origin main && git push', 'git init', 'git rm -rf .'],
      correct: 1,
      explain: 'Never blindly force-push! Pull remote edits first to merge them safely, then push cleanly.'
    },
    {
      id: 2, title: 'fatal: not a git repository (.git missing)', ar: 'المجلد غير مهيّأ بعد كمستودع Git',
      cli: '$ git status\nfatal: not a git repository (or any of the parent directories): .git',
      options: ['git init', 'git push -u origin main', 'git restore --staged .', 'git pull'],
      correct: 0,
      explain: 'Run "git init" inside your project folder (or cd into the cloned folder that contains .git).'
    },
    {
      id: 3, title: 'Accidentally Staged Secret .env File!', ar: 'إدخال ملف كلمات السر .env لصندوق التجهيز بالخطأ',
      cli: '$ git status\nChanges to be committed:\n  new file: .env\n  modified: index.html',
      options: ['rm .env', 'git push', 'git restore --staged .env', 'git clone .env'],
      correct: 2,
      explain: 'git restore --staged .env takes it out of Staging while keeping your file intact on disk, then add .env to .gitignore!'
    },
    {
      id: 4, title: 'git push Says "Everything up-to-date" After Editing Code', ar: 'عدّلت الكود لكن git push يقول لا يوجد جديد!',
      cli: '$ git push\nEverything up-to-date\n$ git status\nChanges not staged for commit: modified: index.html',
      options: ['git add . && git commit -m "update" && git push', 'git clone origin', 'git branch -M main', 'git fetch'],
      correct: 0,
      explain: 'git push ONLY uploads committed snapshots! You must stage (git add) and seal (git commit) before pushing.'
    },
    {
      id: 5, title: 'Typo Inside Your Latest Local Commit Message', ar: 'خطأ إملائي في رسالة آخر Commit قبل الرفع',
      cli: '$ git log --oneline\nf4a92d1 (HEAD -> main) Add navabr (typo!)',
      options: ['git commit --amend -m "Add navbar"', 'git init', 'git pull', 'git status'],
      correct: 0,
      explain: 'Before pushing to GitHub, git commit --amend -m "..." cleanly rewrites your last commit message.'
    },
    {
      id: 6, title: 'Starting Work on a Brand-New Laptop from Existing GitHub Repo', ar: 'بدء العمل من لابتوب جديد على مشروع موجود في GitHub',
      cli: '~/Projects $ # Empty folder on new laptop, repo lives at github.com/alex/my-website.git',
      options: ['git clone https://github.com/alex/my-website.git', 'git push -u origin main', 'git add .', 'git commit -m "start"'],
      correct: 0,
      explain: 'git clone downloads all files, full commit history, and automatically configures remote origin in one step!'
    }
  ];
  let activeTicket = 0, solvedTickets = new Set(), pickedOpt = null;

  function renderTickets() {
    document.getElementById('ts-stats').textContent = `Solved: ${solvedTickets.size} / ${TICKETS.length}`;
    const strip = document.getElementById('ts-strip');
    strip.innerHTML = TICKETS.map((t, i) => `
      <button class="t-btn ${i === activeTicket ? 'active' : ''} ${solvedTickets.has(t.id) ? 'solved' : ''}" data-ti="${i}">
        #${t.id}${solvedTickets.has(t.id) ? ' ✓' : ''}
      </button>
    `).join('');
    strip.querySelectorAll('[data-ti]').forEach(b => b.addEventListener('click', () => {
      activeTicket = Number(b.dataset.ti); pickedOpt = null; SoundFX.click(); renderTickets();
    }));

    const t = TICKETS[activeTicket];
    const ws = document.getElementById('ts-workspace');
    ws.innerHTML = `
      <h3 class="en-block" dir="ltr">Ticket #${t.id}: ${esc(t.title)}</h3>
      <h4 class="ar-block" dir="rtl" style="color:var(--accent);">${esc(t.ar)}</h4>
      <pre class="formula-box" dir="ltr" style="color:#FF7B72;white-space:pre-wrap;">${esc(t.cli)}</pre>
      <div style="margin:10px 0;">
        <div style="font-size:0.8rem;font-weight:800;margin-bottom:6px;">Choose the Optimal Recovery Command / اختر الأمر الصحيح للحل:</div>
        ${t.options.map((o, idx) => `
          <button class="opt-btn ${pickedOpt === idx ? 'selected' : ''}" data-opt="${idx}" dir="ltr"><code>${esc(o)}</code></button>
        `).join('')}
      </div>
      <div id="ts-fb"></div>
    `;
    ws.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
      pickedOpt = Number(b.dataset.opt);
      const fb = document.getElementById('ts-fb');
      if (pickedOpt === t.correct) {
        solvedTickets.add(t.id);
        SoundFX.success();
        FXCanvas.burst(window.innerWidth / 2, window.innerHeight / 2, 24);
        renderTickets();
        document.getElementById('ts-fb').innerHTML = `<div class="best-decision">✅ <strong>Spot-On!</strong> ${esc(t.explain)}</div>`;
      } else {
        SoundFX.error();
        fb.innerHTML = `<div class="scen-problem">✗ Not the safest/right command here — look closely at the CLI error and try again!</div>`;
      }
    }));
    if (solvedTickets.has(t.id)) {
      document.getElementById('ts-fb').innerHTML = `<div class="best-decision">✅ <strong>Solved!</strong> ${esc(t.explain)}</div>`;
    }
  }

  // ---------------- TAB 4: LIVE .gitignore SHIELD ----------------
  const IG_SAMPLE = ['index.html', 'style.css', 'README.md', '.env', 'error.log', 'node_modules/express/index.js', '.DS_Store'];
  function renderIgnoreLab() {
    const ed = document.getElementById('ig-editor');
    const rules = ed.value.split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('#'));
    document.getElementById('ig-results').innerHTML = IG_SAMPLE.map(f => {
      const ign = rules.some(r => (r.endsWith('/') && f.startsWith(r)) || (r.startsWith('*.') && f.endsWith(r.slice(1))) || f === r);
      return `<div class="sb-row"><code dir="ltr">${f}</code><span class="badge ${ign ? 'b-mut' : 'b-ok'}">${ign ? '🚫 Ignored (Safe)' : '☁️ Will Push'}</span></div>`;
    }).join('');
  }

  // ---------------- RAPID MATRIX MODAL ----------------
  const MATRIX_CMDS = [
    ['git init', 'Activate hidden .git repo in folder'],
    ['git status', 'Inspect Working Dir & Staging safely'],
    ['git add .', 'Stage all modified & new files'],
    ['git commit -m "msg"', 'Save offline snapshot in Local Repo'],
    ['git branch -M main', 'Standardize branch name to main'],
    ['git remote add origin <URL>', 'Link GitHub URL as origin'],
    ['git push -u origin main', 'First upload + set upstream link'],
    ['git push', 'Daily upload of new local commits'],
    ['git pull origin main', 'Download & merge online GitHub edits'],
    ['git clone <URL>', 'Download full repo on a new PC'],
    ['git restore --staged <file>', 'Safely remove file from Staging'],
    ['git commit --amend -m "msg"', 'Fix latest local commit message'],
    ['git log --oneline', 'Compact commit history list'],
    ['git diff', 'Inspect unstaged code edits']
  ];

  function renderCheatModal() {
    document.getElementById('cheat-body').innerHTML = `<div class="cmd-grid">${MATRIX_CMDS.map(([c, d]) => `
      <div class="cmd-item">
        <div class="cmd-top" dir="ltr"><code>${esc(c)}</code><button class="copy-btn" data-cp="${esc(c)}">📋 Copy</button></div>
        <div class="cmd-desc">${esc(d)}</div>
      </div>
    `).join('')}</div>`;
    document.getElementById('cheat-body').querySelectorAll('[data-cp]').forEach(b => b.addEventListener('click', () => {
      navigator.clipboard?.writeText(b.dataset.cp).catch(() => {});
      SoundFX.chip(); showPlatformToast(`Copied: ${b.dataset.cp}`);
    }));
  }

  // ---------------- TAB & LAYOUT HELPERS ----------------
  function switchTab(tab) {
    ['ide', 'mapper', 'tickets', 'gitignore'].forEach(t => {
      document.getElementById(`tab-${t}`).style.display = t === tab ? (t === 'ide' ? 'grid' : 'block') : 'none';
    });
    document.querySelectorAll('.wb-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  }

  function updateGuideVis() {
    document.getElementById('wb-guide').classList.toggle('hidden', !guideOpen);
    document.getElementById('btn-toggle-guide').classList.toggle('active', guideOpen);
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('platform_theme', theme);
    document.getElementById('btn-theme').textContent = theme === 'dark' ? '☀️ White' : '🌙 Black';
  }
  function applyLang() {
    document.documentElement.setAttribute('data-lang', lang);
    localStorage.setItem('platform_lang', lang);
    document.getElementById('btn-lang').textContent = { bilingual: 'EN+AR', ar: 'عربي', en: 'EN' }[lang];
  }
  function updateSound() {
    document.getElementById('btn-sound').textContent = SoundFX.isEnabled() ? '🔊' : '🔇';
  }

  function renderAll() {
    renderTopStatus();
    renderMissions();
    renderIDE();
  }

  // ---------------- BOOTSTRAP ----------------
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(); applyLang(); updateSound(); updateGuideVis();
    renderGuide(); renderAll(); initMapper(); renderTickets(); renderCheatModal();

    const igEd = document.getElementById('ig-editor');
    igEd.value = repo.files['.gitignore'].content;
    renderIgnoreLab();
    igEd.addEventListener('input', () => { SoundFX.key(); renderIgnoreLab(); });
    document.getElementById('btn-ig-best').addEventListener('click', () => {
      igEd.value = '# Best practice .gitignore\n.env\n*.log\nnode_modules/\n.DS_Store';
      SoundFX.success(); renderIgnoreLab();
    });

    // Top controls
    document.getElementById('btn-theme').addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      applyTheme(); SoundFX.toggle(theme === 'light');
      showPlatformToast(theme === 'dark' ? '🌙 Black Mode' : '☀️ White Mode');
    });
    document.getElementById('btn-lang').addEventListener('click', () => {
      const o = ['bilingual', 'ar', 'en'];
      lang = o[(o.indexOf(lang) + 1) % 3];
      applyLang(); SoundFX.toggle(true);
    });
    document.getElementById('btn-sound').addEventListener('click', () => {
      SoundFX.setEnabled(!SoundFX.isEnabled()); updateSound();
    });
    document.getElementById('btn-toggle-guide').addEventListener('click', () => {
      guideOpen = !guideOpen; updateGuideVis(); SoundFX.toggle(guideOpen);
    });
    document.getElementById('btn-close-guide').addEventListener('click', () => {
      guideOpen = false; updateGuideVis(); SoundFX.toggle(false);
    });
    document.getElementById('btn-mode-toggle').addEventListener('click', () => {
      missionsVisible = !missionsVisible;
      document.getElementById('missions-bar').classList.toggle('hidden', !missionsVisible);
      document.getElementById('btn-mode-toggle').textContent = missionsVisible ? '🎯 Missions' : '🧪 Sandbox';
      SoundFX.toggle(missionsVisible);
    });
    document.getElementById('btn-cheatsheet').addEventListener('click', () => {
      document.getElementById('cheat-modal').classList.add('open'); SoundFX.toggle(true);
    });
    document.getElementById('cheat-close').addEventListener('click', () => {
      document.getElementById('cheat-modal').classList.remove('open'); SoundFX.toggle(false);
    });

    // Guide Nav
    document.getElementById('g-prev').addEventListener('click', () => { if (activeGuideIdx > 0) { activeGuideIdx--; SoundFX.click(); renderGuide(); } });
    document.getElementById('g-next').addEventListener('click', () => { if (activeGuideIdx < GUIDE_LESSONS.length - 1) { activeGuideIdx++; SoundFX.click(); renderGuide(); } });

    // Missions buttons
    document.getElementById('btn-m-hint').addEventListener('click', () => { hintOpen = !hintOpen; SoundFX.toggle(hintOpen); renderMissions(); });
    document.getElementById('btn-m-reset').addEventListener('click', () => {
      completedMissions.clear(); activeMissionIdx = 0; hintOpen = false;
      repo = initialRepo();
      SoundFX.toggle(false); renderAll();
      showPlatformToast('↻ Workbench & Missions Reset');
    });

    // Module tabs
    document.querySelectorAll('.wb-tab').forEach(b => b.addEventListener('click', () => {
      SoundFX.click(); switchTab(b.dataset.tab);
    }));

    // IDE Editor
    const codeArea = document.getElementById('code-area');
    codeArea.addEventListener('input', () => {
      repo.dirtyEditor = true;
      document.getElementById('unsaved-flag').style.display = 'inline-block';
      SoundFX.key();
    });
    const saveFile = () => {
      const f = repo.files[repo.activeFile];
      if (!f) return;
      f.content = codeArea.value;
      if (f.state === 'synced' || f.state === 'committed') f.state = 'modified';
      repo.dirtyEditor = false;
      document.getElementById('unsaved-flag').style.display = 'none';
      refreshIgnoredStates();
      addLog(`💾 Saved ${repo.activeFile} on PC (${f.state})`, 'info');
      SoundFX.save(); pulseZone(0); renderAll();
      showPlatformToast(`💾 Saved ${repo.activeFile}`);
    };
    document.getElementById('btn-save-file').addEventListener('click', saveFile);
    window.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveFile(); }
    });
    document.getElementById('btn-new-file').addEventListener('click', () => {
      const n = `feature-${Object.keys(repo.files).length}.js`;
      repo.files[n] = { content: `// New file ${n}\nconsole.log("Hello GitHub!");`, state: 'untracked' };
      repo.activeFile = n; repo.dirtyEditor = false;
      addLog(`📄 Created ${n} in Working Dir`, 'info');
      SoundFX.chip(); pulseZone(0); renderAll();
    });

    // Remote Online Edit Button
    document.getElementById('btn-remote-edit').addEventListener('click', () => {
      if (!repo.remoteUrl) repo.remoteUrl = 'https://github.com/alex/my-website.git';
      const h = hashId();
      repo.remoteCommits.push({ id: h, msg: 'Edit README.md directly on GitHub.com' });
      repo.remoteAhead = true;
      addLog(`☁️ Online commit ${h} created on GitHub.com! Try "git push" (to see rejected error) or run "git pull" to sync down.`, 'warn');
      SoundFX.toggle(true); pulseZone(3); renderAll();
    });

    // CLI Form & Chips
    const cliInp = document.getElementById('cli-input');
    cliInp.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp' && repo.cliHistory.length) {
        e.preventDefault();
        repo.historyIdx = Math.max(0, repo.historyIdx - 1);
        cliInp.value = repo.cliHistory[repo.historyIdx] || '';
      } else if (e.key === 'ArrowDown' && repo.cliHistory.length) {
        e.preventDefault();
        repo.historyIdx = Math.min(repo.cliHistory.length, repo.historyIdx + 1);
        cliInp.value = repo.cliHistory[repo.historyIdx] || '';
      } else { SoundFX.key(); }
    });
    document.getElementById('cli-form').addEventListener('submit', e => {
      e.preventDefault();
      runGit(cliInp.value);
      cliInp.value = '';
    });
    document.querySelectorAll('[data-quick-cmd]').forEach(btn => btn.addEventListener('click', () => {
      runGit(btn.dataset.quickCmd);
    }));

    document.getElementById('btn-map-reset').addEventListener('click', () => { SoundFX.chip(); initMapper(); });
  });
})();
