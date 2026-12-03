/* ==========================================================================
   Living IELTS · Academic Foundation — Audio, Accent, Slow & Shadow Queue Engine
   ========================================================================== */

window.BookAudio = (function () {
  const SLOW_KEY = 'living_ielts_speech_slow_v1';
  const ACCENT_KEY = 'living_ielts_accent_v1';
  let soundEnabled = true;
  let slowMode = false;
  let accent = 'en-GB';
  try {
    slowMode = localStorage.getItem(SLOW_KEY) === '1';
    const savedAccent = localStorage.getItem(ACCENT_KEY);
    if (savedAccent === 'en-US' || savedAccent === 'en-GB') accent = savedAccent;
  } catch (_) {}

  let audioCtx = null;
  let cachedVoices = {};
  let queueTimer = null;
  let queueToken = 0;

  function pickEnglishVoice() {
    if (!('speechSynthesis' in window) || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    if (!voices || !voices.length) return null;
    if (cachedVoices[accent]) return cachedVoices[accent];

    const preferred =
      accent === 'en-GB'
        ? ['Daniel', 'Google UK English Male', 'Google UK English Female', 'Serena', 'Kate']
        : ['Samantha', 'Google US English', 'Alex', 'Karen'];

    for (let i = 0; i < preferred.length; i++) {
      const hit = voices.find((v) => v.name && v.name.indexOf(preferred[i]) !== -1);
      if (hit) {
        cachedVoices[accent] = hit;
        return hit;
      }
    }
    const targetPrefix = accent.toLowerCase();
    cachedVoices[accent] =
      voices.find((v) => v.lang && v.lang.toLowerCase().indexOf(targetPrefix) === 0) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().indexOf('en') === 0) ||
      null;
    return cachedVoices[accent];
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = function () {
      cachedVoices = {};
      pickEnglishVoice();
    };
  }

  function ensureCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.1, delay = 0) {
    if (!soundEnabled) return;
    const ctx = ensureCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  }

  function play(effect) {
    if (!soundEnabled) return;
    switch (effect) {
      case 'click':
        playTone(540, 0.05, 'triangle', 0.065);
        break;
      case 'scan':
        playTone(660, 0.08, 'sine', 0.08, 0);
        playTone(880, 0.11, 'sine', 0.08, 0.07);
        break;
      case 'success':
        playTone(523.25, 0.11, 'triangle', 0.1, 0);
        playTone(659.25, 0.11, 'triangle', 0.1, 0.09);
        playTone(783.99, 0.2, 'triangle', 0.12, 0.18);
        break;
      default:
        playTone(440, 0.07, 'sine', 0.07);
    }
  }

  function stop() {
    queueToken += 1;
    if (queueTimer) {
      clearTimeout(queueTimer);
      queueTimer = null;
    }
    if ('speechSynthesis' in window && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function speak(text) {
    if (!soundEnabled) return false;
    if (!('speechSynthesis' in window) || !window.speechSynthesis) return false;
    stop();
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = accent;
      utter.rate = slowMode ? 0.75 : 0.96;
      utter.pitch = 1.0;
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
      return true;
    } catch (_) {
      return false;
    }
  }

  function speakQueue(lines, opts) {
    if (!soundEnabled) return false;
    if (!('speechSynthesis' in window) || !window.speechSynthesis) return false;
    if (!Array.isArray(lines) || !lines.length) return false;

    stop();
    const myToken = queueToken;
    const pauseMs = opts && typeof opts.pauseMs === 'number' ? opts.pauseMs : 600;
    const onLineStart = opts && typeof opts.onLineStart === 'function' ? opts.onLineStart : null;
    const onDone = opts && typeof opts.onDone === 'function' ? opts.onDone : null;

    function run(idx) {
      if (myToken !== queueToken || !soundEnabled) {
        if (onDone) onDone();
        return;
      }
      if (idx >= lines.length) {
        if (onDone) onDone();
        return;
      }
      if (onLineStart) onLineStart(idx);
      try {
        const utter = new SpeechSynthesisUtterance(lines[idx]);
        utter.lang = accent;
        utter.rate = slowMode ? 0.75 : 0.96;
        utter.pitch = 1.0;
        const voice = pickEnglishVoice();
        if (voice) utter.voice = voice;
        utter.onend = function () {
          if (myToken !== queueToken) return;
          if (idx + 1 < lines.length) {
            queueTimer = setTimeout(() => run(idx + 1), pauseMs);
          } else if (onDone) {
            onDone();
          }
        };
        utter.onerror = function () {
          if (myToken !== queueToken) return;
          if (onDone) onDone();
        };
        window.speechSynthesis.speak(utter);
      } catch (_) {
        if (onDone) onDone();
      }
    }

    run(0);
    return true;
  }

  function toggleSlow() {
    slowMode = !slowMode;
    try { localStorage.setItem(SLOW_KEY, slowMode ? '1' : '0'); } catch (_) {}
    play('click');
    return slowMode;
  }

  function isSlow() {
    return slowMode;
  }

  function toggleAccent() {
    accent = accent === 'en-GB' ? 'en-US' : 'en-GB';
    try { localStorage.setItem(ACCENT_KEY, accent); } catch (_) {}
    play('click');
    return accent;
  }

  function getAccent() {
    return accent;
  }

  function toggle() {
    soundEnabled = !soundEnabled;
    if (soundEnabled) play('click');
    else stop();
    return soundEnabled;
  }

  function speakLoop(text, opts) {
    if (!soundEnabled) return false;
    if (!('speechSynthesis' in window) || !window.speechSynthesis) return false;
    if (!text) return false;
    stop();
    const myToken = queueToken;
    const pauseMs = opts && typeof opts.pauseMs === 'number' ? opts.pauseMs : 2000;
    const onDone = opts && typeof opts.onDone === 'function' ? opts.onDone : null;

    function runOnce() {
      if (myToken !== queueToken || !soundEnabled) {
        if (onDone) onDone();
        return;
      }
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = accent;
        utter.rate = slowMode ? 0.75 : 0.96;
        utter.pitch = 1.0;
        const voice = pickEnglishVoice();
        if (voice) utter.voice = voice;
        utter.onend = function () {
          if (myToken !== queueToken) return;
          queueTimer = setTimeout(runOnce, pauseMs);
        };
        utter.onerror = function () {
          if (myToken !== queueToken) return;
          if (onDone) onDone();
        };
        window.speechSynthesis.speak(utter);
      } catch (_) {
        if (onDone) onDone();
      }
    }

    runOnce();
    return true;
  }

  return { play, speak, speakQueue, speakLoop, stop, toggle, toggleSlow, isSlow, toggleAccent, getAccent };
})();
