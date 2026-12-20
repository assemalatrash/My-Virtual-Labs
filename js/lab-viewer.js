// Universal Schema v1.0 JSON Self-Learning Lab Player
(() => {
  let LAB = null;
  let stepIdx = 0;
  let theme = localStorage.getItem('platform_theme') || 'dark';
  let lang = localStorage.getItem('platform_lang') || 'bilingual';

  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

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

  function matchCmd(inp, b) {
    const clean = inp.trim().replace(/\s+/g, ' ');
    if (clean === b.expectedCommand.trim().replace(/\s+/g, ' ')) return true;
    for (const a of (b.acceptedAliases || [])) {
      if (a.startsWith('regex:')) {
        if (new RegExp(a.slice(6), 'i').test(clean)) return true;
      } else if (clean === a.trim().replace(/\s+/g, ' ')) return true;
    }
    return false;
  }

  function renderBlock(b) {
    const el = document.createElement('section');
    el.className = 'card anim-in';

    if (b.type === 'concept_card') {
      el.innerHTML = `
        <div class="card-badge">💡 Concept / الفكرة الأساسية</div>
        <h3 class="en-block" dir="ltr">${esc(b.title)}</h3>
        ${b.translation ? `<h4 class="ar-block" dir="rtl">${esc(b.translation)}</h4>` : ''}
        <div class="en-block" dir="ltr">${b.bodyHtml || ''}</div>
        ${b.translationHtml ? `<div class="ar-block ar-box" dir="rtl">${b.translationHtml}</div>` : ''}
        ${b.formulaHtml ? `<div class="formula-box" dir="ltr">${esc(b.formulaHtml)}</div>` : ''}
        ${b.keyPoints?.length ? `<ul class="key-points">${b.keyPoints.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
      `;
    } else if (b.type === 'interactive_svg') {
      el.innerHTML = `
        <div class="card-badge">🗺️ Interactive Visual / مخطط تفاعلي</div>
        <h3 class="en-block" dir="ltr">${esc(b.title)}</h3>
        ${b.translation ? `<h4 class="ar-block" dir="rtl">${esc(b.translation)}</h4>` : ''}
        <div class="svg-stage" dir="ltr">${b.svgHtml}</div>
        <div class="hotspot-pills">${(b.hotspots || []).map((h, i) => `<button class="hs-pill" data-hs="${i}">${esc(h.label)}</button>`).join('')}</div>
        <div class="hotspot-detail">👆 اضغط على أي عنصر في المخطط أو الأزرار أعلاه لاستعراض التفاصيل.</div>
      `;
      const det = el.querySelector('.hotspot-detail');
      const pick = idx => {
        const h = b.hotspots[idx]; if (!h) return;
        SoundFX.chip();
        el.querySelectorAll('.hs-pill').forEach((p, i) => p.classList.toggle('active', i === idx));
        el.querySelectorAll('.svg-zone').forEach((z, i) => z.classList.toggle('selected', i === idx));
        det.innerHTML = `<strong>${esc(h.label)}</strong><p style="margin:4px 0 0">${esc(h.detail)}</p>`;
      };
      el.querySelectorAll('.hs-pill').forEach(p => p.addEventListener('click', () => pick(Number(p.dataset.hs))));
      el.querySelectorAll('.svg-zone').forEach(z => z.addEventListener('click', () => pick(Number(z.dataset.hotspot))));
    } else if (b.type === 'guided_terminal') {
      el.innerHTML = `
        <div class="card-badge">⌨️ Guided Terminal / طرفية تطبيقية</div>
        <h3 class="en-block" dir="ltr">${esc(b.title)}</h3>
        ${b.translation ? `<h4 class="ar-block" dir="rtl">${esc(b.translation)}</h4>` : ''}
        <p class="en-block" dir="ltr" style="margin:4px 0">${esc(b.task)}</p>
        ${b.taskTranslation ? `<p class="ar-block" dir="rtl" style="margin:4px 0;color:var(--muted)">${esc(b.taskTranslation)}</p>` : ''}
        <div class="terminal-box" dir="ltr">
          <div class="term-bar">
            <span class="dot d1"></span><span class="dot d2"></span><span class="dot d3"></span>
            <span class="term-title">~/lab</span>
            <button type="button" class="mini-btn" data-act="hint">💡 Hint</button>
            <button type="button" class="mini-btn" data-act="fill">⚡ Fill</button>
          </div>
          <div class="chip-builder">
            ${(b.chips || []).map(c => `<button type="button" class="token-chip" data-tok="${esc(c)}">${esc(c)}</button>`).join('')}
            <button type="button" class="token-chip" data-act="clr">⌫</button>
          </div>
          <form class="term-form">
            <span class="term-prompt">$</span>
            <input class="term-input" placeholder="Type command or tap chips..." autocomplete="off" autocapitalize="off" spellcheck="false"/>
            <button class="term-run-btn" type="submit">Run ↵</button>
          </form>
          <pre class="term-output"></pre>
        </div>
        <div class="term-explain">💡 ${esc(b.explanation || '')}</div>
      `;
      const inp = el.querySelector('.term-input'), out = el.querySelector('.term-output'), exp = el.querySelector('.term-explain');
      inp.addEventListener('keydown', () => SoundFX.key());
      el.querySelectorAll('[data-tok]').forEach(ch => ch.addEventListener('click', () => {
        SoundFX.chip();
        inp.value = inp.value.trim() ? `${inp.value.trim()} ${ch.dataset.tok}` : ch.dataset.tok;
        inp.focus();
      }));
      el.querySelector('[data-act="clr"]').addEventListener('click', () => { SoundFX.click(); inp.value = ''; });
      el.querySelector('[data-act="hint"]').addEventListener('click', () => { SoundFX.toggle(true); out.className = 'term-output show info'; out.textContent = `💡 Expected: ${b.expectedCommand}`; });
      el.querySelector('[data-act="fill"]').addEventListener('click', () => { SoundFX.chip(); inp.value = b.expectedCommand; });
      el.querySelector('.term-form').addEventListener('submit', e => {
        e.preventDefault();
        if (matchCmd(inp.value, b)) {
          out.className = 'term-output show ok'; out.textContent = b.simulatedOutput;
          exp.classList.add('show'); el.classList.add('task-completed');
          SoundFX.success();
          const r = inp.getBoundingClientRect();
          FXCanvas.burst(r.left + r.width / 2, r.top, 24);
        } else {
          out.className = 'term-output show err'; out.textContent = `✗ Try again or tap 💡 Hint!`;
          SoundFX.error(); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
        }
      });
    } else if (b.type === 'code_sandbox') {
      const isGitIgnore = b.language === 'gitignore';
      el.innerHTML = `
        <div class="card-badge">🧪 Interactive Code Sandbox</div>
        <h3 class="en-block" dir="ltr">${esc(b.title)}</h3>
        ${b.translation ? `<h4 class="ar-block" dir="rtl">${esc(b.translation)}</h4>` : ''}
        <p dir="rtl" style="font-size:0.86rem;color:var(--muted)">${esc(b.experimentPrompt || '')}</p>
        <div class="${isGitIgnore ? 'sandbox-grid' : ''}">
          <div class="sb-box" dir="ltr">
            <div class="sb-head"><span>📄 ${esc(b.language)}</span><button type="button" class="mini-btn" id="sb-best">✨ Solution</button></div>
            <textarea class="sb-textarea" rows="6" spellcheck="false">${esc(b.starterCode || '')}</textarea>
          </div>
          ${isGitIgnore ? `<div class="sb-box"><div class="sb-head"><span>🔍 Live GitHub Filter</span></div><div class="sb-res"></div></div>` : ''}
        </div>
      `;
      const ta = el.querySelector('.sb-textarea');
      const res = el.querySelector('.sb-res');
      const files = ['index.html', 'style.css', '.env', 'debug.log', 'node_modules/pkg.js', '.DS_Store'];
      const evalIgnore = () => {
        if (!res) return;
        const rules = ta.value.split('\n').map(x => x.trim()).filter(x => x && !x.startsWith('#'));
        res.innerHTML = files.map(f => {
          const ign = rules.some(r => (r.endsWith('/') && f.startsWith(r)) || (r.startsWith('*.') && f.endsWith(r.slice(1))) || f === r);
          return `<div class="sb-row"><code dir="ltr">${f}</code><span class="badge ${ign ? 'b-mut' : 'b-ok'}">${ign ? '🚫 Ignored' : '☁️ Will Push'}</span></div>`;
        }).join('');
      };
      ta.addEventListener('input', () => { SoundFX.key(); evalIgnore(); });
      el.querySelector('#sb-best').addEventListener('click', () => { ta.value = b.solutionCode || b.starterCode; SoundFX.success(); evalIgnore(); });
      evalIgnore();
    } else if (b.type === 'mapper_lab') {
      let pool = [...b.items].sort(() => Math.random() - 0.5);
      let sel = pool[0]?.name || null;
      const placed = {};
      b.categories.forEach(c => placed[c.id] = []);
      el.innerHTML = `
        <div class="card-badge">🧩 Interactive Classification Mapper</div>
        <h3 class="en-block" dir="ltr">${esc(b.title)}</h3>
        ${b.translation ? `<h4 class="ar-block" dir="rtl">${esc(b.translation)}</h4>` : ''}
        <div class="mapper-fb">👆 اختر بطاقة من اليسار ثم اضغط على التصنيف المناسب لها.</div>
        <div class="mapper-grid"><div class="mapper-pool"></div><div class="mapper-targets"></div></div>
      `;
      const fb = el.querySelector('.mapper-fb'), pEl = el.querySelector('.mapper-pool'), tEl = el.querySelector('.mapper-targets');
      const drawMapper = () => {
        pEl.innerHTML = pool.length
          ? pool.map(it => `<button class="m-card ${it.name === sel ? 'selected' : ''}" data-item="${esc(it.name)}">${esc(it.name)}</button>`).join('')
          : `<div style="grid-column:span 2;padding:18px;text-align:center;font-weight:800;color:var(--ok)">🏆 All ${b.items.length} items classified!</div>`;
        tEl.innerHTML = b.categories.map(c => `
          <div class="m-target" data-cat="${esc(c.id)}" style="border-left:4px solid ${c.color}">
            <div class="m-target-head"><span>${esc(c.label)}</span><small>${placed[c.id].length}</small></div>
            <div class="m-assigned">${placed[c.id].map(x => `<span class="m-pill">✓ ${esc(x)}</span>`).join('')}</div>
          </div>
        `).join('');
        pEl.querySelectorAll('.m-card').forEach(btn => btn.addEventListener('click', () => {
          sel = btn.dataset.item; SoundFX.chip(); drawMapper();
        }));
        tEl.querySelectorAll('.m-target').forEach(box => box.addEventListener('click', () => {
          if (!sel) return;
          const idx = pool.findIndex(x => x.name === sel);
          if (idx === -1) return;
          const item = pool[idx];
          if (item.target === box.dataset.cat) {
            pool.splice(idx, 1);
            placed[box.dataset.cat].push(item.name);
            sel = pool[0]?.name || null;
            fb.className = 'mapper-fb ok';
            fb.innerHTML = `✅ <strong>${esc(item.name)}</strong>: ${esc(item.why)}`;
            SoundFX.success();
            if (!pool.length) { SoundFX.fanfare(); FXCanvas.burst(window.innerWidth / 2, window.innerHeight / 2, 42); }
          } else {
            fb.className = 'mapper-fb err';
            fb.innerHTML = `✗ Not quite! Think carefully about where <strong>${esc(item.name)}</strong> operates.`;
            SoundFX.error();
          }
          drawMapper();
        }));
      };
      drawMapper();
    } else if (b.type === 'scenario_walkthrough') {
      el.innerHTML = `
        <div class="card-badge">🛠️ Real-World Diagnostic Ticket</div>
        <h3 class="en-block" dir="ltr">${esc(b.title)}</h3>
        ${b.translation ? `<h4 class="ar-block" dir="rtl">${esc(b.translation)}</h4>` : ''}
        <div class="scen-problem en-block" dir="ltr"><strong>Problem:</strong> ${esc(b.problem)}</div>
        ${b.problemTranslation ? `<div class="scen-problem ar-block" dir="rtl"><strong>المشكلة:</strong> ${esc(b.problemTranslation)}</div>` : ''}
        <button type="button" class="btn-reveal">🔎 Reveal Diagnosis / اكشف التشخيص والحل</button>
        <div class="scen-solution">
          <ol style="padding-left:18px;font-size:0.86rem">${(b.diagnosisSteps || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol>
          <div class="best-decision"><strong>✅ Optimal Move:</strong> <code dir="ltr">${esc(b.bestDecision)}</code><p style="margin:4px 0 0">${esc(b.why)}</p></div>
        </div>
      `;
      const btn = el.querySelector('.btn-reveal'), sol = el.querySelector('.scen-solution');
      btn.addEventListener('click', () => {
        const open = sol.classList.toggle('open');
        SoundFX.toggle(open);
        btn.textContent = open ? '▲ Hide Diagnosis' : '🔎 Reveal Diagnosis / اكشف التشخيص والحل';
      });
    } else if (b.type === 'external_lab') {
      el.innerHTML = `
        <div class="card-badge">🚀 Interactive Workbench / مختبر تطبيقي</div>
        <h3 dir="ltr">${esc(b.title)}</h3>
        <p dir="rtl" style="font-size:0.88rem;color:var(--muted)">${esc(b.prompt || '')}</p>
        <a href="${esc(b.url)}" class="ctrl-btn primary" onclick="SoundFX.push()">Open ${esc(b.provider)} ↗</a>
      `;
    } else if (b.type === 'cheat_sheet') {
      el.innerHTML = `
        <div class="card-badge">📋 Rapid Cheat Sheet / بطاقة مرجعية سريعة</div>
        <h3 class="en-block" dir="ltr">${esc(b.title)}</h3>
        ${b.translation ? `<h4 class="ar-block" dir="rtl">${esc(b.translation)}</h4>` : ''}
        <div class="cmd-grid">
          ${(b.commands || []).map(c => `
            <div class="cmd-item">
              <div class="cmd-top" dir="ltr"><code>${esc(c.cmd)}</code><button class="copy-btn" data-cp="${esc(c.cmd)}">📋 Copy</button></div>
              <div class="cmd-desc">${esc(c.desc)}</div>
            </div>
          `).join('')}
        </div>
        ${b.mistakesToAvoid?.length ? `<h4 style="margin-top:14px;color:var(--text)">⚠️ Mistakes to Avoid</h4><ul class="key-points">${b.mistakesToAvoid.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}
      `;
      el.querySelectorAll('.copy-btn').forEach(btn => btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.cp).catch(() => {});
        SoundFX.chip(); showPlatformToast(`Copied: ${btn.dataset.cp}`);
      }));
    }
    return el;
  }

  function renderStep() {
    const step = LAB.steps[stepIdx];
    const cont = document.getElementById('step-container');
    cont.innerHTML = '';

    if (stepIdx === 0) {
      const hero = document.createElement('div');
      hero.className = 'lab-card anim-in';
      hero.innerHTML = `
        <img src="${esc(LAB.meta.coverImage)}" alt="${esc(LAB.meta.title)}" style="height:200px"/>
        <div class="lab-card-body">
          <div class="lab-meta-row"><span>${esc(LAB.meta.sectionTitle)} • ${esc(LAB.meta.mode)}</span><span>⏱️ ${LAB.meta.estimatedMinutes} min</span></div>
          <h2 style="margin:2px 0" dir="ltr">${esc(LAB.meta.title)}</h2>
          <p dir="rtl">${esc(LAB.meta.subtitle)}</p>
        </div>
      `;
      cont.appendChild(hero);
    }

    const head = document.createElement('div');
    head.className = 'anim-in';
    head.innerHTML = `
      <span class="badge b-acc">STEP ${stepIdx + 1} / ${LAB.steps.length}</span>
      <h2 class="en-block" dir="ltr" style="margin:6px 0 2px">${esc(step.title)}</h2>
      ${step.translation ? `<h3 class="ar-block" dir="rtl" style="margin:0 0 6px;color:var(--accent)">${esc(step.translation)}</h3>` : ''}
      <p class="en-block" dir="ltr" style="margin:0;color:var(--muted);font-size:0.88rem">🎯 ${esc(step.objective)}</p>
      ${step.objectiveTranslation ? `<p class="ar-block" dir="rtl" style="margin:2px 0 0;color:var(--muted);font-size:0.86rem">🎯 ${esc(step.objectiveTranslation)}</p>` : ''}
    `;
    cont.appendChild(head);

    step.blocks.forEach(b => cont.appendChild(renderBlock(b)));

    document.getElementById('nav-prev').disabled = stepIdx === 0;
    document.getElementById('nav-next').textContent = stepIdx === LAB.steps.length - 1 ? '🎉 Finish' : 'Next ➔';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openModal(showChecklist) {
    const m = document.getElementById('steps-modal');
    const body = document.getElementById('modal-body');
    if (showChecklist) {
      body.innerHTML = `
        <p style="font-size:0.84rem;color:var(--muted);margin-top:0">100% Source Coverage Checklist (${LAB.coverageChecklist.length} topics verified):</p>
        ${LAB.coverageChecklist.map(c => `
          <div class="sb-row"><span>✅ ${esc(c.sourceTopic)}</span><span class="badge b-acc">${esc(c.coveredInStep)}</span></div>
        `).join('')}
      `;
    } else {
      body.innerHTML = LAB.steps.map((s, i) => `
        <button class="opt-btn ${i === stepIdx ? 'selected' : ''}" data-go="${i}">
          <strong>${i + 1}. ${esc(s.title)}</strong>
          ${s.translation ? `<div dir="rtl" style="color:var(--muted);font-size:0.78rem">${esc(s.translation)}</div>` : ''}
        </button>
      `).join('');
      body.querySelectorAll('[data-go]').forEach(btn => btn.addEventListener('click', () => {
        stepIdx = Number(btn.dataset.go);
        m.classList.remove('open');
        SoundFX.click();
        renderStep();
      }));
    }
    m.classList.add('open');
    SoundFX.toggle(true);
  }

  async function init() {
    applyTheme(); applyLang(); updateSound();
    const params = new URLSearchParams(window.location.search);
    const labId = params.get('lab') || 'git-github-sync-lab';

    try {
      const r = await fetch(`data/labs/${labId}.json`);
      if (r.ok) LAB = await r.json();
    } catch (_) {}
    if (!LAB && window.__PLATFORM_BUNDLE__?.labs?.[labId]) {
      LAB = window.__PLATFORM_BUNDLE__.labs[labId];
    }
    if (!LAB) {
      document.getElementById('step-container').innerHTML = '<div class="card">Lab JSON not found.</div>';
      return;
    }
    document.title = LAB.meta.title;
    document.getElementById('viewer-brand').textContent = LAB.meta.sectionTitle;

    document.getElementById('btn-theme').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; applyTheme(); SoundFX.toggle(theme === 'light'); });
    document.getElementById('btn-lang').addEventListener('click', () => { const o = ['bilingual', 'ar', 'en']; lang = o[(o.indexOf(lang) + 1) % 3]; applyLang(); SoundFX.toggle(true); });
    document.getElementById('btn-sound').addEventListener('click', () => { SoundFX.setEnabled(!SoundFX.isEnabled()); updateSound(); });
    document.getElementById('btn-checklist').addEventListener('click', () => openModal(true));
    document.getElementById('nav-steps').addEventListener('click', () => openModal(false));
    document.getElementById('modal-close').addEventListener('click', () => { document.getElementById('steps-modal').classList.remove('open'); SoundFX.toggle(false); });
    document.getElementById('nav-prev').addEventListener('click', () => { if (stepIdx > 0) { stepIdx--; SoundFX.click(); renderStep(); } });
    document.getElementById('nav-next').addEventListener('click', () => {
      if (stepIdx < LAB.steps.length - 1) { stepIdx++; SoundFX.click(); renderStep(); }
      else { SoundFX.fanfare(); FXCanvas.burst(window.innerWidth / 2, window.innerHeight / 2, 55); showPlatformToast('🏆 Lab Completed!'); }
    });

    renderStep();
  }
  document.addEventListener('DOMContentLoaded', init);
})();
