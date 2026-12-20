// Interactive Self-Learning Lab Engine (Static GitHub Pages + Mobile-First)
(() => {
  let LAB = null;
  let currentStepIdx = parseInt(localStorage.getItem('lab_step') || '0', 10) || 0;
  let completedTasks = new Set(JSON.parse(localStorage.getItem('lab_done') || '[]'));
  let theme = localStorage.getItem('lab_theme') || 'dark';
  let langMode = localStorage.getItem('lab_lang') || 'bilingual'; // 'bilingual' | 'ar' | 'en'

  // Particle FX Canvas
  const canvas = document.getElementById('fx-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function burst(x, y, count = 24) {
    if (!ctx) return;
    const palette = theme === 'dark'
      ? ['#FFFFFF', '#58A6FF', '#3FB950', '#D29922', '#BC8CFF']
      : ['#0A0B0E', '#0969DA', '#1A7F37', '#9A6700', '#8250DF'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = 2.4 + Math.random() * 5.2;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        size: 3 + Math.random() * 4.5,
        color: palette[i % palette.length],
        alpha: 1,
        decay: 0.018 + Math.random() * 0.016
      });
    }
  }

  function tickFX() {
    if (ctx && particles.length) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.alpha -= p.decay;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      particles = particles.filter(p => p.alpha > 0);
    } else if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tickFX);
  }
  requestAnimationFrame(tickFX);

  // Live Top Pipeline Strip FX
  function pulseZone(idx) {
    const zones = document.querySelectorAll('.pipe-node');
    zones.forEach((z, i) => {
      z.classList.remove('active-pulse');
      if (i === idx) {
        void z.offsetWidth;
        z.classList.add('active-pulse');
      }
    });
  }

  function animateFlow(fromIdx, toIdx) {
    const strip = document.getElementById('pipeline-strip');
    const zones = document.querySelectorAll('.pipe-node');
    if (!strip || !zones[fromIdx] || !zones[toIdx]) return;
    pulseZone(fromIdx);
    const sRect = strip.getBoundingClientRect();
    const r1 = zones[fromIdx].getBoundingClientRect();
    const r2 = zones[toIdx].getBoundingClientRect();

    const flyer = document.createElement('div');
    flyer.className = 'pipe-flyer';
    flyer.textContent = toIdx === 3 ? '🚀' : (fromIdx === 3 ? '📥' : '📄');
    flyer.style.left = `${r1.left - sRect.left + r1.width / 2}px`;
    strip.appendChild(flyer);

    requestAnimationFrame(() => {
      flyer.style.transform = `translateX(${(r2.left - r1.left)}px) scale(1.25)`;
      flyer.style.opacity = '0.95';
    });

    setTimeout(() => {
      pulseZone(toIdx);
      flyer.style.opacity = '0';
      setTimeout(() => flyer.remove(), 220);
    }, 520);
  }

  window.LabFX = { burst, pulseZone, animateFlow };

  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('lab_theme', theme);
    const btn = document.getElementById('btn-theme');
    if (btn) btn.innerHTML = theme === 'dark' ? '☀️ <span>Light</span>' : '🌙 <span>Black</span>';
  }

  function applyLang() {
    document.documentElement.setAttribute('data-lang', langMode);
    localStorage.setItem('lab_lang', langMode);
    const btn = document.getElementById('btn-lang');
    const labels = { bilingual: 'EN+AR', ar: 'عربي', en: 'EN' };
    if (btn) btn.textContent = labels[langMode] || 'EN+AR';
  }

  function updateSoundBtn() {
    const btn = document.getElementById('btn-sound');
    if (btn) btn.textContent = SoundFX.isEnabled() ? '🔊' : '🔇';
  }

  function saveProgress() {
    localStorage.setItem('lab_step', String(currentStepIdx));
    localStorage.setItem('lab_done', JSON.stringify([...completedTasks]));
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function matchCommand(input, block) {
    const clean = input.trim().replace(/\s+/g, ' ');
    const expected = block.expectedCommand.trim().replace(/\s+/g, ' ');
    if (clean === expected) return true;
    for (const alias of (block.acceptedAliases || [])) {
      if (alias.startsWith('regex:')) {
        const re = new RegExp(alias.slice(6), 'i');
        if (re.test(clean)) return true;
      } else if (clean === alias.trim().replace(/\s+/g, ' ')) {
        return true;
      }
    }
    return false;
  }

  function triggerSimEffect(effect) {
    switch (effect) {
      case 'stage': SoundFX.stage(); animateFlow(0, 1); break;
      case 'commit': SoundFX.commit(); animateFlow(1, 2); break;
      case 'push': SoundFX.push(); animateFlow(2, 3); break;
      case 'pull': SoundFX.pull(); animateFlow(3, 0); break;
      case 'unstage': SoundFX.unstage(); animateFlow(1, 0); break;
      default: SoundFX.success(); pulseZone(0); break;
    }
  }

  // ---------- BLOCK RENDERERS ----------
  function renderConceptCard(b) {
    const el = document.createElement('section');
    el.className = 'card concept-card anim-in';
    el.innerHTML = `
      <div class="card-badge">💡 Concept / الفكرة العملية</div>
      <h3 class="en-block" dir="ltr">${escapeHtml(b.title)}</h3>
      ${b.translation ? `<h4 class="ar-block" dir="rtl">${escapeHtml(b.translation)}</h4>` : ''}
      <div class="concept-body en-block" dir="ltr">${b.bodyHtml || ''}</div>
      ${b.translationHtml ? `<div class="concept-body ar-block ar-box" dir="rtl">${b.translationHtml}</div>` : ''}
      ${b.formulaHtml ? `<div class="formula-box" dir="ltr">${b.formulaHtml}</div>` : ''}
      ${(b.keyPoints && b.keyPoints.length) ? `
        <ul class="key-points">
          ${b.keyPoints.map(k => `<li>${escapeHtml(k)}</li>`).join('')}
        </ul>
      ` : ''}
    `;
    return el;
  }

  function renderInteractiveSvg(b) {
    const el = document.createElement('section');
    el.className = 'card svg-card anim-in';
    el.innerHTML = `
      <div class="card-badge">🗺️ Interactive Map / خريطة تفاعلية</div>
      <h3 class="en-block" dir="ltr">${escapeHtml(b.title)}</h3>
      ${b.translation ? `<p class="ar-block sub-ar" dir="rtl">${escapeHtml(b.translation)}</p>` : ''}
      <div class="svg-stage" dir="ltr">${b.svgHtml}</div>
      <div class="hotspot-pills">
        ${(b.hotspots || []).map((h, i) => `<button class="hs-pill" data-hs="${i}">${escapeHtml(h.label)}</button>`).join('')}
      </div>
      <div class="hotspot-detail" id="hs-detail">
        👆 اضغط على أي محطة في الرسم أو الأزرار أعلاه لعرض شرحها التفاعلي.
      </div>
    `;

    const detail = el.querySelector('#hs-detail');
    function selectHotspot(idx) {
      const h = b.hotspots[idx];
      if (!h) return;
      SoundFX.chip();
      pulseZone(idx);
      el.querySelectorAll('.hs-pill').forEach((p, i) => p.classList.toggle('active', i === idx));
      el.querySelectorAll('.svg-zone').forEach((z, i) => z.classList.toggle('selected', i === idx));
      detail.innerHTML = `<strong>${escapeHtml(h.label)}</strong><p>${escapeHtml(h.detail)}</p>`;
      detail.classList.remove('pop-flash');
      void detail.offsetWidth;
      detail.classList.add('pop-flash');
    }

    el.querySelectorAll('.hs-pill').forEach(p => {
      p.addEventListener('click', () => selectHotspot(Number(p.dataset.hs)));
    });
    el.querySelectorAll('.svg-zone').forEach(z => {
      z.style.cursor = 'pointer';
      z.addEventListener('click', () => selectHotspot(Number(z.dataset.hotspot)));
    });

    return el;
  }

  function renderGuidedTerminal(b, taskKey) {
    const isDone = completedTasks.has(taskKey);
    const el = document.createElement('section');
    el.className = `card term-card anim-in ${isDone ? 'task-completed' : ''}`;
    el.innerHTML = `
      <div class="card-head-row">
        <span class="card-badge">⌨️ Hands-On Terminal / تطبيق عملي</span>
        <span class="done-pill">${isDone ? '✅ Completed' : '⚡ Try it'}</span>
      </div>
      <h3 class="en-block" dir="ltr">${escapeHtml(b.title)}</h3>
      ${b.translation ? `<h4 class="ar-block" dir="rtl">${escapeHtml(b.translation)}</h4>` : ''}
      <p class="task-desc en-block" dir="ltr">${escapeHtml(b.task)}</p>
      ${b.taskTranslation ? `<p class="task-desc ar-block" dir="rtl">${escapeHtml(b.taskTranslation)}</p>` : ''}

      <div class="terminal-box" dir="ltr">
        <div class="term-bar">
          <span class="dot d1"></span><span class="dot d2"></span><span class="dot d3"></span>
          <span class="term-title">~/my-website (git)</span>
          <div class="term-tools">
            <button type="button" class="mini-btn" data-act="hint">💡 Hint</button>
            <button type="button" class="mini-btn" data-act="fill">⚡ Fill</button>
          </div>
        </div>
        <div class="chip-builder">
          <span class="chip-hint-lbl">📱 Mobile Tap Builder:</span>
          ${(b.chips || []).map(c => `<button type="button" class="token-chip" data-token="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
          <button type="button" class="token-chip clear-chip" data-act="clear">⌫</button>
        </div>
        <form class="term-form">
          <span class="term-prompt">$</span>
          <input type="text" class="term-input" value="${isDone ? escapeHtml(b.expectedCommand) : ''}" placeholder="Type command or tap chips above..." autocomplete="off" autocapitalize="off" spellcheck="false" />
          <button type="submit" class="term-run-btn">Run ↵</button>
        </form>
        <pre class="term-output ${isDone ? 'show ok' : ''}">${isDone ? escapeHtml(b.simulatedOutput) : ''}</pre>
      </div>
      <div class="term-explain ${isDone ? 'show' : ''}">💡 ${escapeHtml(b.explanation || '')}</div>
    `;

    const form = el.querySelector('.term-form');
    const inp = el.querySelector('.term-input');
    const out = el.querySelector('.term-output');
    const exp = el.querySelector('.term-explain');
    const donePill = el.querySelector('.done-pill');

    inp.addEventListener('keydown', () => SoundFX.key());

    el.querySelectorAll('.token-chip[data-token]').forEach(ch => {
      ch.addEventListener('click', () => {
        SoundFX.chip();
        const tok = ch.dataset.token;
        inp.value = inp.value.trim() ? `${inp.value.trim()} ${tok}` : tok;
        ch.classList.add('tapped');
        setTimeout(() => ch.classList.remove('tapped'), 220);
        inp.focus();
      });
    });

    el.querySelector('[data-act="clear"]').addEventListener('click', () => {
      SoundFX.click();
      inp.value = '';
      inp.focus();
    });

    el.querySelector('[data-act="hint"]').addEventListener('click', () => {
      SoundFX.toggle(true);
      out.className = 'term-output show info';
      out.textContent = `💡 Expected pattern: ${b.expectedCommand}`;
    });

    el.querySelector('[data-act="fill"]').addEventListener('click', () => {
      SoundFX.chip();
      inp.value = b.expectedCommand;
      inp.focus();
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (matchCommand(inp.value, b)) {
        out.className = 'term-output show ok';
        out.textContent = b.simulatedOutput;
        exp.classList.add('show');
        el.classList.add('task-completed');
        donePill.textContent = '✅ Completed';
        completedTasks.add(taskKey);
        saveProgress();
        updateProgressUI();
        triggerSimEffect(b.simEffect);
        const rect = form.getBoundingClientRect();
        burst(rect.left + rect.width / 2, rect.top, 26);
      } else {
        out.className = 'term-output show err';
        out.textContent = `✗ Not quite: "${inp.value.trim()}"\nHint: Tap the mobile chips above or click 💡 Hint!`;
        SoundFX.error();
        el.classList.remove('shake');
        void el.offsetWidth;
        el.classList.add('shake');
      }
    });

    return el;
  }

  function renderCodeSandbox(b) {
    const sampleFiles = [
      { name: 'index.html', desc: 'Website page' },
      { name: 'style.css', desc: 'Stylesheet' },
      { name: '.env', desc: 'Secret API keys ⚠️' },
      { name: 'debug.log', desc: 'Local error log' },
      { name: 'node_modules/pkg.js', desc: 'Heavy library folder (200MB)' },
      { name: '.DS_Store', desc: 'Mac system cache' }
    ];

    const el = document.createElement('section');
    el.className = 'card sandbox-card anim-in';
    el.innerHTML = `
      <div class="card-badge">🧪 Interactive Sandbox / مختبر تجريبي</div>
      <h3 class="en-block" dir="ltr">${escapeHtml(b.title)}</h3>
      ${b.translation ? `<h4 class="ar-block" dir="rtl">${escapeHtml(b.translation)}</h4>` : ''}
      <p class="task-desc" dir="rtl">${escapeHtml(b.experimentPrompt || '')}</p>
      <div class="sandbox-grid">
        <div class="sb-editor" dir="ltr">
          <div class="sb-head">
            <span>📄 .gitignore</span>
            <button type="button" class="mini-btn" id="sb-sol">✨ Best Practice</button>
          </div>
          <textarea class="sb-textarea" rows="6" spellcheck="false">${escapeHtml(b.starterCode || '')}</textarea>
        </div>
        <div class="sb-preview">
          <div class="sb-head"><span>🔍 Live GitHub Upload Filter</span></div>
          <div class="sb-file-results"></div>
        </div>
      </div>
    `;

    const ta = el.querySelector('.sb-textarea');
    const res = el.querySelector('.sb-file-results');

    function isIgnored(file, rules) {
      for (let r of rules) {
        r = r.trim();
        if (!r || r.startsWith('#')) continue;
        if (r.endsWith('/') && file.startsWith(r)) return true;
        if (r.startsWith('*.') && file.endsWith(r.slice(1))) return true;
        if (file === r) return true;
      }
      return false;
    }

    function evaluate() {
      const rules = ta.value.split('\n');
      res.innerHTML = sampleFiles.map(f => {
        const ign = isIgnored(f.name, rules);
        return `
          <div class="sb-file-row ${ign ? 'ignored' : 'uploaded'}">
            <span dir="ltr"><code>${f.name}</code> <small>${f.desc}</small></span>
            <span class="sim-badge ${ign ? 'b-ign' : 'b-synced'}">${ign ? '🚫 Ignored (Safe)' : '☁️ Will Push'}</span>
          </div>
        `;
      }).join('');
    }

    ta.addEventListener('input', () => { SoundFX.key(); evaluate(); });
    el.querySelector('#sb-sol').addEventListener('click', () => {
      ta.value = b.solutionCode;
      SoundFX.success();
      evaluate();
    });
    evaluate();
    return el;
  }

  function renderScenario(b) {
    const el = document.createElement('section');
    el.className = 'card scenario-card anim-in';
    el.innerHTML = `
      <div class="card-badge">🛠️ Real-World Scenario / تشخيص خطأ واقعي</div>
      <h3 class="en-block" dir="ltr">${escapeHtml(b.title)}</h3>
      ${b.translation ? `<h4 class="ar-block" dir="rtl">${escapeHtml(b.translation)}</h4>` : ''}
      <div class="scen-problem en-block" dir="ltr"><strong>Problem:</strong> ${escapeHtml(b.problem)}</div>
      ${b.problemTranslation ? `<div class="scen-problem ar-block" dir="rtl"><strong>المشكلة:</strong> ${escapeHtml(b.problemTranslation)}</div>` : ''}
      <button type="button" class="btn-reveal">🔎 Reveal Step-by-Step Diagnosis / اكشف خطوات الحل</button>
      <div class="scen-solution">
        <ol class="diag-list">
          ${(b.diagnosisSteps || []).map(s => `<li>${escapeHtml(s)}</li>`).join('')}
        </ol>
        <div class="best-decision">
          <div><strong>✅ Optimal Move:</strong> <code dir="ltr">${escapeHtml(b.bestDecision)}</code></div>
          <p>${escapeHtml(b.why)}</p>
        </div>
      </div>
    `;
    const btn = el.querySelector('.btn-reveal');
    const sol = el.querySelector('.scen-solution');
    btn.addEventListener('click', () => {
      const open = sol.classList.toggle('open');
      SoundFX.toggle(open);
      btn.textContent = open ? '▲ Hide Diagnosis / إخفاء الحل' : '🔎 Reveal Step-by-Step Diagnosis / اكشف خطوات الحل';
    });
    return el;
  }

  function renderVirtualWorkbench(b) {
    const el = document.createElement('section');
    el.className = 'card workbench-card anim-in';
    el.innerHTML = `
      <div class="card-badge">🚀 Virtual Environment / بيئة المحاكاة المباشرة</div>
      <h3 class="en-block" dir="ltr">${escapeHtml(b.title)}</h3>
      ${b.translation ? `<h4 class="ar-block" dir="rtl">${escapeHtml(b.translation)}</h4>` : ''}
      <p class="task-desc" dir="rtl">${escapeHtml(b.mission || '')}</p>
      <div class="sim-mount"></div>
    `;
    GitSim.mount(el.querySelector('.sim-mount'));
    return el;
  }

  function renderExternalLab(b) {
    const el = document.createElement('section');
    el.className = 'card ext-card anim-in';
    el.innerHTML = `
      <div class="card-badge">🌐 External Interactive Lab / مختبر خارجي موثوق</div>
      <h3 dir="ltr">${escapeHtml(b.title)} <small>(${escapeHtml(b.provider)})</small></h3>
      <p dir="rtl">${escapeHtml(b.prompt || '')}</p>
      <div class="ext-actions">
        <a href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer" class="btn-primary">Open ${escapeHtml(b.provider)} ↗</a>
      </div>
    `;
    el.querySelector('a').addEventListener('click', () => SoundFX.click());
    return el;
  }

  function renderCheatSheet(b) {
    const el = document.createElement('section');
    el.className = 'card cheat-card anim-in';
    el.innerHTML = `
      <div class="card-badge">📋 Pocket Cheat Sheet / البطاقة المرجعية السريعة</div>
      <h3 class="en-block" dir="ltr">${escapeHtml(b.title)}</h3>
      ${b.translation ? `<h4 class="ar-block" dir="rtl">${escapeHtml(b.translation)}</h4>` : ''}
      <div class="cmd-grid">
        ${(b.commands || []).map(c => `
          <div class="cmd-item">
            <div class="cmd-top" dir="ltr">
              <code>${escapeHtml(c.cmd)}</code>
              <button type="button" class="copy-btn" data-copy="${escapeHtml(c.cmd)}">📋 Copy</button>
            </div>
            <div class="cmd-desc">${escapeHtml(c.desc)}</div>
          </div>
        `).join('')}
      </div>
      ${(b.mistakesToAvoid && b.mistakesToAvoid.length) ? `
        <div class="cheat-sub">
          <h4>⚠️ Common Mistakes to Avoid / أخطاء شائعة تجنّبها</h4>
          <ul>${b.mistakesToAvoid.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
        </div>
      ` : ''}
      ${(b.nextSteps && b.nextSteps.length) ? `
        <div class="cheat-sub">
          <h4>🚀 Next Practical Steps / خطواتك القادمة</h4>
          <ul>${b.nextSteps.map(n => `<li>${escapeHtml(n)}</li>`).join('')}</ul>
        </div>
      ` : ''}
    `;

    el.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.dataset.copy;
        navigator.clipboard?.writeText(text).catch(() => {});
        SoundFX.chip();
        showToast(`Copied: ${text}`);
      });
    });
    return el;
  }

  // ---------- STEP & NAVIGATION RENDER ----------
  function updateProgressUI() {
    if (!LAB) return;
    const totalTerminals = LAB.steps.reduce((acc, s) => acc + s.blocks.filter(b => b.type === 'guided_terminal').length, 0);
    const pct = totalTerminals ? Math.round((completedTasks.size / totalTerminals) * 100) : 0;
    const bar = document.getElementById('prog-fill');
    const lbl = document.getElementById('prog-label');
    if (bar) bar.style.width = `${Math.max(pct, Math.round(((currentStepIdx + 1) / LAB.steps.length) * 100))}%`;
    if (lbl) lbl.textContent = `Step ${currentStepIdx + 1}/${LAB.steps.length} • ${completedTasks.size}/${totalTerminals} Commands`;
  }

  function renderDrawer() {
    const list = document.getElementById('drawer-list');
    if (!list || !LAB) return;
    list.innerHTML = LAB.steps.map((s, idx) => `
      <button class="drawer-item ${idx === currentStepIdx ? 'active' : ''}" data-step-idx="${idx}">
        <span class="di-num">${idx + 1}</span>
        <span class="di-txt">
          <strong dir="ltr">${escapeHtml(s.title)}</strong>
          <small dir="rtl">${escapeHtml(s.translation || '')}</small>
        </span>
      </button>
    `).join('');
    list.querySelectorAll('.drawer-item').forEach(btn => {
      btn.addEventListener('click', () => {
        goToStep(Number(btn.dataset.stepIdx));
        toggleDrawer(false);
      });
    });
  }

  function toggleDrawer(force) {
    const d = document.getElementById('steps-drawer');
    if (!d) return;
    const open = typeof force === 'boolean' ? force : !d.classList.contains('open');
    d.classList.toggle('open', open);
    SoundFX.toggle(open);
  }

  function renderStep() {
    if (!LAB) return;
    const step = LAB.steps[currentStepIdx];
    const container = document.getElementById('step-container');
    container.innerHTML = '';

    // Hero cover on Step 1
    if (currentStepIdx === 0) {
      const hero = document.createElement('div');
      hero.className = 'hero-banner anim-in';
      hero.innerHTML = `
        <img src="${escapeHtml(LAB.meta.coverImage)}" alt="GitHub Sync Lab Cover" class="hero-img" />
        <div class="hero-meta">
          <div class="hero-tags">${LAB.meta.tags.map(t => `<span>#${escapeHtml(t)}</span>`).join('')}</div>
          <h1 dir="ltr">${escapeHtml(LAB.meta.title)}</h1>
          <p dir="rtl">${escapeHtml(LAB.meta.subtitle)}</p>
        </div>
      `;
      container.appendChild(hero);
    }

    const head = document.createElement('div');
    head.className = 'step-header anim-in';
    head.innerHTML = `
      <div class="step-pill">STEP ${currentStepIdx + 1} OF ${LAB.steps.length}</div>
      <h2 class="en-block" dir="ltr">${escapeHtml(step.title)}</h2>
      ${step.translation ? `<h3 class="ar-block" dir="rtl">${escapeHtml(step.translation)}</h3>` : ''}
      <p class="step-obj en-block" dir="ltr">🎯 ${escapeHtml(step.objective)}</p>
      ${step.objectiveTranslation ? `<p class="step-obj ar-block" dir="rtl">🎯 ${escapeHtml(step.objectiveTranslation)}</p>` : ''}
    `;
    container.appendChild(head);

    step.blocks.forEach((b, bIdx) => {
      const taskKey = `${step.id}-b${bIdx}`;
      let node = null;
      if (b.type === 'concept_card') node = renderConceptCard(b);
      else if (b.type === 'interactive_svg') node = renderInteractiveSvg(b);
      else if (b.type === 'guided_terminal') node = renderGuidedTerminal(b, taskKey);
      else if (b.type === 'code_sandbox') node = renderCodeSandbox(b);
      else if (b.type === 'scenario_walkthrough') node = renderScenario(b);
      else if (b.type === 'virtual_workbench') node = renderVirtualWorkbench(b);
      else if (b.type === 'external_lab') node = renderExternalLab(b);
      else if (b.type === 'cheat_sheet') node = renderCheatSheet(b);
      if (node) container.appendChild(node);
    });

    // Bottom navigation state
    const prevBtn = document.getElementById('nav-prev');
    const nextBtn = document.getElementById('nav-next');
    if (prevBtn) prevBtn.disabled = currentStepIdx === 0;
    if (nextBtn) {
      nextBtn.textContent = currentStepIdx === LAB.steps.length - 1 ? '🎉 Finish' : 'Next ➔';
    }

    updateProgressUI();
    renderDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goToStep(idx) {
    if (!LAB) return;
    if (idx < 0 || idx >= LAB.steps.length) return;
    currentStepIdx = idx;
    saveProgress();
    SoundFX.click();
    renderStep();
  }

  async function init() {
    applyTheme();
    applyLang();
    updateSoundBtn();

    // Load JSON via fetch on GitHub Pages, fallback to bundled JS for offline file://
    try {
      const res = await fetch('data/git-github-sync-lab.json');
      if (res.ok) LAB = await res.json();
    } catch (_) {}
    if (!LAB && window.__LAB_DATA__) {
      LAB = window.__LAB_DATA__;
    }
    if (!LAB) {
      document.getElementById('step-container').innerHTML = '<div class="card">Error loading lab data.</div>';
      return;
    }

    if (currentStepIdx >= LAB.steps.length) currentStepIdx = 0;

    // Bind Top Controls
    document.getElementById('btn-theme').addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      SoundFX.toggle(theme === 'light');
      showToast(theme === 'dark' ? '🌙 Black Mode Activated' : '☀️ White Mode Activated');
    });

    document.getElementById('btn-lang').addEventListener('click', () => {
      const order = ['bilingual', 'ar', 'en'];
      langMode = order[(order.indexOf(langMode) + 1) % order.length];
      applyLang();
      SoundFX.toggle(true);
    });

    document.getElementById('btn-sound').addEventListener('click', () => {
      SoundFX.setEnabled(!SoundFX.isEnabled());
      updateSoundBtn();
      showToast(SoundFX.isEnabled() ? '🔊 Sound FX ON' : '🔇 Sound FX Muted');
    });

    // Bottom Bar
    document.getElementById('nav-prev').addEventListener('click', () => goToStep(currentStepIdx - 1));
    document.getElementById('nav-next').addEventListener('click', () => {
      if (currentStepIdx === LAB.steps.length - 1) {
        SoundFX.fanfare();
        burst(window.innerWidth / 2, window.innerHeight / 2, 60);
        showToast('🎉 Awesome work! You completed the Git ↔ GitHub Lab!');
      } else {
        goToStep(currentStepIdx + 1);
      }
    });
    document.getElementById('nav-steps').addEventListener('click', () => toggleDrawer());
    document.getElementById('nav-sim').addEventListener('click', () => {
      goToStep(LAB.steps.length - 1);
      showToast('🚀 Jumped to Live PC ↔ GitHub Simulator');
    });
    document.getElementById('drawer-close').addEventListener('click', () => toggleDrawer(false));

    // Pipe nodes interactive tap
    document.querySelectorAll('.pipe-node').forEach((n, i) => {
      n.addEventListener('click', () => {
        SoundFX.chip();
        pulseZone(i);
      });
    });

    renderStep();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
