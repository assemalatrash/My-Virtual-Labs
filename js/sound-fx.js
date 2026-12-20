// Pure Web Audio API Procedural Sound & Haptics Engine (Zero External Audio Files)
const SoundFX = (() => {
  let ctx = null;
  let enabled = localStorage.getItem('lab_sound') !== 'off';

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function vibe(pattern) {
    if (enabled && navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  function tone(freq, dur = 0.09, type = 'sine', vol = 0.12, delay = 0, endFreq = null) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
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
      localStorage.setItem('lab_sound', enabled ? 'on' : 'off');
      if (enabled) this.toggle(true);
    },
    click() {
      tone(520, 0.045, 'triangle', 0.08, 0, 340);
      vibe(8);
    },
    key() {
      tone(680 + Math.random() * 140, 0.028, 'square', 0.03, 0, 420);
    },
    chip() {
      tone(580, 0.06, 'sine', 0.09, 0, 820);
      vibe(12);
    },
    toggle(on = true) {
      if (on) {
        tone(440, 0.07, 'sine', 0.1, 0, 660);
      } else {
        tone(520, 0.07, 'sine', 0.09, 0, 320);
      }
      vibe(15);
    },
    stage() {
      tone(440, 0.07, 'triangle', 0.12, 0);
      tone(660, 0.11, 'sine', 0.13, 0.06, 740);
      vibe([12, 25, 18]);
    },
    unstage() {
      tone(620, 0.11, 'triangle', 0.11, 0, 340);
      vibe(18);
    },
    commit() {
      tone(140, 0.14, 'triangle', 0.18, 0, 65);
      tone(523.25, 0.14, 'sine', 0.12, 0.05);
      tone(783.99, 0.2, 'sine', 0.12, 0.11);
      vibe([25, 30, 15]);
    },
    push() {
      tone(240, 0.28, 'sawtooth', 0.07, 0, 980);
      tone(523.25, 0.15, 'sine', 0.11, 0.16);
      tone(659.25, 0.15, 'sine', 0.11, 0.23);
      tone(1046.5, 0.28, 'sine', 0.13, 0.30);
      vibe([15, 20, 35]);
    },
    pull() {
      tone(920, 0.24, 'triangle', 0.09, 0, 290);
      tone(440, 0.14, 'sine', 0.12, 0.18);
      tone(587.33, 0.22, 'sine', 0.12, 0.26);
      vibe([20, 20, 20]);
    },
    success() {
      tone(523.25, 0.11, 'sine', 0.12, 0);
      tone(659.25, 0.11, 'sine', 0.12, 0.07);
      tone(783.99, 0.18, 'sine', 0.13, 0.14);
      vibe([15, 25, 15]);
    },
    error() {
      tone(190, 0.11, 'sawtooth', 0.09, 0, 145);
      tone(155, 0.16, 'sawtooth', 0.09, 0.11, 110);
      vibe([40, 30, 40]);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => tone(n, 0.22, 'triangle', 0.13, i * 0.085));
      vibe([20, 30, 20, 30, 55]);
    }
  };
})();
