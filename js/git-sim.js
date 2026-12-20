// Interactive Virtual PC <-> Git <-> GitHub Sync Simulator
const GitSim = (() => {
  const defaultState = () => ({
    files: [
      { name: 'index.html', status: 'synced', version: 1, ignored: false },
      { name: 'style.css', status: 'synced', version: 1, ignored: false },
      { name: 'README.md', status: 'synced', version: 1, ignored: false },
      { name: '.env', status: 'ignored', version: 1, ignored: true }
    ],
    localCommits: [{ id: 'a1b2c3d', msg: 'Initial commit', pushed: true }],
    remoteCommits: [{ id: 'a1b2c3d', msg: 'Initial commit' }],
    remoteAhead: false,
    missions: { edited: false, committed: false, pulled: false, pushed: false },
    celebrated: false,
    log: [
      { type: 'info', text: '💻 Virtual Repo ~/my-website linked to ☁️ github.com/alex/my-website.git (main)' },
      { type: 'muted', text: 'Tip: Tap "✏️ Edit PC File" or "+ New File", then run commands below!' }
    ]
  });

  let state = defaultState();
  let mountEl = null;

  function shortHash() {
    return Math.random().toString(16).slice(2, 9);
  }

  function addLog(text, type = 'out') {
    state.log.push({ type, text });
    if (state.log.length > 40) state.log.shift();
  }

  function animateBridge(direction) {
    if (!mountEl) return;
    const bridge = mountEl.querySelector('.sim-bridge-track');
    if (!bridge) return;
    const packet = document.createElement('div');
    packet.className = `sim-packet ${direction === 'up' ? 'fly-up' : 'fly-down'}`;
    packet.textContent = direction === 'up' ? '📦➜☁️' : '☁️➜💻';
    bridge.appendChild(packet);
    setTimeout(() => packet.remove(), 950);
  }

  function checkVictory() {
    const m = state.missions;
    if (m.edited && m.committed && m.pulled && m.pushed && !state.celebrated) {
      state.celebrated = true;
      SoundFX.fanfare();
      if (window.LabFX) window.LabFX.burst(window.innerWidth / 2, window.innerHeight / 2, 55);
      addLog('🏆 MISSION COMPLETE! You mastered the full PC ↔ GitHub sync loop!', 'ok');
    }
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    addLog(`$ ${cmd}`, 'cmd');

    if (cmd === 'clear') {
      state.log = [];
      SoundFX.click();
      render();
      return;
    }

    if (cmd === 'help') {
      addLog('Available: git status | git add . | git commit -m "msg" | git push | git pull | git log | git restore --staged <file> | clear', 'info');
      SoundFX.click();
      render();
      return;
    }

    if (cmd === 'git status') {
      const staged = state.files.filter(f => f.status === 'staged').map(f => f.name);
      const modified = state.files.filter(f => f.status === 'modified' || f.status === 'untracked').map(f => `${f.name} (${f.status})`);
      const unpushed = state.localCommits.filter(c => !c.pushed).length;
      let out = `On branch main\n`;
      if (unpushed > 0) out += `Your branch is ahead of 'origin/main' by ${unpushed} commit(s).\n`;
      if (state.remoteAhead) out += `⚠️ Remote 'origin/main' has new online edits (run git pull!).\n`;
      if (staged.length) out += `Changes to be committed:\n  ✓ ${staged.join(', ')}\n`;
      if (modified.length) out += `Not staged yet:\n  • ${modified.join(', ')}\n`;
      if (!staged.length && !modified.length) out += `nothing to commit, working tree clean`;
      addLog(out.trim(), 'out');
      SoundFX.click();
      if (window.LabFX) window.LabFX.pulseZone(0);
      render();
      return;
    }

    if (cmd === 'git add .' || cmd === 'git add -A' || cmd.startsWith('git add ')) {
      const target = cmd.replace(/^git\s+add\s+/, '').trim();
      let count = 0;
      state.files.forEach(f => {
        if (f.ignored) return;
        if (target === '.' || target === '-A' || target === f.name) {
          if (f.status === 'modified' || f.status === 'untracked') {
            f.status = 'staged';
            count++;
          }
        }
      });
      if (count > 0) {
        addLog(`📦 Staged ${count} file(s) → ready for git commit!`, 'ok');
        SoundFX.stage();
        if (window.LabFX) window.LabFX.animateFlow(0, 1);
      } else {
        addLog('Nothing new to stage (edit or create a PC file first!).', 'warn');
        SoundFX.error();
      }
      render();
      return;
    }

    const commitMatch = cmd.match(/^git\s+commit\s+-m\s+["'](.+)["']$/);
    if (commitMatch) {
      const staged = state.files.filter(f => f.status === 'staged');
      if (!staged.length) {
        addLog('nothing added to commit! Run "git add ." first.', 'err');
        SoundFX.error();
      } else {
        const hash = shortHash();
        staged.forEach(f => { f.status = 'committed'; });
        state.localCommits.push({ id: hash, msg: commitMatch[1], pushed: false });
        state.missions.committed = true;
        addLog(`[main ${hash}] ${commitMatch[1]} (${staged.length} file(s) committed locally)`, 'ok');
        SoundFX.commit();
        if (window.LabFX) window.LabFX.animateFlow(1, 2);
      }
      checkVictory();
      render();
      return;
    }

    if (cmd === 'git push' || cmd === 'git push origin main' || cmd === 'git push -u origin main') {
      if (state.remoteAhead) {
        addLog('! [rejected] main -> main (fetch first)\nerror: GitHub has newer edits! Run "git pull" first, then "git push".', 'err');
        SoundFX.error();
        render();
        return;
      }
      const unpushed = state.localCommits.filter(c => !c.pushed);
      if (!unpushed.length) {
        addLog('Everything up-to-date on GitHub.', 'info');
        SoundFX.click();
      } else {
        unpushed.forEach(c => {
          c.pushed = true;
          state.remoteCommits.push({ id: c.id, msg: c.msg });
        });
        state.files.forEach(f => { if (f.status === 'committed') f.status = 'synced'; });
        state.missions.pushed = true;
        addLog(`🚀 Pushed ${unpushed.length} commit(s) to origin/main → GitHub is 100% synced!`, 'ok');
        SoundFX.push();
        animateBridge('up');
        if (window.LabFX) {
          window.LabFX.animateFlow(2, 3);
          window.LabFX.burst(window.innerWidth * 0.7, window.innerHeight * 0.45, 28);
        }
      }
      checkVictory();
      render();
      return;
    }

    if (cmd === 'git pull' || cmd === 'git pull origin main') {
      if (!state.remoteAhead) {
        addLog('Already up to date. (Try clicking "☁️ Edit on GitHub.com" first!)', 'info');
        SoundFX.click();
      } else {
        state.remoteAhead = false;
        const latestRemote = state.remoteCommits[state.remoteCommits.length - 1];
        if (!state.localCommits.find(c => c.id === latestRemote.id)) {
          state.localCommits.push({ id: latestRemote.id, msg: latestRemote.msg + ' (pulled)', pushed: true });
        }
        const readme = state.files.find(f => f.name === 'README.md');
        if (readme) readme.version++;
        state.missions.pulled = true;
        addLog(`☁️ → 💻 Pulled & merged remote commit ${latestRemote.id} into your PC folder!`, 'ok');
        SoundFX.pull();
        animateBridge('down');
        if (window.LabFX) window.LabFX.animateFlow(3, 0);
      }
      checkVictory();
      render();
      return;
    }

    if (cmd === 'git log' || cmd === 'git log --oneline') {
      const lines = [...state.localCommits].reverse().map((c, idx) =>
        `${c.id}${idx === 0 ? ' (HEAD -> main)' : ''} ${c.msg} ${c.pushed ? '☁️' : '💻(local only)'}`
      );
      addLog(lines.join('\n'), 'out');
      SoundFX.click();
      render();
      return;
    }

    if (cmd.startsWith('git restore --staged ')) {
      const fname = cmd.replace('git restore --staged ', '').trim();
      const f = state.files.find(x => x.name === fname && x.status === 'staged');
      if (f) {
        f.status = 'modified';
        addLog(`✓ Unstaged ${fname} safely (file preserved on PC).`, 'ok');
        SoundFX.unstage();
      } else {
        addLog(`File "${fname}" is not currently in Staging.`, 'warn');
        SoundFX.error();
      }
      render();
      return;
    }

    addLog(`Unknown or incomplete command: "${cmd}". Type "help" or tap a quick-command chip below.`, 'err');
    SoundFX.error();
    render();
  }

  function editLocalFile() {
    const f = state.files.find(x => x.name === 'index.html');
    if (f) {
      f.version++;
      f.status = 'modified';
      state.missions.edited = true;
      addLog(`✏️ Edited index.html on your PC (v${f.version}) → Status: Modified`, 'info');
      SoundFX.chip();
      if (window.LabFX) window.LabFX.pulseZone(0);
      render();
    }
  }

  function createLocalFile() {
    const idx = state.files.length;
    const name = `page-${idx}.js`;
    state.files.push({ name, status: 'untracked', version: 1, ignored: false });
    state.missions.edited = true;
    addLog(`📄 Created new file "${name}" on your PC → Status: Untracked`, 'info');
    SoundFX.chip();
    if (window.LabFX) window.LabFX.pulseZone(0);
    render();
  }

  function editRemoteGithub() {
    const hash = shortHash();
    state.remoteCommits.push({ id: hash, msg: 'Edit README.md on GitHub.com' });
    state.remoteAhead = true;
    addLog(`☁️ Online change saved on GitHub.com (commit ${hash})! Now try "git pull" (or see what happens if you push first!).`, 'warn');
    SoundFX.toggle(true);
    if (window.LabFX) window.LabFX.pulseZone(3);
    render();
  }

  function resetSim() {
    state = defaultState();
    SoundFX.toggle(false);
    render();
  }

  function badgeHTML(status) {
    const map = {
      synced: ['Synced ☁️', 'b-synced'],
      modified: ['Modified ✏️', 'b-mod'],
      untracked: ['New 📄', 'b-new'],
      staged: ['Staged 📦', 'b-staged'],
      committed: ['Local Commit 🗂️', 'b-comm'],
      ignored: ['Ignored 🚫', 'b-ign']
    };
    const [label, cls] = map[status] || [status, 'b-synced'];
    return `<span class="sim-badge ${cls}">${label}</span>`;
  }

  function render() {
    if (!mountEl) return;
    const m = state.missions;
    const doneCount = [m.edited, m.committed, m.pulled, m.pushed].filter(Boolean).length;

    mountEl.innerHTML = `
      <div class="sim-missions">
        <div class="sim-missions-head">
          <span>🎯 Mini-Lab Mission Progress (${doneCount}/4)</span>
          <button class="btn-ghost-sm" data-sim-action="reset">↻ Reset</button>
        </div>
        <div class="mission-grid">
          <div class="m-item ${m.edited ? 'done' : ''}">${m.edited ? '✅' : '⬜'} 1. Edit/Create PC File</div>
          <div class="m-item ${m.committed ? 'done' : ''}">${m.committed ? '✅' : '⬜'} 2. Stage & Commit</div>
          <div class="m-item ${m.pulled ? 'done' : ''}">${m.pulled ? '✅' : '⬜'} 3. GitHub Edit → Pull</div>
          <div class="m-item ${m.pushed ? 'done' : ''}">${m.pushed ? '✅' : '⬜'} 4. Push to GitHub</div>
        </div>
      </div>

      <div class="sim-split">
        <div class="sim-pane">
          <div class="sim-pane-head">
            <span>💻 My Computer (~/my-website)</span>
            <div class="sim-pane-actions">
              <button class="btn-chip-act" data-sim-action="edit">✏️ Edit File</button>
              <button class="btn-chip-act" data-sim-action="new">+ New</button>
            </div>
          </div>
          <div class="sim-filelist">
            ${state.files.map(f => `
              <div class="sim-file-row">
                <span class="sim-fname" dir="ltr">${f.name} <small>v${f.version}</small></span>
                ${badgeHTML(f.status)}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="sim-bridge">
          <div class="sim-bridge-track">
            <span class="bridge-label">PC ↔ Cloud Sync</span>
          </div>
          <div class="commit-strip" dir="ltr">
            ${state.localCommits.slice(-4).map(c => `
              <span class="c-node ${c.pushed ? 'pushed' : 'local'}" title="${c.msg}">● ${c.id.slice(0,5)}</span>
            `).join('<span class="c-line">─</span>')}
          </div>
        </div>

        <div class="sim-pane">
          <div class="sim-pane-head">
            <span>☁️ GitHub.com (origin/main)</span>
            <button class="btn-chip-act cloud" data-sim-action="remote-edit">☁️ Edit Online</button>
          </div>
          <div class="sim-remote-info">
            <div class="remote-stat">
              <span>Commits on GitHub:</span>
              <strong>${state.remoteCommits.length}</strong>
            </div>
            <div class="remote-stat">
              <span>Sync State:</span>
              <strong>${state.remoteAhead ? '⚠️ Remote Ahead (Pull needed!)' : (state.localCommits.some(c => !c.pushed) ? '⬆️ Local Ready to Push' : '✅ 100% Synced')}</strong>
            </div>
            <div class="remote-commits" dir="ltr">
              ${state.remoteCommits.slice(-3).reverse().map(c => `<div class="rc-row">☁️ <code>${c.id.slice(0,6)}</code> ${c.msg}</div>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="sim-terminal" dir="ltr">
        <div class="sim-term-out" id="sim-term-out">
          ${state.log.map(l => `<div class="log-line log-${l.type}">${escapeHtml(l.text)}</div>`).join('')}
        </div>
        <div class="sim-quick-chips">
          <button class="q-chip" data-sim-cmd="git status">git status</button>
          <button class="q-chip" data-sim-cmd="git add .">git add .</button>
          <button class="q-chip" data-sim-cmd='git commit -m "update"'>git commit -m "update"</button>
          <button class="q-chip" data-sim-cmd="git pull">git pull</button>
          <button class="q-chip" data-sim-cmd="git push">git push</button>
          <button class="q-chip" data-sim-cmd="git log --oneline">git log</button>
        </div>
        <form class="sim-input-row" id="sim-form">
          <span class="term-prompt">$</span>
          <input type="text" class="term-input" id="sim-input" placeholder="Type git command or tap a chip above..." autocomplete="off" autocapitalize="off" spellcheck="false" />
          <button type="submit" class="term-run-btn">Run ↵</button>
        </form>
      </div>
    `;

    const outBox = mountEl.querySelector('#sim-term-out');
    if (outBox) outBox.scrollTop = outBox.scrollHeight;

    mountEl.querySelectorAll('[data-sim-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.simAction;
        if (act === 'edit') editLocalFile();
        if (act === 'new') createLocalFile();
        if (act === 'remote-edit') editRemoteGithub();
        if (act === 'reset') resetSim();
      });
    });

    mountEl.querySelectorAll('[data-sim-cmd]').forEach(btn => {
      btn.addEventListener('click', () => runCommand(btn.dataset.simCmd));
    });

    const form = mountEl.querySelector('#sim-form');
    const inp = mountEl.querySelector('#sim-input');
    if (inp) {
      inp.addEventListener('keydown', () => SoundFX.key());
    }
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        runCommand(inp.value);
        inp.value = '';
      });
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  return {
    mount(el) {
      mountEl = el;
      render();
    }
  };
})();
