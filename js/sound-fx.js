// Pure Web Audio API Procedural Sound, Haptics & Particle Burst Engine
const SoundFX = (() => {
  let ctx = null;
  let enabled = localStorage.getItem('platform_sound') !== 'off';

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function vibe(p) {
    if (enabled && navigator.vibrate) {
      try { navigator.vibrate(p); } catch (_) {}
    }
  }

  function tone(freq, dur = 0.09, type = 'sine', vol = 0.11, delay = 0, endFreq = null) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    isEnabled: () => enabled,
    setEnabled(val) {
      enabled = !!val;
      localStorage.setItem('platform_sound', enabled ? 'on' : 'off');
      if (enabled) this.toggle(true);
    },
    click() { tone(520, 0.045, 'triangle', 0.08, 0, 350); vibe(8); },
    key() { tone(680 + Math.random() * 140, 0.025, 'square', 0.025, 0, 440); },
    chip() { tone(580, 0.06, 'sine', 0.09, 0, 840); vibe(12); },
    save() { tone(480, 0.07, 'sine', 0.1, 0, 720); tone(720, 0.09, 'sine', 0.1, 0.06, 960); vibe(14); },
    toggle(on = true) {
      tone(on ? 440 : 540, 0.075, 'sine', 0.1, 0, on ? 680 : 320);
      vibe(14);
    },
    stage() {
      tone(440, 0.07, 'triangle', 0.11, 0);
      tone(660, 0.11, 'sine', 0.12, 0.055, 760);
      vibe([12, 22, 16]);
    },
    unstage() { tone(620, 0.11, 'triangle', 0.1, 0, 340); vibe(16); },
    commit() {
      tone(150, 0.14, 'triangle', 0.16, 0, 68);
      tone(523.25, 0.13, 'sine', 0.11, 0.05);
      tone(783.99, 0.18, 'sine', 0.12, 0.10);
      vibe([22, 28, 15]);
    },
    push() {
      tone(240, 0.28, 'sawtooth', 0.065, 0, 980);
      tone(523.25, 0.14, 'sine', 0.1, 0.15);
      tone(659.25, 0.14, 'sine', 0.1, 0.22);
      tone(1046.5, 0.26, 'sine', 0.12, 0.29);
      vibe([15, 20, 35]);
    },
    pull() {
      tone(920, 0.24, 'triangle', 0.09, 0, 290);
      tone(440, 0.13, 'sine', 0.11, 0.17);
      tone(587.33, 0.2, 'sine', 0.11, 0.24);
      vibe([18, 20, 18]);
    },
    success() {
      tone(523.25, 0.1, 'sine', 0.11, 0);
      tone(659.25, 0.1, 'sine', 0.11, 0.07);
      tone(783.99, 0.17, 'sine', 0.12, 0.14);
      vibe([15, 22, 15]);
    },
    error() {
      tone(190, 0.11, 'sawtooth', 0.085, 0, 145);
      tone(155, 0.16, 'sawtooth', 0.085, 0.11, 110);
      vibe([38, 28, 38]);
    },
    fanfare() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) =>
        tone(n, 0.21, 'triangle', 0.12, i * 0.08)
      );
      vibe([20, 28, 20, 28, 50]);
    }
  };
})();

const FXCanvas = (() => {
  let canvas = null, ctx = null, particles = [];

  function init() {
    canvas = document.getElementById('fx-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(tick);
  }

  function burst(x, y, count = 26) {
    if (!ctx) return;
    const dark = document.documentElement.getAttribute('data-theme') !== 'light';
    const colors = dark
      ? ['#FFFFFF', '#58A6FF', '#3FB950', '#D29922', '#BC8CFF', '#F85149']
      : ['#090A0D', '#0969DA', '#1A7F37', '#9A6700', '#8250DF', '#CF222E'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const spd = 2.4 + Math.random() * 5.6;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.8,
        size: 2.8 + Math.random() * 4.5,
        color: colors[i % colors.length],
        alpha: 1,
        decay: 0.017 + Math.random() * 0.016
      });
    }
  }

  function tick() {
    if (ctx) {
      if (particles.length) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.15;
          p.alpha -= p.decay;
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        particles = particles.filter(p => p.alpha > 0);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  document.addEventListener('DOMContentLoaded', init);
  return { burst };
})();

function showPlatformToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = `toast show toast-${type}`;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2400);
}
