/* Orbis 2.0.1 — Unified App Engine (SVG Icons, Sound FX, Haptics, Settings, Dashboard, Fullscreen Globe, Passport, Typing & 3D Modes) */
(function () {
  var ORB_LOC = "en-ru";
  var ORB_UI = {};
  function T(k, fb) { return (ORB_UI && Object.prototype.hasOwnProperty.call(ORB_UI, k)) ? ORB_UI[k] : (fb !== undefined ? fb : k); }
  var MEM = window.__wgMem = window.__wgMem || {};

  function readWin() {
    try {
      if (window.name && window.name.indexOf('__wg:') === 0) {
        return JSON.parse(window.name.slice(5)) || {};
      }
    } catch (e) {}
    return {};
  }
  function get(k) {
    try { var v = localStorage.getItem(k); if (v !== null) return v; } catch (e) {}
    try { var s = sessionStorage.getItem(k); if (s !== null) return s; } catch (e) {}
    var m = readWin();
    if (Object.prototype.hasOwnProperty.call(m, k)) return m[k];
    return Object.prototype.hasOwnProperty.call(MEM, k) ? MEM[k] : null;
  }
  function set(k, v) {
    v = String(v);
    MEM[k] = v;
    try { localStorage.setItem(k, v); } catch (e) {}
    try { sessionStorage.setItem(k, v); } catch (e) {}
    try { var m = readWin(); m[k] = v; window.name = '__wg:' + JSON.stringify(m); } catch (e) {}
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // --- Monochrome SVG Icon Library (Lucide-inspired, crisp at any DPI) ---
  var SVG_ICONS = {
    gear: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>',
    flame: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    alert: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    check: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    x: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    target: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    hint: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
    radar: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/></svg>',
    compass: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    flag: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
    pin: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    landmark: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>',
    map: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
    trophy: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>',
    sun: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>',
    volume: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    minimize: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>',
    maximize: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>',
    brush: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.37 2.63L14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>',
    fill: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 11l-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11z"/><path d="M5 2l5 5"/><path d="M2 13h15"/><path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4z"/></svg>',
    line: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="5" y1="19" x2="19" y2="5"/></svg>',
    rect: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/></svg>',
    circle: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>',
    tri: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 4 21 19 3 19"/></svg>',
    star: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    eraser: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8l9.6-9.6c.8-.8 2-.8 2.8 0l5.6 5.6c.8.8.8 2 0 2.8L13 20"/><path d="M6.5 10.5l7 7"/></svg>',
    undo: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>',
    redo: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/></svg>',
    trash: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    grid: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/></svg>',
    layout: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="3" y1="15" x2="21" y2="15"/></svg>',
    columns: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
    sliders: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21"/><polyline points="8 8 4 12 8 16"/><polyline points="16 8 20 12 16 16"/></svg>',
    layers: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    moon: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sym: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21" stroke-dasharray="3 2"/><polyline points="8 7 4 12 8 17"/><polyline points="16 7 20 12 16 17"/></svg>',
    history: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    scale: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="8" height="14" rx="1.5"/><rect x="14" y="10" width="7" height="9" rx="1.5"/></svg>',
    zoom: '<svg class="orb-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>'
  };

  function ic(name) { return SVG_ICONS[name] || ''; }

  // --- Procedural Web Audio Studio Sound FX (0 bytes media) ---
  var audioCtx = null;
  function isSoundOn() { return get('orbSound') !== '0'; }
  function isHapticOn() { return get('orbHaptic') !== '0'; }

  function getAudioCtx() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        try { audioCtx = new AC(); } catch (e) {}
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function tone(ctx, freq, startOffset, dur, vol, type, endFreq) {
    var t0 = ctx.currentTime + startOffset;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  var PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];

  function playSfx(kind, stepIdx) {
    if (!isSoundOn()) return;
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      if (kind === 'tap') {
        tone(ctx, 560, 0, 0.045, 0.045, 'sine', 420);
      } else if (kind === 'pin') {
        tone(ctx, 640, 0, 0.08, 0.065, 'triangle', 880);
      } else if (kind === 'hint') {
        tone(ctx, 740, 0, 0.14, 0.045, 'sine');
        tone(ctx, 1108.7, 0.055, 0.18, 0.04, 'sine');
      } else if (kind === 'miss') {
        tone(ctx, 195, 0, 0.13, 0.075, 'triangle', 132);
      } else if (kind === 'hit') {
        tone(ctx, 523.25, 0, 0.14, 0.065, 'sine');
        tone(ctx, 659.25, 0.065, 0.22, 0.07, 'sine');
      } else if (kind === 'step') {
        var f = PENTATONIC[Math.min(PENTATONIC.length - 1, Math.max(0, (stepIdx || 1) - 1))];
        tone(ctx, f, 0, 0.16, 0.07, 'sine');
        tone(ctx, f * 1.5, 0.04, 0.14, 0.03, 'triangle');
      } else if (kind === 'win') {
        var notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
        for (var i = 0; i < notes.length; i++) {
          tone(ctx, notes[i], i * 0.055, 0.34, 0.055, 'sine');
        }
      }
    } catch (e) {}
  }

  function vibe(kind) {
    if (!isHapticOn() || !navigator || typeof navigator.vibrate !== 'function') return;
    try {
      if (kind === 'tap' || kind === 'pin') navigator.vibrate(10);
      else if (kind === 'hint') navigator.vibrate(8);
      else if (kind === 'hit' || kind === 'step') navigator.vibrate([12, 26, 16]);
      else if (kind === 'miss') navigator.vibrate([24, 26, 16]);
      else if (kind === 'win') navigator.vibrate([14, 32, 14, 32, 26]);
    } catch (e) {}
  }

  // --- Refined Studio Confetti Burst (Bullseye / 4600+ Pinpoint / Perfect Blitz) ---
  function launchConfetti() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    } catch (e) {}
    var old = document.getElementById('orb-confetti');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var cvs = document.createElement('canvas');
    cvs.id = 'orb-confetti';
    cvs.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99998';
    document.body.appendChild(cvs);
    var dpr = window.devicePixelRatio || 1;
    var W = window.innerWidth || 400, H = window.innerHeight || 600;
    cvs.width = Math.round(W * dpr);
    cvs.height = Math.round(H * dpr);
    var ctx = cvs.getContext('2d');
    if (!ctx) { cvs.parentNode.removeChild(cvs); return; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var colors = ['#22C55E', '#38BDF8', '#FACC15', '#F43F5E', '#A855F7', '#FB923C'];
    var parts = [], cx = W * 0.5, cy = Math.min(H * 0.42, 320);
    for (var i = 0; i < 48; i++) {
      var ang = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.15;
      var spd = 4.2 + Math.random() * 7.2;
      parts.push({
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.5,
        w: 5 + Math.random() * 5,
        h: 3 + Math.random() * 3,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.28,
        col: colors[i % colors.length]
      });
    }
    var t0 = performance.now ? performance.now() : Date.now();
    var dur = 1150;
    function frame() {
      var t = (performance.now ? performance.now() : Date.now()) - t0;
      if (t >= dur) {
        if (cvs.parentNode) cvs.parentNode.removeChild(cvs);
        return;
      }
      ctx.clearRect(0, 0, W, H);
      var fade = t > dur * 0.65 ? Math.max(0, 1 - (t - dur * 0.65) / (dur * 0.35)) : 1;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24;
        p.vx *= 0.985;
        p.rot += p.vr;
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // --- Text Normalization & Diff Helpers (Typing Engine) ---
  function hasCyrillic(s) {
    return /[\u0400-\u04FF]/.test(String(s || ''));
  }
  function stripDiacritics(s) {
    try { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { return s; }
  }
  function norm(s) {
    var raw = String(s || '').toLowerCase().replace(/ё/g, 'е');
    var out = '';
    for (var i = 0; i < raw.length; i++) {
      var ch = raw[i];
      if (ch === 'й') out += 'й';
      else out += stripDiacritics(ch);
    }
    return out
      .replace(/[\u2019\u2018'`\u00b4"\u201c\u201d\u02bb]/g, '')
      .replace(/[.,\/#!$%\^&\*;:=\-_~()?<>\[\]\u2014\u2013]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^the\s+/, '');
  }
  function levenshtein(a, b) {
    var n = a.length, m = b.length;
    if (!n) return m;
    if (!m) return n;
    var prev = new Array(m + 1), cur = new Array(m + 1), i, j;
    for (j = 0; j <= m; j++) prev[j] = j;
    for (i = 1; i <= n; i++) {
      cur[0] = i;
      for (j = 1; j <= m; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[m];
  }
  function lcs(a, b) {
    var n = a.length, m = b.length, t = [], i, j;
    for (i = 0; i <= n; i++) t.push(new Array(m + 1).fill(0));
    for (i = 1; i <= n; i++)
      for (j = 1; j <= m; j++)
        t[i][j] = a[i - 1] === b[j - 1] ? t[i - 1][j - 1] + 1 : Math.max(t[i - 1][j], t[i][j - 1]);
    return t;
  }
  function diff(typed, target) {
    var t = lcs(typed, target), i = typed.length, j = target.length, ty = [], ta = [];
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && typed[i - 1] === target[j - 1]) {
        ty.unshift('<span class="d-good">' + esc(typed[i - 1]) + '</span>');
        ta.unshift('<span class="d-good">' + esc(target[j - 1]) + '</span>');
        i--; j--;
      } else if (j > 0 && (i === 0 || t[i][j - 1] >= t[i - 1][j])) {
        ta.unshift('<span class="d-miss">' + esc(target[j - 1]) + '</span>');
        j--;
      } else {
        ty.unshift('<span class="d-bad">' + esc(typed[i - 1]) + '</span>');
        i--;
      }
    }
    return [ty.join(''), ta.join('')];
  }
  function isTypingEnabled() { return get('wgTyping') !== '0'; }
  function isDrawEnabled() { return get('orbDraw') !== '0'; }
  function isAdaptiveAccentOn() { return get('orbAdaptive') !== '0'; }
  function isShowRu() {
    if (ORB_LOC !== 'en-ru') return false;
    var v = get('orbShowRu');
    if (v !== null) return v !== '0';
    try {
      var nav = (navigator && (navigator.language || (navigator.languages && navigator.languages[0]))) || '';
      return String(nav).toLowerCase().indexOf('ru') === 0;
    } catch (e) {}
    return true;
  }
  function getVoiceEngine() {
    var v = get('orbVoiceMode');
    return v === 'offline' ? 'offline' : 'hd';
  }
  function isAutoNameOn() { return get('wgLmAutoName') === '1'; }

  function triggerGlobeRender() {
    function run() {
      try {
        if (window.COTWGlobe && typeof window.COTWGlobe.renderAll === 'function') {
          window.COTWGlobe.renderAll();
        }
        window.dispatchEvent(new Event('resize'));
      } catch (e) {}
    }
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    setTimeout(run, 45);
  }

  function triggerFlip() {
    if (typeof pycmd === 'function') pycmd('ans');
    else if (typeof showAnswer === 'function') showAnswer();
    else if (typeof buttonAnswer === 'function') buttonAnswer();
  }

  // --- Session Stats, Difficult Tracker & Mini-Dashboard ---
  function readWrongMap() {
    try { return JSON.parse(get('orbWrongMap') || '{}') || {}; } catch (e) { return {}; }
  }
  function writeWrongMap(map) {
    try { set('orbWrongMap', JSON.stringify(map)); } catch (e) {}
  }

  function refreshSessionDay() {
    var nowMs = Date.now();
    var dayStr = new Date(nowMs - 6 * 3600000).toDateString();
    var last = parseInt(get('wgLastActive') || '0', 10);
    var timeout = last > 0 && (nowMs - last > 30 * 60000);
    if (get('wgStatsDate') !== dayStr || timeout) {
      set('wgStatsDate', dayStr);
      set('wgSesTot', '0');
      set('wgSesOk', '0');
      if (timeout) set('wgStreak', '0');
    }
    set('wgLastActive', String(nowMs));
  }

  function getCardItemMeta(root) {
    if (!root) return { key: '', label: '' };
    var k = (root.getAttribute('data-item-key') || '').trim();
    var lbl = (root.getAttribute('data-item-label') || '').trim();
    if (!lbl && k) lbl = k.replace(/^(?:c_|nb_|ppcap_|lm_|pplm_)/, '');
    return { key: k ? norm(k) : '', label: lbl };
  }

  function recordOutcome(root, passed, ppScore) {
    refreshSessionDay();
    var tot = parseInt(get('wgSesTot') || '0', 10) + 1;
    var ok = parseInt(get('wgSesOk') || '0', 10) + (passed ? 1 : 0);
    var st = passed ? (parseInt(get('wgStreak') || '0', 10) + 1) : 0;
    var bestSt = Math.max(st, parseInt(get('orbBestStreak') || '0', 10));
    set('wgSesTot', tot);
    set('wgSesOk', ok);
    set('wgStreak', st);
    set('orbBestStreak', bestSt);

    if (typeof ppScore === 'number') {
      var ppCnt = parseInt(get('orbPpCnt') || '0', 10) + 1;
      var ppSum = parseInt(get('orbPpSum') || '0', 10) + ppScore;
      var ppBest = Math.max(ppScore, parseInt(get('orbPpBest') || '0', 10));
      set('orbPpCnt', ppCnt);
      set('orbPpSum', ppSum);
      set('orbPpBest', ppBest);
    }

    var meta = getCardItemMeta(root);
    if (meta.key) {
      var wm = readWrongMap();
      var prev = wm[meta.key] ? (wm[meta.key].c || 0) : 0;
      var next = passed ? Math.max(0, prev - 1) : (prev + 1);
      if (next > 0) wm[meta.key] = { c: next, l: meta.label || meta.key };
      else delete wm[meta.key];
      writeWrongMap(wm);
    }
    renderTopBarControls(root || document.querySelector('.cotw'));
  }

  function renderTopBarControls(root) {
    if (!root) return;
    refreshSessionDay();
    var header = root.querySelector('.wg-header');
    if (!header) return;

    var rightWrap = header.querySelector('.orb-head-right');
    if (!rightWrap) {
      rightWrap = document.createElement('div');
      rightWrap.className = 'orb-head-right';
      header.appendChild(rightWrap);
    }

    var meta = getCardItemMeta(root);
    var wm = readWrongMap();
    var wc = (meta.key && wm[meta.key]) ? (wm[meta.key].c || 0) : 0;
    var diffEl = rightWrap.querySelector('.wg-diff-pill');
    if (wc >= 2) {
      if (!diffEl) {
        diffEl = document.createElement('span');
        diffEl.className = 'wg-diff-pill';
        diffEl.innerHTML = ic('alert') + '<span>' + esc(T('hard','Hard')) + '</span>';
        rightWrap.insertBefore(diffEl, rightWrap.firstChild);
      }
    } else if (diffEl) {
      diffEl.parentNode.removeChild(diffEl);
    }

    var tot = parseInt(get('wgSesTot') || '0', 10);
    var ok = parseInt(get('wgSesOk') || '0', 10);
    var st = parseInt(get('wgStreak') || '0', 10);
    var hud = rightWrap.querySelector('.wg-ses-hud');
    if (!hud) {
      hud = document.createElement('button');
      hud.type = 'button';
      hud.className = 'wg-ses-hud';
      hud.title = T('dash_title','Session Dashboard');
      hud.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        playSfx('tap');
        openDashboardModal(root);
      });
      rightWrap.appendChild(hud);
    }
    var stCls = st >= 10 ? 'wg-st-hot' : (st >= 3 ? 'wg-st-warm' : '');
    hud.innerHTML = '<span>' + ok + '/' + tot + '</span><span class="wg-ses-sep">·</span><span class="orb-streak-grp ' + stCls + '">' + ic('flame') + st + '</span>';

    var gear = rightWrap.querySelector('.orb-gear-btn');
    if (!gear) {
      gear = document.createElement('button');
      gear.type = 'button';
      gear.className = 'orb-gear-btn';
      gear.title = T('settings_title','Orbis Settings');
      gear.setAttribute('aria-label', T('settings_aria','Settings'));
      gear.innerHTML = ic('gear');
      gear.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        playSfx('tap');
        toggleSettingsPopover(root, gear);
      });
      rightWrap.appendChild(gear);
    }
  }

  // --- Unified Settings Popover (⚙) ---
  function isNightTheme() {
    var b = document.body, d = document.documentElement;
    return !!(
      (b && (b.classList.contains('nightMode') || b.classList.contains('night_mode'))) ||
      (d && (d.classList.contains('nightMode') || d.classList.contains('night_mode'))) ||
      document.querySelector('.nightMode, .night_mode')
    );
  }

  function closeOverlays() {
    var pop = document.getElementById('orb-settings-pop');
    if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
    var dash = document.getElementById('orb-dash-modal');
    if (dash && dash.parentNode) dash.parentNode.removeChild(dash);
    if (!fsState && !drawFsState && document.body) document.body.classList.remove('orb-modal-open');
  }

  function applyCardSettingClasses(root) {
    if (!root) return;
    var typeOn = isTypingEnabled();
    var drawOn = isDrawEnabled();
    var ruOn = isShowRu();
    root.classList.toggle('wg-typing-on', typeOn);
    root.classList.toggle('orb-draw-on', drawOn);
    root.classList.toggle('orb-ru-off', !ruOn);
    var inp = root.querySelector('#wg-input');
    if (inp) {
      if (!inp.getAttribute('data-orig-ph')) inp.setAttribute('data-orig-ph', inp.getAttribute('placeholder') || '');
      var origPh = inp.getAttribute('data-orig-ph') || '';
      inp.setAttribute('placeholder', ruOn ? origPh : origPh.replace(/\s*\(EN or RU\)/i, ''));
      if (typeOn && document.activeElement !== inp) {
        setTimeout(function () { try { inp.focus(); } catch (e) {} }, 40);
      }
    }
    var metaEl = root.querySelector('#wg-type-meta');
    if (metaEl && !metaEl.getAttribute('data-orig-meta')) {
      metaEl.setAttribute('data-orig-meta', metaEl.textContent || '');
    }
    if (metaEl && metaEl.textContent.indexOf(T('lbl_hints','Hints') + ':') !== 0) {
      var om = metaEl.getAttribute('data-orig-meta') || '';
      metaEl.textContent = ruOn ? om : om.replace(/EN\s*\/\s*RU\s*·\s*/i, '').replace(/\s*·\s*EN\s*\/\s*RU/i, '');
    }
    var box = root.querySelector('.wg-lm-name-box');
    if (box) {
      var autoOn = isAutoNameOn();
      if (autoOn) box.classList.add('revealed');
      else if (!box.getAttribute('data-manual-reveal')) box.classList.remove('revealed');
    }
  }

  function toggleSettingsPopover(root, anchorBtn) {
    var existing = document.getElementById('orb-settings-pop');
    if (existing) {
      existing.parentNode.removeChild(existing);
      return;
    }
    closeOverlays();

    var skin = (window.COTWGlobe && window.COTWGlobe.getSkin) ? window.COTWGlobe.getSkin() : (get('wgGlobeSkin') || 'atlas');
    var sunOn = (window.COTWGlobe && window.COTWGlobe.isSunEnabled) ? window.COTWGlobe.isSunEnabled() : (get('wgGlobeSun') === '1');
    var curOn = (window.COTWGlobe && window.COTWGlobe.isCurrentsEnabled) ? window.COTWGlobe.isCurrentsEnabled() : (get('orbGlobeCurrents') === '1');
    var soundOn = isSoundOn();
    var hapOn = isHapticOn();
    var typeOn = isTypingEnabled();
    var drawOn = isDrawEnabled();
    var adaptOn = isAdaptiveAccentOn();
    var ruOn = isShowRu();
    var vMode = getVoiceEngine();
    var autoName = isAutoNameOn();

    var wrap = document.createElement('div');
    wrap.id = 'orb-settings-pop';
    wrap.className = 'orb-modal-backdrop';
    wrap.innerHTML =
      '<div class="orb-sheet orb-settings-sheet" role="dialog" aria-modal="true">' +
        '<div class="orb-sheet-head">' +
          '<span class="orb-sheet-title">' + ic('gear') + '<span>' + esc(T('settings_title','Orbis Settings')) + '</span></span>' +
          '<button type="button" class="orb-icon-close" aria-label="' + esc(T('btn_close','Close')) + '">' + ic('x') + '</button>' +
        '</div>' +
        '<div class="orb-sheet-body">' +
          '<div class="orb-set-segs">' +
            '<div class="orb-set-block">' +
              '<div class="orb-set-label">' + esc(T('set_globe_style','Globe Style')) + '</div>' +
              '<div class="orb-seg orb-seg-6" data-seg="skin">' +
                '<button type="button" class="orb-seg-btn' + (skin === 'atlas' ? ' active' : '') + '" data-val="atlas">' + esc(T('skin_atlas','Atlas')) + '</button>' +
                '<button type="button" class="orb-seg-btn' + (skin === 'satellite' ? ' active' : '') + '" data-val="satellite">' + esc(T('skin_satellite','Satellite')) + '</button>' +
                '<button type="button" class="orb-seg-btn' + (skin === 'minimal' ? ' active' : '') + '" data-val="minimal">' + esc(T('skin_minimal','Minimal')) + '</button>' +
                '<button type="button" class="orb-seg-btn' + (skin === 'orbital' ? ' active' : '') + '" data-val="orbital">' + esc(T('skin_orbital','Orbital')) + '</button>' +
                '<button type="button" class="orb-seg-btn' + (skin === 'cyber' ? ' active' : '') + '" data-val="cyber">' + esc(T('skin_cyber','Cyber')) + '</button>' +
                '<button type="button" class="orb-seg-btn' + (skin === 'parchment' ? ' active' : '') + '" data-val="parchment">' + esc(T('skin_parchment','Parchment')) + '</button>' +
              '</div>' +
            '</div>' +
            '<div class="orb-set-block">' +
              '<div class="orb-set-label">' + esc(T('set_voice','Pronunciation Voice')) + '</div>' +
              '<div class="orb-seg orb-seg-2" data-seg="voice">' +
                '<button type="button" class="orb-seg-btn' + (vMode === 'hd' ? ' active' : '') + '" data-val="hd">' + esc(T('voice_hd','HD Neural')) + '</button>' +
                '<button type="button" class="orb-seg-btn' + (vMode === 'offline' ? ' active' : '') + '" data-val="offline">' + esc(T('voice_offline','Offline OS')) + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="orb-set-list">' +
            '<div class="orb-set-row"><span>' + esc(T('set_sun','Live Sun & City Lights')) + '</span><button type="button" class="orb-switch' + (sunOn ? ' on' : '') + '" data-toggle="sun"></button></div>' +
            '<div class="orb-set-row"><span>' + esc(T('set_currents','Ocean Currents Layer')) + '</span><button type="button" class="orb-switch' + (curOn ? ' on' : '') + '" data-toggle="currents"></button></div>' +
            '<div class="orb-set-row"><span>' + esc(T('set_adaptive','Adaptive Flag Colors')) + '</span><button type="button" class="orb-switch' + (adaptOn ? ' on' : '') + '" data-toggle="adaptive"></button></div>' +
            '<div class="orb-set-row"><span>' + esc(T('set_sound','Sound Effects')) + '</span><button type="button" class="orb-switch' + (soundOn ? ' on' : '') + '" data-toggle="sound"></button></div>' +
            '<div class="orb-set-row"><span>' + esc(T('set_haptic','Haptic Feedback')) + '</span><button type="button" class="orb-switch' + (hapOn ? ' on' : '') + '" data-toggle="haptic"></button></div>' +
            '<div class="orb-set-row"><span>' + esc(T('set_typing','Typing Input')) + '</span><button type="button" class="orb-switch' + (typeOn ? ' on' : '') + '" data-toggle="typing"></button></div>' +
            '<div class="orb-set-row"><span>' + esc(T('set_draw','Flag Draw Studio')) + '</span><button type="button" class="orb-switch' + (drawOn ? ' on' : '') + '" data-toggle="draw"></button></div>' +
            (ORB_LOC === 'en-ru' ? '<div class="orb-set-row"><span>' + esc(T('set_show_ru','Russian Translations')) + '</span><button type="button" class="orb-switch' + (ruOn ? ' on' : '') + '" data-toggle="showru"></button></div>' : '') +
            '<div class="orb-set-row"><span>' + esc(T('set_auto_lm','Auto-show Landmark Name')) + '</span><button type="button" class="orb-switch' + (autoName ? ' on' : '') + '" data-toggle="autoname"></button></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (isNightTheme()) wrap.classList.add('orb-is-night');
    var host = document.body || document.documentElement;
    host.appendChild(wrap);
    if (document.body) document.body.classList.add('orb-modal-open');

    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeOverlays(); });
    wrap.querySelector('.orb-icon-close').addEventListener('click', function () { playSfx('tap'); closeOverlays(); });

    var segGroups = wrap.querySelectorAll('.orb-seg[data-seg]');
    for (var sg = 0; sg < segGroups.length; sg++) {
      (function (grp) {
        var segType = grp.getAttribute('data-seg');
        var gBtns = grp.querySelectorAll('.orb-seg-btn');
        for (var i = 0; i < gBtns.length; i++) {
          (function (b) {
            b.addEventListener('click', function () {
              var v = b.getAttribute('data-val');
              for (var j = 0; j < gBtns.length; j++) gBtns[j].classList.toggle('active', gBtns[j] === b);
              if (segType === 'skin') {
                if (window.COTWGlobe && window.COTWGlobe.setSkin) window.COTWGlobe.setSkin(v);
                else set('wgGlobeSkin', v);
              } else if (segType === 'voice') {
                set('orbVoiceMode', v);
              }
              playSfx('tap'); vibe('tap');
            });
          })(gBtns[i]);
        }
      })(segGroups[sg]);
    }

    var rows = wrap.querySelectorAll('.orb-set-row');
    for (var rIdx = 0; rIdx < rows.length; rIdx++) {
      (function (row) {
        row.addEventListener('click', function (ev) {
          var swBtn = row.querySelector('.orb-switch');
          if (swBtn && ev.target !== swBtn) swBtn.click();
        });
      })(rows[rIdx]);
    }
    var sws = wrap.querySelectorAll('.orb-switch');
    for (var k = 0; k < sws.length; k++) {
      (function (sw) {
        sw.addEventListener('click', function () {
          var key = sw.getAttribute('data-toggle');
          var next = !sw.classList.contains('on');
          sw.classList.toggle('on', next);
          if (key === 'sun') {
            if (window.COTWGlobe && window.COTWGlobe.setSunEnabled) window.COTWGlobe.setSunEnabled(next);
            else set('wgGlobeSun', next ? '1' : '0');
          } else if (key === 'currents') {
            if (window.COTWGlobe && window.COTWGlobe.setCurrentsEnabled) window.COTWGlobe.setCurrentsEnabled(next);
            else set('orbGlobeCurrents', next ? '1' : '0');

          } else if (key === 'sound') {
            set('orbSound', next ? '1' : '0');
          } else if (key === 'haptic') {
            set('orbHaptic', next ? '1' : '0');
          } else if (key === 'typing') {
            set('wgTyping', next ? '1' : '0');
            applyCardSettingClasses(root);
          } else if (key === 'draw') {
            set('orbDraw', next ? '1' : '0');
            applyCardSettingClasses(root);
          } else if (key === 'adaptive') {
            set('orbAdaptive', next ? '1' : '0');
            applyFlagAccent(root);
          } else if (key === 'showru') {
            set('orbShowRu', next ? '1' : '0');
            if (window.COTWGlobe && window.COTWGlobe.setShowRu) window.COTWGlobe.setShowRu(next);
            applyCardSettingClasses(root);
          } else if (key === 'autoname') {
            set('wgLmAutoName', next ? '1' : '0');
            applyCardSettingClasses(root);
          }
          playSfx('tap'); vibe('tap');
        });
      })(sws[k]);
    }
  }

  // --- Collection Album Persistence (Unlocked Landmark Medallions & Flag Sketches) ---
  function readUnlockedPins() {
    try { return JSON.parse(get('orbUnlockedPins') || '[]') || []; } catch (e) { return []; }
  }
  function unlockLandmarkPin(iconKey, name, ru) {
    if (!iconKey || iconKey.indexOf('lm_') !== 0) return;
    var list = readUnlockedPins();
    for (var i = 0; i < list.length; i++) {
      if (list[i].i === iconKey) return;
    }
    list.unshift({ i: iconKey, n: name || iconKey, r: ru || '' });
    if (list.length > 140) list.length = 140;
    try { set('orbUnlockedPins', JSON.stringify(list)); } catch (e) {}
  }

  function readSketchAlbum() {
    try { return JSON.parse(get('orbSketchAlbum') || '[]') || []; } catch (e) { return []; }
  }
  function saveToSketchAlbum(title, dataUrl) {
    if (!title || !dataUrl) return;
    try {
      var img = new Image();
      img.onload = function () {
        try {
          var th = document.createElement('canvas');
          th.width = 168; th.height = 112;
          var x = th.getContext('2d');
          x.fillStyle = '#FFFFFF';
          x.fillRect(0, 0, 168, 112);
          x.drawImage(img, 0, 0, 168, 112);
          var thumb = th.toDataURL('image/jpeg', 0.72);
          var album = readSketchAlbum().filter(function (a) { return a.t !== title; });
          album.unshift({ t: title, u: thumb });
          if (album.length > 8) album.length = 8;
          set('orbSketchAlbum', JSON.stringify(album));
        } catch (err) {}
      };
      img.src = dataUrl;
    } catch (e) {}
  }

  // --- Orbis 1.3: Adaptive Flag Colors, Silk Flag Texture, Era Timeline & Equal-Area Scale ---
  function applyFlagAccent(root) {
    if (!root) return;
    var isBack = !!root.querySelector('.wg-answer');
    if (!isBack || !isAdaptiveAccentOn()) {
      root.classList.remove('orb-adaptive-on');
      root.style.removeProperty('--orb-ans-top');
      root.style.removeProperty('--orb-ans-bot');
      root.style.removeProperty('--orb-flag-acc');
      return;
    }
    var gEl = root.querySelector('.cotw-globe[data-id]');
    var cid = gEl ? (gEl.getAttribute('data-id') || '').trim() : '';
    var acc = (cid && window.COTWGlobe && window.COTWGlobe.getAccent) ? window.COTWGlobe.getAccent(cid) : null;
    if (!acc || acc.length < 3) return;
    root.style.setProperty('--orb-ans-top', acc[0]);
    root.style.setProperty('--orb-ans-bot', acc[1]);
    root.style.setProperty('--orb-flag-acc', acc[2]);
    root.classList.add('orb-adaptive-on');
  }

  function initSilkFlags(root) {
    if (!root) return;
    var imgs = root.querySelectorAll('.wg-flag-wrap > img');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.getAttribute('data-orb-silk')) continue;
      var src = img.getAttribute('src') || '';
      if (src.indexOf('-nobox') >= 0) continue; // skip non-rectangular flags (Nepal, etc.)
      img.setAttribute('data-orb-silk', '1');
      var wrap = document.createElement('span');
      wrap.className = 'orb-flag-silk';
      img.parentNode.insertBefore(wrap, img);
      wrap.appendChild(img);
    }
  }

  function parseRomanNumJS(r) {
    var map = { I: 1, V: 5, X: 10 }, v = 0, s = String(r || '').toUpperCase();
    for (var i = 0; i < s.length; i++) {
      var cur = map[s[i]] || 0, nxt = map[s[i + 1]] || 0;
      v += cur < nxt ? -cur : cur;
    }
    return v;
  }
  function parseBuildYearJS(str) {
    var s = String(str || '').trim();
    if (!s) return null;
    var bcRe = '(?:BC|BCE|до\\s*н\\.?\\s*э|v\\.?\\s*Chr\\.?|a\\.?\\s*C\\.?|av\\.?\\s*J\\.?-C\\.?|př\\.?\\s*n\\.?\\s*l\\.?)';
    var adRe = '(?:AD|CE|н\\.?\\s*э|n\\.?\\s*Chr\\.?|d\\.?\\s*C\\.?|ap\\.?\\s*J\\.?-C\\.?|n\\.?\\s*l\\.?)';
    var mMilBc = new RegExp('(?:\\b([IVX]+)|(\\d+)(?:\\.|st|nd|rd|th|e|er|º)?)\\s*(?:тыс\\.?|Jahrtausend|Jt\\.?|milenio|millénaire|tisíciletí|millennium)\\s*' + bcRe, 'i').exec(s);
    if (mMilBc) { var mv = mMilBc[1] ? parseRomanNumJS(mMilBc[1]) : parseInt(mMilBc[2], 10); if (mv >= 1) return -(mv * 1000 - 500); }
    var mBc = new RegExp('(\\d{1,4})\\s*(?:[–-]\\s*\\d{1,4}\\s*)?(?:гг?\\.?\\s*)?' + bcRe, 'i').exec(s);
    if (mBc) return -parseInt(mBc[1], 10);
    var mNumCBc = new RegExp('(\\d+)(?:\\.|st|nd|rd|th)\\s*(?:centur(?:y|ies)|Jahrhundert|Jh\\.?|stolet\\w*|stol\\.?)\\s*' + bcRe, 'i').exec(s);
    if (mNumCBc) return -(parseInt(mNumCBc[1], 10) * 100 - 50);
    var mSigBc = new RegExp('(?:siglos?|s\\.)\\s*([IVX]{1,4})\\s*' + bcRe, 'i').exec(s);
    if (mSigBc) return -(parseRomanNumJS(mSigBc[1]) * 100 - 50);
    var mRomBc = new RegExp('\\b([IVX]{1,4})(?:er|e)?\\s*(?:в\\.?|век\\w*|siècles?|s\\.)\\s*' + bcRe, 'i').exec(s);
    if (mRomBc) return -(parseRomanNumJS(mRomBc[1]) * 100 - 50);
    var main = s.replace(/\([^)]*\)/g, ' ');
    var mAd = new RegExp('\\b(\\d{1,4})\\s*(?:[–-]\\s*\\d{1,4}\\s*)?(?:гг?\\.?\\s*)?' + adRe, 'i').exec(main);
    if (mAd) return parseInt(mAd[1], 10);
    var mYr = /\b(\d{3,4})\b/.exec(main);
    if (mYr) return parseInt(mYr[1], 10);
    var mCen = /(\d+)(?:\.|st|nd|rd|th)(?:\s*[-–]\s*\d+(?:\.|st|nd|rd|th)|\s*(?:und|and|a|až|do)\s*\d+(?:\.|st|nd|rd|th)|,\s*\d+(?:\.|st|nd|rd|th))?\s*(?:centur|Jahrhundert|Jh\.?|stolet\w*|stol\.?)/i.exec(main);
    if (mCen) return parseInt(mCen[1], 10) * 100 - 50;
    var mSig = /(?:siglos?|s\.)\s*([IVX]{1,4})\b/i.exec(main);
    if (mSig) { var sv = parseRomanNumJS(mSig[1]); if (sv >= 1 && sv <= 21) return sv * 100 - 50; }
    var mRom = /\b([IVX]{1,4})(?:er|e)?(?:\s*[–-]\s*[IVX]{1,4}(?:er|e)?|\s*(?:и|et|y|au)\s*[IVX]{1,4}(?:er|e)?|,\s*[IVX]{1,4}(?:er|e)?)?\s*(?:вв?\.?|век\w*|siècles?|s\.)/i.exec(main);
    if (mRom) { var rv = parseRomanNumJS(mRom[1]); if (rv >= 1 && rv <= 21) return rv * 100 - 50; }
    return null;
  }

  function initEraTimeline(root) {
    if (!root || !root.querySelector('.wg-answer')) return;
    var host = root.querySelector('.orb-era-host');
    if (!host || host.getAttribute('data-orb-era-ready')) return;
    var rawPeriod = (host.getAttribute('data-period') || '').trim();
    var yr = parseBuildYearJS(rawPeriod);
    if (yr === null) return;
    host.setAttribute('data-orb-era-ready', '1');

    // Non-linear architectural era stops so Ancient, Medieval, Renaissance & Modern are all legible!
    var eras = [
      { id: 'ancient', label: T('era_ancient','Ancient'),     short: T('era_s_ancient','Anc.'),  min: -3000, max: 500,  p0: 0,  p1: 15, col: '#D97706' },
      { id: 'roman',   label: T('era_medieval','Medieval'),   short: T('era_s_medieval','Med.'), min: 500,   max: 1150, p0: 15, p1: 30, col: '#B45309' },
      { id: 'gothic',  label: T('era_gothic','Gothic'),       short: T('era_s_gothic','Goth.'),  min: 1150,  max: 1450, p0: 30, p1: 47, col: '#7C3AED' },
      { id: 'ren',     label: T('era_ren','Renaissance'),     short: T('era_s_ren','Ren.'),      min: 1450,  max: 1620, p0: 47, p1: 62, col: '#2563EB' },
      { id: 'baroque', label: T('era_baroque','Baroque'),     short: T('era_s_baroque','Bar.'),  min: 1620,  max: 1850, p0: 62, p1: 76, col: '#DB2777' },
      { id: 'modern',  label: T('era_modern','Modern'),       short: T('era_s_modern','Mod.'),   min: 1850,  max: 1990, p0: 76, p1: 90, col: '#0D9488' },
      { id: 'now',     label: T('era_21st','21st c.'),        short: T('era_s_21st','21st'),     min: 1990,  max: 2030, p0: 90, p1: 100, col: '#0284C7' }
    ];
    var active = eras[eras.length - 1], pct = 95;
    for (var i = 0; i < eras.length; i++) {
      var e = eras[i];
      if (yr <= e.max || i === eras.length - 1) {
        active = e;
        var span = Math.max(1, e.max - e.min);
        var u = Math.max(0, Math.min(1, (yr - e.min) / span));
        pct = e.p0 + u * (e.p1 - e.p0);
        break;
      }
    }
    var yrLabel = yr < 0 ? (Math.abs(yr) + ' ' + T('era_bc','BC')) : (yr < 400 ? (yr + ' ' + T('era_ad','AD')) : String(yr));
    var segs = eras.map(function (e) {
      return '<span class="orb-era-seg' + (e.id === active.id ? ' active' : '') + '" style="width:' + (e.p1 - e.p0) + '%;--ec:' + e.col + '"></span>';
    }).join('');
    var ticks = '<div class="orb-era-ticks">' + eras.map(function (e) {
      return '<span class="orb-era-tick' + (e.id === active.id ? ' active' : '') + '" style="width:' + (e.p1 - e.p0) + '%;--ec:' + e.col + '">' + e.short + '</span>';
    }).join('') + '</div>';

    host.innerHTML =
      '<div class="orb-era-box">' +
        '<div class="orb-era-head">' +
          '<span class="orb-era-title">' + ic('history') + '<span>' + esc(T('era_prefix','')) + esc(active.label) + esc(T('era_suffix',' Era')) + '</span></span>' +
          '<span class="orb-era-year" style="--ec:' + active.col + '">' + esc(yrLabel) + '</span>' +
        '</div>' +
        '<div class="orb-era-track">' + segs +
          '<span class="orb-era-pin" style="left:' + Math.max(3, Math.min(97, pct)).toFixed(1) + '%;--ec:' + active.col + '"></span>' +
        '</div>' +
        ticks +
      '</div>';
    host.style.display = 'block';
  }

  function initAreaScale(root) {
    if (!root || !root.querySelector('.wg-answer')) return;
    var gEl = root.querySelector('.cotw-globe[data-show-landmarks][data-id]');
    if (!gEl) return;
    var cid = (gEl.getAttribute('data-id') || '').trim();
    if (!cid) return;

    function mountScale() {
      if (!window.COTWGlobe || !window.COTWGlobe.renderAreaScale) return;
      // 1. Add compact km² pill into .wg-glance
      var glance = root.querySelector('.wg-glance');
      var km2 = window.COTWGlobe.getAreaKm2 ? window.COTWGlobe.getAreaKm2(cid) : 0;
      if (glance && km2 > 0 && !glance.querySelector('.orb-area-glance')) {
        var sp = document.createElement('span');
        sp.className = 'wg-glance-item orb-area-glance';
        sp.innerHTML = '<span class="wg-glance-label">' + esc(T('lbl_area','Area')) + '</span> ' + km2.toLocaleString() + ' ' + esc(T('lbl_km2','km²'));
        glance.appendChild(sp);
      }

      // 2. Mount visual true equal-area silhouette comparator inside Passport & Info
      var fullInfo = root.querySelector('.wg-full-info');
      if (!fullInfo || fullInfo.querySelector('.orb-scale-row')) return;
      var row = document.createElement('div');
      row.className = 'wg-info-row orb-scale-row';
      row.innerHTML =
        '<div class="wg-info-k">' + esc(T('lbl_scale','Scale')) + '</div>' +
        '<div class="wg-info-v">' +
          '<div class="orb-scale-box">' +
            '<canvas class="orb-scale-cvs"></canvas>' +
            '<div class="orb-scale-meta"><span class="orb-scale-km"></span><span class="orb-scale-ratio"></span></div>' +
          '</div>' +
        '</div>';
      fullInfo.appendChild(row);
      var cvs = row.querySelector('.orb-scale-cvs');
      var info = window.COTWGlobe.renderAreaScale(cvs, cid);
      if (info) {
        row.querySelector('.orb-scale-km').textContent = info.km2.toLocaleString() + ' ' + T('lbl_km2','km²');
        row.querySelector('.orb-scale-ratio').textContent = '≈ ' + info.ratioText;
      } else {
        fullInfo.removeChild(row);
      }
    }
    mountScale();
    setTimeout(mountScale, 90);
  }

  function initBackStagger(root) {
    if (!root || !root.querySelector('.wg-answer')) return;
    var card = root.querySelector('.wg-card');
    if (card && !card.classList.contains('orb-stagger-done')) {
      card.classList.add('orb-stagger-done');
      var kids = card.children;
      for (var i = 0; i < kids.length; i++) {
        kids[i].classList.add('orb-stagger-item');
        kids[i].style.animationDelay = (i * 38) + 'ms';
      }
    }
  }

  // --- Interactive 2-Tab Session Mini-Dashboard (Overview | Collection) ---
  function openDashboardModal(root) {
    closeOverlays();
    refreshSessionDay();
    var tot = parseInt(get('wgSesTot') || '0', 10);
    var ok = parseInt(get('wgSesOk') || '0', 10);
    var st = parseInt(get('wgStreak') || '0', 10);
    var bestSt = parseInt(get('orbBestStreak') || '0', 10);
    var acc = tot ? Math.round((ok / tot) * 100) : 0;
    var ppCnt = parseInt(get('orbPpCnt') || '0', 10);
    var ppSum = parseInt(get('orbPpSum') || '0', 10);
    var ppBest = parseInt(get('orbPpBest') || '0', 10);
    var ppAvg = ppCnt ? Math.round(ppSum / ppCnt) : 0;

    var wm = readWrongMap();
    var hardList = Object.keys(wm).map(function (k) {
      return { key: k, label: wm[k].l || k, count: wm[k].c || 0 };
    }).filter(function (x) { return x.count >= 2; }).sort(function (a, b) { return b.count - a.count; });

    var unlocked = readUnlockedPins();
    var album = readSketchAlbum();
    var totalUnique = (window.COTWGlobe && window.COTWGlobe.uniqueGlyphCount) ? window.COTWGlobe.uniqueGlyphCount : 138;

    var r = 24, circ = 2 * Math.PI * r;
    var dashOff = circ * (1 - acc / 100);

    var hardHtml = hardList.length
      ? hardList.slice(0, 12).map(function (item) {
          return '<span class="orb-hard-chip" data-hkey="' + esc(item.key) + '"><span>' + esc(item.label) + '</span><em>' + item.count + '×</em><button type="button" class="orb-hard-del" title="' + esc(T('t_clear','Clear')) + '">×</button></span>';
        }).join('')
      : '<div class="orb-dash-empty">' + esc(T('dash_no_hard','No difficult cards right now. Keep going!')) + '</div>';

    var pinsHtml = unlocked.length
      ? unlocked.slice(0, 24).map(function (p) {
          return '<div class="orb-col-pin" title="' + esc(p.n + (p.r ? ' (' + p.r + ')' : '')) + '">' +
            '<canvas class="orb-pin-badge" data-pin-icon="' + esc(p.i) + '" data-size="30"></canvas>' +
            '<span>' + esc(p.n) + '</span></div>';
        }).join('')
      : '<div class="orb-dash-empty">' + esc(T('dash_no_pins','Study Landmarks cards to collect unique vector pins!')) + '</div>';

    var sketchesHtml = album.length
      ? album.map(function (sk) {
          return '<div class="orb-col-sk"><img src="' + sk.u + '" alt="' + esc(sk.t) + '"><span>' + esc(sk.t) + '</span></div>';
        }).join('')
      : '<div class="orb-dash-empty">' + esc(T('dash_no_sketches','Draw flags in Recall Flag mode to build your sketch album!')) + '</div>';

    var wrap = document.createElement('div');
    wrap.id = 'orb-dash-modal';
    wrap.className = 'orb-modal-backdrop';
    wrap.innerHTML =
      '<div class="orb-sheet orb-dash-sheet" role="dialog">' +
        '<div class="orb-sheet-head">' +
          '<span class="orb-sheet-title">' + ic('trophy') + '<span>Orbis Studio</span></span>' +
          '<button type="button" class="orb-icon-close" aria-label="' + esc(T('btn_close','Close')) + '">' + ic('x') + '</button>' +
        '</div>' +
        '<div class="orb-sheet-body">' +
        '<div class="orb-seg orb-dash-tabs">' +
          '<button type="button" class="orb-seg-btn active" data-dtab="overview">' + esc(T('dash_overview','Overview')) + '</button>' +
          '<button type="button" class="orb-seg-btn" data-dtab="collection">' + esc(T('dash_collection','Collection')) + ' (' + unlocked.length + ')</button>' +
        '</div>' +
        '<div class="orb-dpanel active" data-dpanel="overview">' +
          '<div class="orb-dash-grid">' +
            '<div class="orb-dash-card orb-dash-acc">' +
              '<svg class="orb-ring" viewBox="0 0 60 60" width="54" height="54">' +
                '<circle class="orb-ring-bg" cx="30" cy="30" r="' + r + '"/>' +
                '<circle class="orb-ring-fg" cx="30" cy="30" r="' + r + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + dashOff.toFixed(1) + '"/>' +
              '</svg>' +
              '<div class="orb-dash-val">' + (tot ? (acc + '%') : '—') + '</div>' +
              '<div class="orb-dash-lbl">' + ok + ' / ' + tot + ' ' + esc(T('dash_today','today')) + '</div>' +
            '</div>' +
            '<div class="orb-dash-card">' +
              '<div class="orb-dash-val">' + st + '</div>' +
              '<div class="orb-dash-lbl">' + esc(T('dash_streak','Current Streak')) + '</div>' +
              '<div class="orb-dash-sub">' + esc(T('dash_best','Best')) + ': ' + bestSt + '</div>' +
            '</div>' +
            '<div class="orb-dash-card">' +
              '<div class="orb-dash-val">' + (ppCnt ? ppAvg.toLocaleString() : '—') + '</div>' +
              '<div class="orb-dash-lbl">' + esc(T('dash_pp_avg','Pinpoint Avg')) + '</div>' +
              '<div class="orb-dash-sub">' + esc(T('dash_best','Best')) + ': ' + (ppCnt ? ppBest.toLocaleString() : '—') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="orb-dash-sec-title">' + esc(T('dash_hard_items','Difficult Items')) + ' (' + hardList.length + ')</div>' +
          '<div class="orb-hard-list">' + hardHtml + '</div>' +
          '<div class="orb-dash-foot">' +
            '<button type="button" class="wg-q-btn orb-dash-reset">' + esc(T('dash_reset','Reset Session')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="orb-dpanel" data-dpanel="collection">' +
          '<div class="orb-dash-sec-title">' + esc(T('dash_pins','Unlocked Landmark Pins')) + ' (' + unlocked.length + ' / ' + totalUnique + ')</div>' +
          '<div class="orb-col-pins">' + pinsHtml + '</div>' +
          '<div class="orb-dash-sec-title" style="margin-top:12px">' + esc(T('dash_sketches','Recent Flag Sketches')) + ' (' + album.length + ')</div>' +
          '<div class="orb-col-sketches">' + sketchesHtml + '</div>' +
        '</div>' +
        '</div>' +
      '</div>';

    if (isNightTheme()) wrap.classList.add('orb-is-night');
    var host = document.body || document.documentElement;
    host.appendChild(wrap);
    if (document.body) document.body.classList.add('orb-modal-open');

    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeOverlays(); });
    wrap.querySelector('.orb-icon-close').addEventListener('click', function () { playSfx('tap'); closeOverlays(); });

    function renderModalBadges() {
      if (!window.COTWGlobe || !window.COTWGlobe.renderPinBadge) return;
      var bs = wrap.querySelectorAll('canvas.orb-pin-badge[data-pin-icon]');
      for (var bi = 0; bi < bs.length; bi++) {
        window.COTWGlobe.renderPinBadge(bs[bi], bs[bi].getAttribute('data-pin-icon'));
      }
    }

    var dTabs = wrap.querySelectorAll('.orb-dash-tabs .orb-seg-btn');
    var dPanels = wrap.querySelectorAll('.orb-dpanel');
    for (var ti = 0; ti < dTabs.length; ti++) {
      (function (tb) {
        tb.addEventListener('click', function () {
          var nm = tb.getAttribute('data-dtab');
          for (var j = 0; j < dTabs.length; j++) dTabs[j].classList.toggle('active', dTabs[j] === tb);
          for (var j = 0; j < dPanels.length; j++) dPanels[j].classList.toggle('active', dPanels[j].getAttribute('data-dpanel') === nm);
          if (nm === 'collection') renderModalBadges();
          playSfx('tap');
        });
      })(dTabs[ti]);
    }

    var delBtns = wrap.querySelectorAll('.orb-hard-del');
    for (var i = 0; i < delBtns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var chip = btn.closest('.orb-hard-chip');
          var hk = chip && chip.getAttribute('data-hkey');
          if (hk) {
            var cur = readWrongMap();
            delete cur[hk];
            writeWrongMap(cur);
            chip.parentNode.removeChild(chip);
            renderTopBarControls(root);
            playSfx('tap');
          }
        });
      })(delBtns[i]);
    }

    wrap.querySelector('.orb-dash-reset').addEventListener('click', function () {
      set('wgSesTot', '0'); set('wgSesOk', '0'); set('wgStreak', '0');
      renderTopBarControls(root);
      playSfx('tap');
      closeOverlays();
    });
  }

  // --- Fullscreen 3D Globe Studio Mode (⛶) ---
  var fsState = null;
  function exitGlobeFullscreen() {
    if (!fsState) return;
    var s = fsState;
    fsState = null;
    if (s.card) s.card.classList.remove('orb-fs-active');
    if (s.stage) s.stage.classList.remove('orb-fs-stage');
    if (s.hostSec) s.hostSec.classList.remove('orb-fs-host');
    if (s.hud) s.hud.classList.remove('orb-fs-hud');
    if (s.tpBar) s.tpBar.classList.remove('orb-fs-tp');
    if (s.fsBar && s.fsBar.parentNode) s.fsBar.parentNode.removeChild(s.fsBar);
    if (s.fsBtn) {
      s.fsBtn.innerHTML = ic('maximize');
      s.fsBtn.title = T('fs_globe','Fullscreen 3D Globe');
    }
    document.body.classList.remove('orb-fs-open');
    triggerGlobeRender();
  }

  function toggleGlobeFullscreen(globeEl) {
    if (fsState) {
      exitGlobeFullscreen();
      playSfx('tap');
      return;
    }
    var card = globeEl.closest('.wg-card');
    if (!card) return;
    var stage = globeEl.closest('.wg-quiz-stage') || globeEl.closest('.wg-map-stage');
    var hud = card.querySelector('.wg-quiz-hud');
    var tpBar = card.querySelector('.wg-tp-bar');
    var fsBtn = globeEl.querySelector('.cotw-globe-fs-btn');

    var hero = card.querySelector('.wg-quiz-hero') || card.querySelector('.wg-answer') || card.querySelector('.wg-prompt');
    var titleEl = hero && hero.querySelector('.wg-en');
    var titleTxt = titleEl ? (titleEl.childNodes[0] ? titleEl.childNodes[0].textContent.trim() : titleEl.textContent.trim()) : T('globe_title','Orbis 3D Globe');

    var fsBar = document.createElement('div');
    fsBar.className = 'orb-fs-topbar';
    fsBar.innerHTML =
      '<span class="orb-fs-title">' + esc(titleTxt) + '</span>' +
      '<button type="button" class="orb-fs-exit">' + ic('minimize') + '<span>' + esc(T('btn_exit','Exit')) + '</span></button>';
    card.insertBefore(fsBar, card.firstChild);
    fsBar.querySelector('.orb-fs-exit').addEventListener('click', function (e) {
      e.preventDefault();
      playSfx('tap');
      exitGlobeFullscreen();
    });

    var hostSec = stage && stage.closest ? stage.closest('.wg-section') : null;
    card.classList.add('orb-fs-active');
    if (stage) stage.classList.add('orb-fs-stage');
    if (hostSec) hostSec.classList.add('orb-fs-host');
    if (hud) hud.classList.add('orb-fs-hud');
    if (tpBar) tpBar.classList.add('orb-fs-tp');
    if (fsBtn) {
      fsBtn.innerHTML = ic('minimize');
      fsBtn.title = T('fs_exit_esc','Exit Fullscreen (Esc)');
    }
    document.body.classList.add('orb-fs-open');
    fsState = { card: card, stage: stage, hostSec: hostSec, hud: hud, tpBar: tpBar, fsBar: fsBar, fsBtn: fsBtn };
    playSfx('tap'); vibe('tap');
    triggerGlobeRender();
    setTimeout(triggerGlobeRender, 120);
  }

  function initGlobeFullscreen(root) {
    exitGlobeFullscreen();
    if (!root || root.getAttribute('data-orb-fs-bound')) return;
    root.setAttribute('data-orb-fs-bound', '1');
    root.addEventListener('orb-toggle-fs', function (ev) {
      var gEl = ev.target && ev.target.closest ? ev.target.closest('.cotw-globe') : null;
      if (gEl) toggleGlobeFullscreen(gEl);
    });
  }

  // --- Interactive Country Passport (Clickable Neighbors & Landmarks + Flag Watermark) ---
  function switchToGlobeTab(root) {
    var sw = root.querySelector('.wg-map-switcher');
    if (sw) {
      var gBtn = sw.querySelector('.wg-tab-btn[data-tab="globe"]');
      if (gBtn && !gBtn.classList.contains('active')) gBtn.click();
    }
    var gEl = root.querySelector('.cotw-globe');
    if (gEl && gEl.scrollIntoView) {
      try { gEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    }
    return gEl;
  }


  // --- Orbis 2.0: 248 Countries, Territories & Disputed States Interactive Dossier (Pop, Lang, Currency, Peak, EN/RU Hook) ---
  var ORBIS_COUNTRIES = {"001":["42.6M","Pashto, Dari","Afghani (AFN)","Noshaq (7,492 m)","Landlocked crossroads of Central and South Asia crossed by the towering Hindu Kush range.","Горная страна без выхода к морю на стыке Центральной и Южной Азии, рассечённая хребтом Гиндукуш."],"003":["2.77M","Albanian","Lek (ALL)","Mount Korab (2,764 m)","Balkan Adriatic coast nation known as Shqipëria (\"Land of the Eagles\") — home to 170,000 Cold War bunkers.","Балканская страна на Адриатике, известная как Шкиперия («Страна орлов») и своими 170 тысячами бункеров."],"004":["46.8M","Arabic, Tamazight","Algerian dinar (DZD)","Mount Tahat (2,908 m)","Largest country in Africa and the Arab world — over 80% of its territory lies inside the Sahara Desert.","Крупнейшая страна Африки и арабского мира — свыше 80% её территории занимает пустыня Сахара."],"006":["82K","Catalan","Euro (EUR)","Coma Pedrosa (2,942 m)","Pyrenean microstate wedged between France and Spain; co-ruled by the French President and the Bishop of Urgell.","Карликовое княжество в Пиренеях между Францией и Испанией — единственное в мире с каталанским как единственным госязыком."],"007":["37.9M","Portuguese","Kwanza (AOA)","Mount Moco (2,620 m)","Resource-rich Atlantic coast nation in Southern Africa with the oil-rich northern exclave of Cabinda.","Крупная страна на атлантическом побережье Южной Африки с нефтеносным эксклавом Кабинда."],"009":["94K","English","East Caribbean dollar (XCD)","Boggy Peak (402 m)","Twin-island Caribbean nation boasting 365 beaches — one for every single day of the year.","Двухостровное государство в Карибском море, знаменитое своими 365 пляжами — по одному на каждый день года."],"010":["45.7M","Spanish","Argentine peso (ARS)","Aconcagua (6,961 m)","Eighth-largest country on Earth, stretching from subtropical Iguazú Falls to sub-Antarctic Tierra del Fuego and Mt. Aconcagua.","Восьмая по площади страна мира — от водопадов Игуасу до Огненной Земли и высочайшей вершины Америк Аконкагуа."],"011":["3.0M","Armenian","Armenian dram (AMD)","Mount Aragats (4,090 m)","Highland South Caucasus nation — the first state to adopt Christianity (301 AD), framed by views of Mount Ararat.","Высокогорная страна Закавказья — первое государство, принявшее христианство (301 г.), с видами на Арарат."],"013":["27.2M","English","Australian dollar (AUD)","Mount Kosciuszko (2,228 m)","Both a country and a continent — home to the Great Barrier Reef, the Outback, and unique marsupials.","Единственная страна-материк на Земле — дом Большого Барьерного рифа, Аутбэка и уникальных сумчатых."],"014":["9.17M","German","Euro (EUR)","Grossglockner (3,798 m)","Landlocked Alpine republic in Central Europe — classical music capital of the world (Mozart, Beethoven, Schubert).","Альпийская республика в центре Европы — мировая столица классической музыки и родина Моцарта."],"015":["10.2M","Azerbaijani","Manat (AZN)","Mount Bazardüzü (4,466 m)","\"Land of Fire\" on the Caspian Sea — home to half of the world's mud volcanoes and the Nakhchivan exclave.","«Страна огней» на Каспийском море — здесь находится половина грязевых вулканов мира и эксклав Нахичевань."],"016":["401K","English","Bahamian dollar (BSD)","Mount Alvernia (63 m)","Archipelago of 700+ low-lying coral islands southeast of Florida — where Columbus first made landfall in 1492.","Архипелаг из 700+ коралловых островов к юго-востоку от Флориды, где в 1492 году высадился Колумб."],"017":["1.58M","Arabic","Bahraini dinar (BHD)","Mountain of Smoke (134 m)","Island kingdom in the Persian Gulf linked to Saudi Arabia by the 25 km King Fahd Causeway.","Островное королевство в Персидском заливе, соединённое с Саудовской Аравией 25-километровым мостом."],"018":["173.6M","Bengali","Taka (BDT)","Saka Haphong (1,052 m)","Built on the fertile Ganges–Brahmaputra delta — world's most densely populated large country, home to the Sundarbans.","Расположен в плодородной дельте Ганга и Брахпутры — самая густонаселённая крупная страна мира."],"019":["282K","English","Barbadian dollar (BBD)","Mount Hillaby (340 m)","Easternmost Caribbean island, famed for coral limestone caves, rum heritage, and its trident flag.","Самый восточный остров Карибского региона, известный коралловыми пляжами, ромом и трезубцем на флаге."],"020":["9.15M","Belarusian, Russian","Belarusian ruble (BYN)","Dzyarzhynskaya Hara (345 m)","Landlocked Eastern European nation of vast glacial lakes, marshes, and the ancient Białowieża bison forest.","Восточноевропейская страна без выхода к морю, край озёр, лесов и древней Беловежской пущи с зубрами."],"021":["11.8M","Dutch, French, German","Euro (EUR)","Signal de Botrange (694 m)","Multilingual crossroads of Western Europe — Brussels serves as de facto capital of both the EU and NATO.","Многоязычный перекрёсток Западной Европы — Брюссель является штаб-квартирой ЕС и НАТО."],"022":["417K","English","Belize dollar (BZD)","Doyle's Delight (1,124 m)","Only English-speaking country in Central America — home to the Great Blue Hole and Maya temples.","Единственная англоязычная страна Центральной Америки — родина Большой голубой дыры и руин майя."],"023":["14.5M","French","West African CFA franc (XOF)","Mont Sokbaro (658 m)","Narrow West African nation on the Gulf of Guinea — historical birthplace of Vodun (Voodoo) and the Dahomey Kingdom.","Вытянутая страна в Западной Африке на Гвинейском заливе — родина религии вуду и древнего царства Дагомея."],"025":["792K","Dzongkha","Ngultrum (BTN)","Gangkhar Puensum (7,570 m)","Himalayan kingdom that measures Gross National Happiness and is the world's first carbon-negative nation.","Гималайское королевство «Валового национального счастья» и первая углеродно-отрицательная страна мира."],"026":["12.4M","Spanish, Quechua, Aymara","Boliviano (BOB)","Nevado Sajama (6,542 m)","High-altitude Andean nation famous for the Salar de Uyuni salt flat and Lake Titicaca; La Paz is the highest capital.","Высокогорная страна в Андах — дом солончака Уюни, озера Титикака и самой высокогорной столицы Ла-Пас."],"028":["3.16M","Bosnian, Croatian, Serbian","Convertible mark (BAM)","Maglić (2,386 m)","Heart-shaped Balkan nation with only 20 km of Adriatic coast (Neum), famed for Sarajevo and Mostar's Old Bridge.","Балканская страна с крошечным 20-километровым выходом к Адриатике, знаменитая Сараево и Старым мостом в Мостаре."],"029":["2.52M","English, Setswana","Pula (BWP)","Otse Hill (1,491 m)","Landlocked Southern African nation dominated by the Kalahari Desert and the lush Okavango Inland Delta.","Страна в Южной Африке, объединяющая пустыню Калахари и уникальную внутреннюю дельту реки Окаванго."],"031":["212.0M","Portuguese","Brazilian real (BRL)","Pico da Neblina (2,995 m)","Fifth-largest country on Earth and the only Portuguese-speaking nation in the Americas — holds 60% of the Amazon.","Пятая по площади страна мира и единственная португалоязычная в Америке — вмещает 60% Амазонии."],"033":["463K","Malay","Brunei dollar (BND)","Bukit Pagon (1,850 m)","Tiny oil-rich sultanate split into two enclaves on Borneo's north coast, known for golden mosques and Kampong Ayer.","Богатый нефтью султанат из двух анклавов на севере Борнео, знаменитый золотыми мечетями и деревней на воде."],"034":["6.44M","Bulgarian","Bulgarian lev / EUR","Musala (2,925 m)","Balkan country on the Black Sea — birthplace of the Cyrillic alphabet and producer of ~70% of the world's rose oil.","Балканская страна на Чёрном море — родина кириллицы и крупнейший в мире производитель розового масла."],"035":["23.5M","Mooré, Dioula, Fula","West African CFA franc (XOF)","Mount Tenakourou (749 m)","Landlocked Sahel nation whose name means \"Land of Upright People\", famed for Ouagadougou's FESPACO film festival.","Страна Сахеля без выхода к морю, чьё название переводится как «Родина честных людей»."],"036":["14.0M","Kirundi, French, English","Burundian franc (BIF)","Mount Heha (2,684 m)","Small, hilly East African nation hugging the northeastern shore of Lake Tanganyika — the world's longest freshwater lake.","Небольшая холмистая страна в Восточной Африке на берегу озера Танганьика — самого длинного пресного озера мира."],"037":["525K","Portuguese","Cape Verdean escudo (CVE)","Pico do Fogo (2,829 m)","Volcanic 10-island archipelago ~570 km off Senegal, blending West African and Portuguese music (morna).","Вулканический архипелаг из 10 островов у берегов Сенегала, родина музыки морна и Сезарии Эворы."],"038":["17.6M","Khmer","Riel (KHR)","Phnom Aural (1,813 m)","Southeast Asian kingdom famous for Angkor Wat — the largest religious monument on Earth — featured right on its flag.","Королевство в Юго-Восточной Азии, знаменитое храмовым комплексом Ангкор-Ват — крупнейшим в мире, изображённым на флаге."],"039":["29.1M","French, English","Central African CFA franc (XAF)","Mount Cameroon (4,040 m)","Called \"Africa in Miniature\" for packing Sahara dunes, rainforests, savannas, and volcanic peaks into one country.","Называют «Африкой в миниатюре» за сочетание саванн, тропических лесов, пустыни и вулкана Камерун."],"040":["41.3M","English, French","Canadian dollar (CAD)","Mount Logan (5,959 m)","Second-largest country on Earth, holding the world's longest coastline (202,080 km) and more than half of all natural lakes.","Вторая по площади страна мира с самой длинной береговой линией на планете и половиной всех её озёр."],"042":["5.33M","Sango, French","Central African CFA franc (XAF)","Mount Ngaoui (1,410 m)","Landlocked nation at the exact geographic heart of Africa, covered by dense Congo Basin rainforest and savanna.","Страна в самом географическом центре Африки, покрытая саваннами и лесами бассейна Конго."],"043":["20.3M","Arabic, French","Central African CFA franc (XAF)","Emi Koussi (3,445 m)","Landlocked Sahara–Sahel nation named after Lake Chad and crowned by the volcanic Tibesti Mountains.","Страна на стыке Сахары и Сахеля, названная в честь озера Чад и увенчанная вулканическим нагорьем Тибести."],"044":["19.8M","Spanish","Chilean peso (CLP)","Ojos del Salado (6,893 m)","World's longest north–south country (4,300 km long, avg 177 km wide) — spans Atacama Desert, Andes, Patagonian fjords, and Easter Island.","Самая вытянутая с севера на юг страна мира (4 300 км) — от пустыни Атакама до Патагонии и острова Пасхи."],"045":["1.41B","Mandarin Chinese","Renminbi / Yuan (CNY)","Mount Everest (8,849 m)","World's fourth-largest country spanning 5 geographic time zones on a single official clock (Beijing Time) and 14 land neighbors.","Четвёртая по площади страна мира, живущая в одном часовом поясе и граничащая с 14 государствами (рекорд мира)."],"048":["52.9M","Spanish","Colombian peso (COP)","Pico Cristóbal Colón (5,730 m)","Only South American nation with both Pacific and Caribbean coasts; world leader in bird biodiversity and emeralds.","Единственная страна Южной Америки с выходом и к Тихому океану, и к Карибскому морю; мировой лидер по изумрудам."],"049":["867K","Comorian, Arabic, French","Comorian franc (KMF)","Mount Karthala (2,361 m)","Volcanic \"Perfume Islands\" in the Mozambique Channel — world's top producer of ylang-ylang essence.","Вулканические «Острова духов» в Мозамбикском проливе — главный мировой производитель масла иланг-иланга."],"050":["109.3M","French (Lingala, Swahili)","Congolese franc (CDF)","Mount Stanley (5,109 m)","Second-largest country in Africa, built around the mighty Congo River — home to the world's second-largest rainforest and bonobos.","Вторая по площади страна Африки в бассейне великой реки Конго — дом бонобо и вторых по величине джунглей мира."],"051":["6.33M","French","Central African CFA franc (XAF)","Mont Nabeba (1,020 m)","Equatorial nation across the Congo River from DR Congo — Brazzaville and Kinshasa are the world's closest capital pair.","Экваториальная страна на правом берегу Конго — Браззавиль и Киншаса являются самой близкой парой столиц на Земле."],"052":["15K","English, Cook Islands Māori","New Zealand dollar (NZD)","Te Manga (652 m)","Self-governing Polynesian archipelago of 15 islands in free association with New Zealand, famed for Aitutaki Lagoon.","Самоуправляемый полинезийский архипелаг из 15 островов в свободной ассоциации с Новой Зеландией."],"053":["5.13M","Spanish","Costa Rican colón (CRC)","Cerro Chirripó (3,820 m)","Central American eco-pioneer that abolished its military in 1948 and protects over 25% of its land as national parks.","Эко-лидер Центральной Америки: в 1948 году полностью отказалась от армии и отдала более 25% земли под заповедники."],"054":["31.9M","French","West African CFA franc (XOF)","Mount Nimba (1,752 m)","West African powerhouse producing ~40% of the world's cocoa; Yamoussoukro holds the Basilica of Our Lady of Peace.","Западноафриканская страна, дающая ~40% мирового какао; в Ямусукро стоит крупнейшая базилика мира."],"055":["3.86M","Croatian","Euro (EUR)","Dinara (1,831 m)","Crescent-shaped Balkan country with 1,244 Adriatic islands, walled Dubrovnik, and the birthplace of the necktie (cravat).","Страна-полумесяц на Адриатике с 1 244 островами, Дубровником и родина современного галстука."],"056":["10.9M","Spanish","Cuban peso (CUP)","Pico Turquino (1,974 m)","Largest island in the Caribbean, sitting just 145 km south of Florida — famous for Havana, vintage cars, and salsa.","Крупнейший остров Карибского моря всего в 145 км от Флориды — знаменит Гаваной, ретро-авто и сальсой."],"058":["1.36M","Greek, Turkish","Euro (EUR)","Mount Olympus (1,952 m)","Eastern Mediterranean island crossroads of Europe and the Middle East — one of only two countries putting its map on its flag.","Остров в Восточном Средиземноморье — одна из двух стран мира, изобразивших собственный силуэт карты на флаге."],"059":["10.9M","Czech","Czech koruna (CZK)","Sněžka (1,603 m)","Landlocked Central European heartland (Bohemia & Moravia) famous for Prague's \"City of a Hundred Spires\" and Pilsner beer.","Сердце Центральной Европы (Богемия и Моравия), знаменитое «стобашенной» Прагой и пилснером."],"060":["5.98M","Danish","Danish krone (DKK)","Møllehøj (171 m)","Flattest Nordic kingdom spanning Jutland and 400+ islands (plus Greenland & the Faroes) — home of LEGO and the oldest national flag.","Скандинавское королевство на Ютландии и 400+ островах — родина LEGO и старейшего государственного флага мира (1219)."],"061":["1.17M","French, Arabic","Djiboutian franc (DJF)","Mousa Ali (2,028 m)","Strategic Horn of Africa port on the Bab-el-Mandeb Strait; Lake Assal (-155 m) is the lowest point in Africa.","Стратегический порт у Баб-эль-Мандебского пролива; озеро Ассаль (-155 м) — самая низкая точка Африки."],"062":["66K","English","East Caribbean dollar (XCD)","Morne Diablotins (1,447 m)","The \"Nature Island\" of the Caribbean — hosts Boiling Lake (world's 2nd largest hot spring) and one of only two flags with purple.","«Остров природы» Карибского моря с Кипящим озером — один из всего двух флагов мира с фиолетовым цветом."],"063":["11.4M","Spanish","Dominican peso (DOP)","Pico Duarte (3,098 m)","Eastern two-thirds of Hispaniola — holds both the highest peak (Pico Duarte) and lowest point (Lake Enriquillo) in the Caribbean.","Восточная часть острова Гаити — здесь находятся и высочайшая вершина, и низшая точка всего Карибского региона."],"064":["18.1M","Spanish","US dollar (USD)","Chimborazo (6,263 m)","Named for the Equator; includes the Galápagos Islands, and Mt. Chimborazo's summit is the farthest point from Earth's center.","Назван в честь экватора; включает Галапагосы, а вершина Чимборасо — самая удалённая от центра Земли точка."],"065":["116.5M","Arabic","Egyptian pound (EGP)","Mount Catherine (2,629 m)","Transcontinental Nile civilization linking Africa and Asia via the Sinai Peninsula and the vital Suez Canal.","Трансконтинентальная цивилизация Нила, связывающая Африку и Азию через Синай и Суэцкий канал."],"066":["6.34M","Spanish","US dollar (USD)","Cerro El Pital (2,730 m)","Smallest and most densely populated Central American country — the \"Land of Volcanoes\" facing only the Pacific.","Самая маленькая страна Центральной Америки — «Страна вулканов», выходящая только к Тихому океану."],"067":["1.89M","Spanish, French, Portuguese","Central African CFA franc (XAF)","Pico Basile (3,011 m)","Only Spanish-speaking country in Africa — split between mainland Río Muni and volcanic Bioko Island (home to Malabo).","Единственная испаноязычная страна Африки — состоит из материковой части и вулканического острова Биоко."],"068":["3.54M","Tigrinya, Arabic, English","Nakfa (ERN)","Emba Soira (3,018 m)","Red Sea nation in the Horn of Africa; its modernist capital Asmara is a UNESCO-listed open-air museum of Art Deco.","Страна на Красном море у Африканского Рога; её столица Асмэра — музей архитектуры ар-деко под открытым небом."],"069":["1.37M","Estonian","Euro (EUR)","Suur Munamägi (318 m)","Northernmost Baltic state of 2,200+ islands and half-forested plains — global pioneer of digital e-government.","Самая северная из стран Балтии с 2 200+ островами — мировой пионер цифрового электронного государства."],"070":["1.24M","Swazi, English","Lilangeni (SZL)","Emlembe (1,862 m)","Tiny landlocked kingdom in Southern Africa (formerly Swaziland) tucked between South Africa and Mozambique.","Небольшое королевство без выхода к морю (ранее Свазиленд), зажатое между ЮАР и Мозамбиком."],"071":["132.1M","Amharic","Ethiopian birr (ETB)","Ras Dashen (4,550 m)","Birthplace of Arabica coffee and the Blue Nile — never colonized, keeping its own 13-month calendar and ancient script.","Родина кофе арабика и Голубого Нила — никогда не была колонией, живёт по собственному 13-месячному календарю."],"074":["929K","English, Fijian, Fiji Hindi","Fijian dollar (FJD)","Mount Tomanivi (1,324 m)","Melanesian archipelago of 330+ South Pacific islands crossed by the 180th meridian (antimeridian).","Меланезийский архипелаг из 330+ островов в Тихом океане, через который проходит 180-й меридиан."],"075":["5.62M","Finnish, Swedish","Euro (EUR)","Halti (1,324 m)","\"Land of a Thousand Lakes\" (actually 188,000!) — Europe's most forested country, home of saunas and Lapland.","«Страна тысячи озёр» (на деле их 188 тысяч!) — самая лесистая страна Европы, родина сауны и Лапландии."],"076":["68.5M","French","Euro (EUR)","Mont Blanc (4,808 m)","World's most visited country — thanks to overseas territories, spans 12 time zones (more than any other nation on Earth!).","Самая посещаемая страна мира — благодаря заморским территориям охватывает 12 часовых поясов (мировой рекорд!)."],"080":["2.54M","French","Central African CFA franc (XAF)","Mont Bengoué (1,070 m)","Equatorial Atlantic nation covered by ~88% pristine rainforest — one of the last strongholds of forest elephants and gorillas.","Экваториальная страна на Атлантике, на 88% покрытая нетронутыми тропическими лесами с гориллами и слонами."],"081":["2.76M","English","Dalasi (GMD)","Red Rock (53 m)","Smallest country on mainland Africa — a narrow ribbon following the Gambia River, completely surrounded by Senegal except its coast.","Самая маленькая страна материковой Африки — узкая лента вдоль реки Гамбия, окружённая Сенегалом."],"082":["3.70M","Georgian","Georgian lari (GEL)","Shkhara (5,193 m)","Caucasus nation between the Black Sea and towering snow peaks — cradle of 8,000-year-old qvevri winemaking.","Горная страна Кавказа у Чёрного моря — древнейшая колыбель виноделия (8 000 лет) и уникального алфавита."],"083":["83.5M","German","Euro (EUR)","Zugspitze (2,962 m)","Europe's largest economy and most populous EU nation — borders 9 countries and counts over 20,000 castles.","Крупнейшая экономика Европы в самом центре континента — граничит с 9 странами и насчитывает свыше 20 000 замков."],"084":["34.4M","English","Ghanaian cedi (GHS)","Mount Afadja (885 m)","First sub-Saharan country to gain independence (1957); home to Lake Volta — the world's largest artificial reservoir by area.","Первая страна Тропической Африки, обретшая независимость (1957); здесь находится гигантское водохранилище Вольта."],"086":["10.4M","Greek","Euro (EUR)","Mount Olympus (2,917 m)","Cradle of democracy and the Olympic Games — spans a rugged Balkan peninsula and ~6,000 Aegean & Ionian islands.","Колыбель демократии и Олимпийских игр — охватывает Балканский полуостров и около 6 000 островов."],"088":["117K","English","East Caribbean dollar (XCD)","Mount Saint Catherine (840 m)","Caribbean \"Spice Isle\" — one of the world's top nutmeg producers, featuring a nutmeg pod right on its flag.","Карибский «Остров специй» — мировой поставщик мускатного ореха, изображённого прямо на его флаге."],"091":["18.4M","Spanish","Quetzal (GTQ)","Volcán Tajumulco (4,220 m)","Heart of ancient Maya civilization (Tikal) and home to Central America's highest peak plus 37 volcanoes.","Сердце древней цивилизации майя (Тикаль) и самая высокая вершина Центральной Америки среди 37 вулканов."],"093":["14.8M","French","Guinean franc (GNF)","Mount Nimba (1,752 m)","\"Water tower of West Africa\" — the Niger, Senegal, and Gambia rivers all rise in its Fouta Djallon highlands.","«Водонапорная башня Западной Африки» — в её горах Фута-Джаллон берут начало реки Нигер, Сенегал и Гамбия."],"094":["2.20M","Portuguese","West African CFA franc (XOF)","Monte Torin (262 m)","Small Portuguese-speaking West African nation of mangrove estuaries and the UNESCO-listed Bijagós Archipelago.","Небольшая португалоязычная страна Западной Африки с мангровыми реками и архипелагом Бижагош."],"095":["831K","English","Guyanese dollar (GYD)","Mount Roraima (2,810 m)","Only English-speaking country in South America — ~85% rainforest, home to Kaieteur Falls and flat-topped Mt. Roraima.","Единственная англоязычная страна Южной Америки — на 85% покрыта джунглями, родина столовой горы Рорайма."],"096":["11.8M","French, Haitian Creole","Gourde (HTG)","Pic la Selle (2,680 m)","Western third of Hispaniola — the world's first Black-led republic (1804); its Taíno name Ayiti means \"Land of High Mountains\".","Западная треть острова Гаити — первая в мире независимая республика бывших рабов (1804); «Аити» значит «Горная страна»."],"098":["~800","Italian, Latin","Euro (EUR)","Vatican Hill (75 m)","World's smallest sovereign state (0.49 km²), completely enclaved inside Rome — home to St. Peter's Basilica and the Sistine Chapel.","Самое маленькое государство мира (0,49 км²) внутри Рима — дом собора Святого Петра и Сикстинской капеллы."],"099":["10.8M","Spanish","Lempira (HNL)","Cerro Las Minas (2,870 m)","Mountainous Central American nation between Caribbean and Pacific — home to the Maya sculptures of Copán and Roatán reef.","Горная страна Центральной Америки между двумя океанами — знаменита городом майя Копан и рифами Роатана."],"101":["9.58M","Hungarian","Forint (HUF)","Kékes (1,014 m)","Danube basin nation speaking a non-Indo-European Uralic language; home to Lake Balaton and Budapest's thermal baths.","Страна в долине Дуная с уникальным уральским языком, озером Балатон и термальными купальнями Будапешта."],"102":["393K","Icelandic","Icelandic króna (ISK)","Hvannadalshnúkur (2,110 m)","North Atlantic \"Land of Fire and Ice\" straddling the Mid-Atlantic Ridge — powered almost 100% by geothermal & hydro energy.","«Страна льда и пламени» на Срединно-Атлантическом хребте — почти 100% энергии получает от вулканов и рек."],"103":["1.45B","Hindi, English (+21)","Indian rupee (INR)","Kangchenjunga (8,586 m)","World's most populous country and seventh-largest by area — stretches from Himalayan glaciers to tropical Kerala and the Taj Mahal.","Самая населённая страна мира и седьмая по площади — от ледников Гималаев до тропиков Кералы и Тадж-Махала."],"104":["283.5M","Indonesian","Indonesian rupiah (IDR)","Puncak Jaya (4,884 m)","World's largest archipelago state (~17,500 islands) spanning the Ring of Fire — home to Komodo dragons and Borobudur.","Крупнейший архипелаг мира (~17 500 островов) на Тихоокеанском огненном кольце — родина варанов Комодо."],"105":["91.6M","Persian (Farsi)","Iranian rial (IRR)","Mount Damavand (5,610 m)","Historic Persia between the Caspian Sea and Persian Gulf — home to Persepolis, Isfahan, and Asia's highest volcano Damavand.","Историческая Персия между Каспием и Персидским заливом — родина Персеполя и высочайшего вулкана Азии Демавенд."],"106":["46.0M","Arabic, Kurdish","Iraqi dinar (IQD)","Cheekha Dar (3,611 m)","Ancient Mesopotamia (\"Land Between the Rivers\" Tigris & Euphrates) — cradle of writing, Babylon, and the wheel.","Древняя Месопотамия между Тигром и Евфратом — колыбель письменности, Вавилона и шумерской цивилизации."],"107":["5.38M","Irish, English","Euro (EUR)","Carrauntoohil (1,038 m)","The \"Emerald Isle\" on Europe's western Atlantic fringe — famous for the Cliffs of Moher, Guinness, and literary giants.","«Изумрудный остров» на западном краю Европы — знаменит утёсами Мохер, кельтским наследием и литературой."],"109":["9.97M","Hebrew","Israeli new shekel (ILS)","Mount Meron (1,208 m)","Eastern Mediterranean nation spanning the Negev Desert, Dead Sea, and Jerusalem — sacred to Judaism, Christianity, and Islam.","Страна в Восточном Средиземноморье от пустыни Негев до Иерусалима и Мёртвого моря."],"110":["58.9M","Italian","Euro (EUR)","Mont Blanc (4,808 m)","Boot-shaped Mediterranean peninsula holding more UNESCO World Heritage Sites (60) than any other country on Earth.","Апеннинский «сапог» в Средиземноморье — абсолютный мировой лидер по числу объектов ЮНЕСКО (60)."],"111":["2.84M","English","Jamaican dollar (JMD)","Blue Mountain Peak (2,256 m)","Third-largest Caribbean island — birthplace of reggae, Blue Mountain coffee, and the only national flag with no red, white, or blue.","Третий по величине остров Карибского моря — родина регги и единственный флаг мира без красного, белого и синего."],"112":["123.7M","Japanese","Japanese yen (JPY)","Mount Fuji (3,776 m)","\"Land of the Rising Sun\" across 4 main islands (Honshu, Hokkaido, Kyushu, Shikoku) — Tokyo is the world's largest metro area.","«Страна восходящего солнца» на 4 главных островах — Токио является крупнейшей агломерацией планеты."],"114":["11.6M","Arabic","Jordanian dinar (JOD)","Jabal Umm al Dami (1,854 m)","Desert kingdom bordering the Dead Sea and Red Sea — famed for rose-red rock-carved Petra and Mars-like Wadi Rum.","Королевство у Мёртвого и Красного морей, знаменитое высеченной в розовых скалах Петрой и пустыней Вади-Рам."],"115":["20.6M","Kazakh, Russian","Tenge (KZT)","Khan Tengri (7,010 m)","World's largest landlocked country (9th largest overall) — vast steppe from the Caspian to Altai, home to Baikonur Cosmodrome.","Крупнейшая в мире страна без выхода к океану (9-я по площади) — от Каспия до Алтая, здесь расположен Байконур."],"116":["56.4M","Swahili, English","Kenyan shilling (KES)","Mount Kenya (5,199 m)","East African safari capital bisected by the Equator and Great Rift Valley — world-famous for the Maasai Mara migration.","Столица африканских сафари на экваторе и Великом рифте, знаменитая великой миграцией в Масаи-Мара."],"117":["135K","Gilbertese, English","Australian dollar (AUD)","Banaba (81 m)","33 Pacific atolls straddling BOTH the Equator and the 180th meridian — the ONLY country in all four hemispheres (UTC+14, first to see New Year!).","Единственная страна во всех четырёх полушариях (пояс UTC+14) — её жители первыми на Земле встречают Новый год."],"119":["4.93M","Arabic","Kuwaiti dinar (KWD)","Mutla Ridge (306 m)","Oil-rich emirate at the head of the Persian Gulf — the Kuwaiti dinar is the world's highest-valued currency unit.","Богатый нефтью эмират на северо-западе Персидского залива; кувейтский динар — самая дорогая валюта мира."],"120":["7.20M","Kyrgyz, Russian","Som (KGS)","Jengish Chokusu (7,439 m)","Alpine \"Switzerland of Central Asia\" — 94% mountainous (Tian Shan), home to giant alpine Lake Issyk-Kul.","«Швейцария Центральной Азии» — на 94% покрыта горами Тянь-Шаня, здесь лежит высокогорное озеро Иссык-Куль."],"121":["7.77M","Lao","Kip (LAK)","Phou Bia (2,819 m)","The ONLY landlocked country in Southeast Asia — shaped by the Mekong River and gilded Buddhist temples of Luang Prabang.","Единственная страна Юго-Восточной Азии без выхода к морю, вытянутая вдоль реки Меконг."],"122":["1.87M","Latvian","Euro (EUR)","Gaiziņkalns (312 m)","Central Baltic republic on the Gulf of Riga — its capital Riga is celebrated as Europe's premier Art Nouveau city.","Центральная из стран Балтии на Рижском заливе; Рига славится крупнейшей в Европе коллекцией модерна."],"123":["5.81M","Arabic","Lebanese pound (LBP)","Qurnat as Sawda' (3,088 m)","Eastern Mediterranean home of ancient Phoenicia, Baalbek temples, and ancient Lebanon Cedars immortalized on its flag.","Средиземноморская земля древней Финикии, храмов Баальбека и ливанского кедра на флаге."],"124":["2.34M","Sesotho, English","Loti (LSL)","Thabana Ntlenyana (3,482 m)","\"Kingdom in the Sky\" completely enclaved inside South Africa — the ONLY country whose entire territory lies above 1,000 m!","«Королевство в небе» — анклав внутри ЮАР и единственная страна мира, целиком лежащая выше 1 000 м над уровнем моря."],"125":["5.61M","English","Liberian dollar (LRD)","Mount Wuteve (1,440 m)","Africa's oldest republic (1847), founded by freed African-American settlers — its capital Monrovia honors US President Monroe.","Старейшая республика Африки (1847), основанная освобождёнными переселенцами из США (столица названа в честь Монро)."],"126":["7.38M","Arabic","Libyan dinar (LYD)","Bikku Bitti (2,267 m)","Fourth-largest country in Africa — ~90% Sahara Desert, holding Africa's largest proven oil reserves and Roman Leptis Magna.","Четвёртая по площади страна Африки (90% — Сахара) с крупнейшими на континенте запасами нефти и руинами Лептис-Магны."],"127":["40K","German","Swiss franc (CHF)","Grauspitz (2,599 m)","Alpine principality on the Rhine between Switzerland and Austria — one of only two doubly landlocked countries on Earth!","Альпийское княжество между Швейцарией и Австрией — одна из двух дважды не имеющих выхода к морю стран мира."],"128":["2.89M","Lithuanian","Euro (EUR)","Aukštojas Hill (294 m)","Southernmost Baltic nation — speaks Europe's oldest surviving Indo-European language and once led the vast Grand Duchy of Lithuania.","Самая южная из стран Балтии, сохранившая древнейший индоевропейский язык и память о Великом княжестве Литовском."],"129":["672K","Luxembourgish, French, German","Euro (EUR)","Kneiff (560 m)","World's last sovereign Grand Duchy, wedged between France, Germany, and Belgium — first nation to make all public transit free.","Последнее в мире Великое Герцогство между Францией, Германией и Бельгией — первая страна с бесплатным транспортом."],"131":["31.9M","Malagasy, French","Malagasy ariary (MGA)","Maromokotro (2,876 m)","Fourth-largest island on Earth, split from Africa 160M years ago — ~90% of its wildlife (lemurs, baobabs) exists nowhere else.","Четвёртый по величине остров мира — ~90% его флоры и фауны (лемуры, баобабы) не встречаются больше нигде."],"132":["21.7M","English, Chichewa","Malawian kwacha (MWK)","Mount Mulanje (3,002 m)","\"Warm Heart of Africa\" — narrow Rift Valley country hugging Lake Malawi, which holds more fish species than any other lake.","Узкая страна вдоль озера Малави (Ньяса), где обитает больше видов рыб, чем в любом другом озере мира."],"133":["35.6M","Malay","Ringgit (MYR)","Mount Kinabalu (4,095 m)","Split between the Malay Peninsula and Borneo — famed for Kuala Lumpur's Petronas Towers and Borneo's Mt. Kinabalu.","Разделена между Малаккским полуостровом и островом Борнео — знаменита башнями Петронас и горой Кинабалу."],"134":["528K","Dhivehi","Rufiyaa (MVR)","Villingili (5.1 m)","World's lowest-lying country (avg 1.5 m above sea level) — 1,192 coral islands across 26 Indian Ocean atolls.","Самая низко расположенная страна мира (средняя высота 1,5 м) — 1 192 коралловых острова в Индийском океане."],"135":["24.5M","Bambara (+12 national)","West African CFA franc (XOF)","Hombori Tondo (1,155 m)","Vast Sahara–Niger River country — home to legendary Timbuktu and the Great Mosque of Djenné (world's largest mud-brick building).","Страна в излучине Нигера и Сахаре — дом легендарного Тимбукту и великой глинобитной мечети Дженне."],"136":["563K","Maltese, English","Euro (EUR)","Ta' Dmejrek (253 m)","Mediterranean island archipelago south of Sicily — packed with 5,500-year-old megalithic temples older than Stonehenge.","Островное государство южнее Сицилии с мегалитическими храмами, которые древнее египетских пирамид."],"137":["38K","Marshallese, English","US dollar (USD)","Likiep Atoll (10 m)","29 Pacific coral atolls in Micronesia — includes Bikini Atoll, whose name inspired the modern swimsuit.","29 коралловых атоллов в Микронезии — включает атолл Бикини, давший название купальнику."],"139":["5.17M","Arabic","Ouguiya (MRU)","Kediet ej Jill (915 m)","Atlantic–Sahara nation famous for the Richat Structure (\"Eye of the Sahara\") and the 2.5 km iron-ore desert train.","Атлантическо-сахарская страна, знаменитая геологической структурой «Глаз Сахары» и 2,5-километровым рудным поездом."],"140":["1.27M","English, French, Creole","Mauritian rupee (MUR)","Piton de la Petite Rivière Noire (828 m)","Indian Ocean volcanic island east of Madagascar — former sole habitat of the extinct dodo bird.","Вулканический остров в Индийском океане к востоку от Мадагаскара — единственная родина вымершей птицы додо."],"142":["130.9M","Spanish","Mexican peso (MXN)","Pico de Orizaba (5,636 m)","World's most populous Spanish-speaking country — cradle of Maya & Aztec empires, chocolate, and the Chicxulub crater.","Крупнейшая испаноязычная страна мира — колыбель майя и ацтеков, родина шоколада и кратера Чиксулуб."],"143":["113K","English","US dollar (USD)","Nanlaud (782 m)","607 western Pacific islands across 4 states (Yap, Chuuk, Pohnpei, Kosrae) — home to Nan Madol's basalt \"Venice of the Pacific\".","607 островов в Тихом океане — здесь стоит древний базальтовый город на воде Нан-Мадол."],"144":["2.42M","Romanian","Moldovan leu (MDL)","Bălănești Hill (430 m)","Landlocked wine country between Romania and Ukraine — Mileștii Mici holds the world's largest underground wine cellar (200 km).","Винодельческая страна между Румынией и Украиной с крупнейшими в мире подземными винными погребами (200 км)."],"145":["39K","French","Euro (EUR)","Chemin des Révoires (161 m)","Second-smallest sovereign state (2.08 km²) on the French Riviera — world's most densely populated country, famed for Monte Carlo & F1.","Второе самое маленькое государство мира (2,08 км²) на Лазурном Берегу — дом Монте-Карло и Гран-при Формулы-1."],"146":["3.50M","Mongolian","Tögrög (MNT)","Khüiten Peak (4,374 m)","World's most sparsely populated sovereign country (~2 people/km²) — land of endless steppe, Gobi Desert, and Genghis Khan.","Самая малонаселённая страна мира (~2 чел./км²) — край бескрайних степей, пустыни Гоби и наследия Чингисхана."],"147":["624K","Montenegrin","Euro (EUR)","Zla Kolata (2,534 m)","Adriatic Balkan gem whose name means \"Black Mountain\" — home to fjord-like Bay of Kotor and Europe's deepest canyon (Tara).","Адриатическая жемчужина («Чёрная гора») с Боко-Которской бухтой и глубочайшим в Европе каньоном реки Тара."],"149":["38.1M","Arabic, Tamazight","Moroccan dirham (MAD)","Toubkal (4,167 m)","Northwestern corner of Africa facing both Atlantic and Mediterranean — famed for Marrakech, Atlas peaks, and the oldest university (Al-Qarawiyyin).","Северо-западные ворота Африки между Атлантикой и Средиземным морем — Атласские горы, Марракеш и старейший университет мира."],"150":["34.6M","Portuguese","Metical (MZN)","Monte Binga (2,436 m)","2,500 km Indian Ocean coastline opposite Madagascar — the only national flag displaying a modern rifle (AK-47) alongside a hoe and book.","2 500 км побережья Индийского океана напротив Мадагаскара — единственный флаг мира с изображением автомата АК-47."],"151":["54.5M","Burmese","Kyat (MMK)","Hkakabo Razi (5,881 m)","Southeast Asian land of the Irrawaddy River, Bagan's 2,000+ ancient pagodas, and Southeast Asia's tallest mountain.","Страна в Юго-Восточной Азии в долине Иравади, знаменитая 2 000 древних пагод Багана и высочайшей вершиной региона."],"152":["3.03M","English","Namibian dollar (NAD)","Königstein (2,573 m)","Southwestern African nation named after the Namib — Earth's oldest desert (~55M years) — with towering red Sossusvlei dunes.","Страна на юго-западе Африки, названная в честь Намиба — древнейшей пустыни Земли с гигантскими алыми дюнами."],"153":["12K","Nauruan, English","Australian dollar (AUD)","Command Ridge (71 m)","World's smallest island nation (21 km²) and third-smallest country overall — a single phosphate rock island in Micronesia.","Самое маленькое островное государство мира (21 км²) — одинокий фосфатный остров в Микронезии без официальной столицы."],"154":["29.7M","Nepali","Nepalese rupee (NPR)","Mount Everest (8,849 m)","Himalayan home to 8 of the world's 10 highest peaks (including Everest) and the ONLY non-rectangular national flag on Earth.","Гималайская страна с 8 из 10 высочайших вершин планеты (включая Эверест) и единственным непрямоугольным флагом мира."],"155":["18.0M","Dutch","Euro (EUR)","Mount Scenery (887 m, Saba)","About a quarter of its European land lies below sea level behind dikes; world leader in tulips, canals, and cycling.","Около четверти европейской территории лежит ниже уровня моря за дамбами — мировой центр тюльпанов и велосипедов."],"157":["5.34M","English, Māori","New Zealand dollar (NZD)","Aoraki / Mount Cook (3,724 m)","Two dramatic Pacific islands (North & South) of fjords, geysers, and Southern Alps — first country to grant women the vote (1893).","Два острова в Тихом океане с фьордами, гейзерами и Южными Альпами — первая страна, давшая женщинам право голоса (1893)."],"158":["6.92M","Spanish","Córdoba (NIO)","Mogotón (2,107 m)","Largest country in Central America — \"Land of Lakes and Volcanoes\", home to freshwater Lake Nicaragua with bull sharks.","Крупнейшая страна Центральной Америки — «Страна озёр и вулканов» с озером Никарагуа, где живут пресноводные акулы."],"159":["27.0M","Hausa, French","West African CFA franc (XOF)","Mont Idoukal-n-Taghès (2,022 m)","Largest landlocked country in West Africa — named for the Niger River, spanning the Sahara's Aïr Mountains and Ténéré dunes.","Крупнейшая страна Западной Африки без выхода к морю, охватывающая горы Аир и пески пустыни Тенере."],"160":["232.7M","English (+500 local)","Naira (NGN)","Chappal Waddi (2,419 m)","Africa's most populous country (\"Giant of Africa\"), home to Lagos, Nollywood cinema, and over 500 spoken languages.","Самая населённая страна Африки («Гигант Африки») — дом Лагоса, Нолливуда и свыше 500 языков."],"163":["26.5M","Korean","North Korean won (KPW)","Paektu Mountain (2,744 m)","Northern half of the Korean Peninsula, bordering China and Russia — crowned by volcanic Mount Paektu.","Северная половина Корейского полуострова на границе с Китаем и Россией, увенчанная вулканом Пэктусан."],"164":["1.82M","Macedonian, Albanian","Denar (MKD)","Mount Korab (2,764 m)","Landlocked Balkan nation home to Lake Ohrid — one of Europe's oldest and deepest lakes (~3 million years old).","Балканская страна без выхода к морю, где лежит Охридское озеро — одно из древнейших и глубочайших в Европе."],"166":["5.58M","Norwegian","Norwegian krone (NOK)","Galdhøpiggen (2,469 m)","Scandinavian \"Land of the Midnight Sun\" carved by deep fjords, holding the world's largest sovereign wealth fund.","Скандинавская «Страна полуночного солнца», изрезанная глубокими фьордами, с крупнейшим суверенным фондом мира."],"167":["5.28M","Arabic","Omani rial (OMR)","Jebel Shams (3,009 m)","Arabian Peninsula sultanate guarding the Strait of Hormuz (via its Musandam exclave), famed for frankincense and desert wadis.","Султанат на Аравийском полуострове, контролирующий Ормузский пролив через эксклав Мусандам."],"168":["251.3M","Urdu, English","Pakistani rupee (PKR)","K2 (8,611 m)","Fifth most populous nation — built along the Indus River and crowned by K2, Earth's second-highest mountain, in the Karakoram.","Пятая по населению страна мира в долине Инда — здесь возвышается К2 (Чогори), вторая вершина планеты."],"169":["18K","Palauan, English","US dollar (USD)","Mount Ngerchelchuus (242 m)","Western Pacific archipelago of 340+ limestone Rock Islands — created the world's first shark sanctuary and Jellyfish Lake.","Архипелаг в Микронезии из 340+ Скалистых островов — создал первый в мире заповедник акул и знаменит Озером медуз."],"171":["4.52M","Spanish","Balboa / US dollar (PAB/USD)","Volcán Barú (3,475 m)","S-shaped isthmus linking North and South America — the 82 km Panama Canal connects Atlantic and Pacific (sun rises over Pacific here!).","Перешеек между Северной и Южной Америкой с Панамским каналом — единственное место, где солнце встаёт над Тихим океаном и садится в Атлантику."],"172":["10.6M","Tok Pisin, English, Hiri Motu","Kina (PGK)","Mount Wilhelm (4,509 m)","Eastern half of New Guinea — world's most linguistically diverse country with 840+ distinct living languages.","Восточная половина Новой Гвинеи — мировой рекордсмен по языковому разнообразию (более 840 живых языков)."],"173":["6.93M","Spanish, Guaraní","Guaraní (PYG)","Cerro Peró (842 m)","\"Heart of South America\" — one of only two landlocked South American states, with a rare two-sided national flag.","«Сердце Южной Америки» — одна из двух не имеющих выхода к морю стран континента, с уникальным двусторонним флагом."],"174":["34.2M","Spanish, Quechua, Aymara","Sol (PEN)","Huascarán (6,768 m)","Heart of the Inca Empire (Machu Picchu, Cusco), source of the Amazon River, and home to the mysterious Nazca Lines.","Сердце империи инков (Мачу-Пикчу), исток Амазонки и загадочные геоглифы плато Наска."],"175":["115.8M","Filipino, English","Philippine peso (PHP)","Mount Apo (2,954 m)","7,641 tropical Pacific islands named after King Philip II of Spain — Asia's largest predominantly Catholic nation.","Архипелаг из 7 641 острова в Тихом океане, названный в честь испанского короля Филиппа II."],"177":["37.6M","Polish","Złoty (PLN)","Rysy (2,499 m)","Central European nation between the Baltic Sea and Tatra Mountains — home to medieval Kraków, Wieliczka Salt Mine, and Copernicus.","Страна между Балтийским морем и Татрами — родина Коперника, Шопена, Кракова и соляных копей Велички."],"178":["10.6M","Portuguese","Euro (EUR)","Mount Pico (2,351 m, Azores)","Europe's westernmost mainland nation (Cabo da Roca) — Age of Discovery pioneer and producer of half the world's cork.","Самая западная страна континентальной Европы (мыс Рока) — пионер Великих географических открытий и лидер по пробке."],"180":["3.05M","Arabic","Qatari riyal (QAR)","Qurayn Abu al Bawl (103 m)","Peninsula emirate jutting into the Persian Gulf — holds one of Earth's largest natural gas fields and futuristic Doha.","Полуостровной эмират в Персидском заливе с гигантскими запасами газа и футуристичной столицей Дохой."],"183":["19.0M","Romanian","Romanian leu (RON)","Moldoveanu (2,544 m)","Carpathian–Danube nation on the Black Sea — home to Transylvania, the Danube Delta, and Europe's only Eastern Romance language.","Страна Карпат и дельты Дуная у Чёрного моря — родина Трансильвании и единственного романского языка Восточной Европы."],"184":["144.8M","Russian","Russian ruble (RUB)","Mount Elbrus (5,642 m)","World's largest country (17.1M km²) spanning 11 time zones across Europe and Asia — home to Lake Baikal (20% of Earth's liquid fresh water).","Крупнейшая страна мира (17,1 млн км²) в 11 часовых поясах — здесь находится озеро Байкал (20% пресной воды Земли)."],"185":["14.3M","Kinyarwanda, French, English","Rwandan franc (RWF)","Mount Karisimbi (4,507 m)","\"Land of a Thousand Hills\" in East Africa — famed for Virunga mountain gorillas and Kigali, Africa's cleanest city.","«Страна тысячи холмов» в Восточной Африке — дом горных горилл Вирунги и чистейшей столицы Африки Кигали."],"188":["47K","English","East Caribbean dollar (XCD)","Mount Liamuiga (1,156 m)","Smallest sovereign state in the Western Hemisphere (261 km²) — twin volcanic islands in the Leeward Caribbean.","Самое маленькое государство Западного полушария (261 км²) — два вулканических острова в Карибском море."],"189":["180K","English","East Caribbean dollar (XCD)","Mount Gimie (950 m)","Caribbean island famous for its twin volcanic Piton spires (depicted on its flag) — the ONLY nation named after a historical woman.","Карибский остров с вулканическими пиками Питон на флаге — единственная страна мира, названная в честь реальной женщины."],"191":["101K","English","East Caribbean dollar (XCD)","La Soufrière (1,234 m)","Southern Caribbean archipelago of St. Vincent plus 32 Grenadine cays — filming location of Pirates of the Caribbean.","Архипелаг из острова Сент-Винсент и 32 островов Гренадины — место съёмок «Пиратов Карибского моря»."],"193":["218K","Samoan, English","Tālā (WST)","Mount Silisili (1,858 m)","Heart of Polynesia (Savai'i & Upolu) — jumped west across the International Date Line in 2011 to match Australia and NZ.","Сердце Полинезии — в 2011 году перепрыгнуло через линию перемены дат, чтобы жить в одном дне с Австралией."],"194":["34K","Italian","Euro (EUR)","Monte Titano (739 m)","World's oldest surviving republic (founded 301 AD), perched atop Mount Titano and completely enclaved inside Italy.","Старейшая республика мира (основана в 301 г.), расположенная на горе Титано и полностью окружённая Италией."],"195":["236K","Portuguese","Dobra (STN)","Pico de São Tomé (2,024 m)","Africa's second-smallest country — two lush volcanic islands right on the Equator in the Gulf of Guinea.","Вторая самая маленькая страна Африки — два зелёных вулканических острова на экваторе в Гвинейском заливе."],"196":["34.0M","Arabic","Saudi riyal (SAR)","Jabal Ferwa (3,002 m)","Largest Arabian Peninsula state — holds Mecca, Medina, the Rub' al Khali (\"Empty Quarter\"), and has zero permanent rivers.","Крупнейшая страна Аравии — хранитель Мекки, Медины и пустыни Руб-эль-Хали; не имеет ни одной постоянной реки."],"197":["18.5M","French, Wolof","West African CFA franc (XOF)","Baunez Ridge (648 m)","Westernmost point of mainland Africa (Cap-Vert in Dakar) — famed for pink Lake Retba and completely surrounding The Gambia.","Самая западная точка материковой Африки (Дакар) — знаменит розовым озером Ретба и окружает Гамбию."],"198":["6.60M","Serbian","Serbian dinar (RSD)","Midžor (2,169 m)","Danube–Balkan crossroads whose capital Belgrade sits at the confluence of the Sava and Danube; birthplace of Nikola Tesla's heritage.","Перекрёсток Балкан и Дуная — Белград стоит у слияния Савы и Дуная; один из мировых лидеров по экспорту малины."],"199":["130K","Seychellois Creole, English, French","Seychellois rupee (SCR)","Morne Seychellois (905 m)","Africa's smallest country by area and population — 115 granite and coral Indian Ocean islands famous for giant Aldabra tortoises.","Самая маленькая страна Африки — 115 гранитных и коралловых островов с гигантскими альдабрскими черепахами."],"200":["8.64M","English, Krio","Leone (SLE)","Mount Bintumani (1,945 m)","West African Atlantic coast named \"Lion Mountains\" by Portuguese navigators; capital Freetown was founded for freed slaves.","Страна Западной Африки («Львиные горы»), столица которой Фритаун была основана для освобождённых рабов."],"201":["6.04M","English, Malay, Mandarin, Tamil","Singapore dollar (SGD)","Bukit Timah Hill (164 m)","Ultra-modern island city-state guarding the Strait of Malacca — one of the world's busiest ports and greenest vertical cities.","Город-государство у Малаккского пролива — один из главных портов мира и эталон «города-сада» будущего."],"203":["5.42M","Slovak","Euro (EUR)","Gerlachovský štít (2,655 m)","Carpathian heart of Europe with more castles per capita than any other nation and the world's highest car production per person.","Карпатское сердце Европы — мировой лидер по числу замков и производству автомобилей на душу населения."],"204":["2.12M","Slovene","Euro (EUR)","Triglav (2,864 m)","Alpine-to-Adriatic gem featuring emerald Lake Bled, Postojna Cave, and three-peaked Mount Triglav on its coat of arms.","Альпийско-адриатическая страна с озером Блед, Постойнской пещерой и горой Триглав на гербе и флаге."],"205":["819K","English","Solomon Islands dollar (SBD)","Mount Popomanaseu (2,335 m)","Melanesian chain of 900+ forested islands east of Papua New Guinea — key WWII Pacific theater (Guadalcanal).","Меланезийская гряда из 900+ островов к востоку от Папуа — Новой Гвинеи (знаменитый Гуадалканал)."],"206":["19.0M","Somali, Arabic","Somali shilling (SOS)","Shimbiris (2,460 m)","Forms the eastern tip of the Horn of Africa with mainland Africa's longest coastline (3,333 km) facing the Gulf of Aden and Indian Ocean.","Образует остриё Африканского Рога и обладает самой длинной береговой линией на материке Африки (3 333 км)."],"207":["64.0M","12 official (Zulu, Xhosa, Afrikaans, English...)","South African rand (ZAR)","Mafadi (3,450 m)","The \"Rainbow Nation\" at Africa's southern tip (Cape Agulhas) — the ONLY country with 3 capitals (Pretoria, Cape Town, Bloemfontein)!","«Радужная нация» на южном краю Африки (мыс Игольный) — единственная страна мира с тремя столицами."],"209":["51.7M","Korean","South Korean won (KRW)","Hallasan (1,947 m)","Tech and pop-culture powerhouse on the southern Korean Peninsula — transformed from postwar poverty into a global innovation hub.","Технологический и культурный гигант на юге Корейского полуострова, знаменитый Сеулом, K-pop и электроникой."],"210":["11.9M","English","South Sudanese pound (SSP)","Kinyeti (3,187 m)","World's youngest UN member state (independent 2011), crossed by the White Nile and the vast Sudd wetlands.","Самое молодое государство — член ООН (независимость в 2011 г.), через которое течёт Белый Нил."],"211":["48.8M","Spanish (+Catalan, Basque, Galician)","Euro (EUR)","Mount Teide (3,715 m, Tenerife)","Occupies ~85% of the Iberian Peninsula plus the Balearic & Canary Islands — home to Sagrada Família, Alhambra, and the Prado.","Занимает 85% Пиренейского полуострова, Балеары и Канары — дом Саграда Фамилия, Альгамбры и музея Прадо."],"212":["21.9M","Sinhala, Tamil","Sri Lankan rupee (LKR)","Pidurutalagala (2,524 m)","Teardrop island off India's southern tip (formerly Ceylon) — world-famous for Ceylon tea, cinnamon, and Sigiriya rock fortress.","Остров-капля у южной оконечности Индии (ранее Цейлон) — знаменит цейлонским чаем, корицей и скалой Сигирия."],"213":["50.4M","Arabic, English","Sudanese pound (SDG)","Deriba Caldera (3,042 m)","Third-largest country in Africa — Khartoum stands where the White Nile and Blue Nile unite, and Nubia has more pyramids than Egypt!","Третья по площади страна Африки — в Хартуме сливаются Белый и Голубой Нил, а древних пирамид здесь больше, чем в Египте."],"214":["634K","Dutch","Surinamese dollar (SRD)","Julianatop (1,230 m)","Smallest country in South America and the ONLY Dutch-speaking sovereign state in the Americas — ~93% covered by Amazon rainforest!","Самая маленькая страна Южной Америки и единственная нидерландоязычная — на 93% покрыта джунглями Амазонии."],"216":["10.6M","Swedish","Swedish krona (SEK)","Kebnekaise (2,096 m)","Largest Nordic country — home of the Nobel Prize, Stockholm's 14-island archipelago, and ~267,000 islands (world #1!).","Крупнейшая страна Скандинавии — родина Нобелевской премии и мировой рекордсмен по числу островов (~267 тысяч)."],"217":["9.0M","German, French, Italian, Romansh","Swiss franc (CHF)","Dufourspitze (4,634 m)","Neutral Alpine confederation with a square flag — home to the Matterhorn, CERN, the Red Cross, and 4 national languages.","Нейтральная альпийская конфедерация с квадратным флагом — дом Маттерхорна, ЦЕРНа, Красного Креста и 4 языков."],"218":["24.7M","Arabic","Syrian pound (SYP)","Mount Hermon (2,814 m)","Eastern Mediterranean Levantine cradle — Damascus and Aleppo rank among the oldest continuously inhabited cities on Earth.","Древняя страна Леванта — Дамаск и Алеппо входят в число старейших непрерывно населённых городов планеты."],"219":["10.6M","Tajik","Somoni (TJS)","Ismoil Somoni Peak (7,495 m)","Central Asian \"Roof of the World\" — 93% covered by the soaring Pamir Mountains and crossed by the legendary Pamir Highway.","«Крыша мира» в Центральной Азии — на 93% занят высочайшими горами Памира и Памирским трактом."],"220":["68.6M","Swahili, English","Tanzanian shilling (TZS)","Mount Kilimanjaro (5,895 m)","East African wildlife giant uniting Tanganyika + Zanzibar — home to Serengeti, Ngorongoro Crater, and Africa's tallest peak Kilimanjaro.","Восточноафриканская страна, объединившая Танганьику и Занзибар — дом Серенгети и высочайшей горы Африки Килиманджаро."],"221":["71.7M","Thai","Baht (THB)","Doi Inthanon (2,565 m)","The ONLY Southeast Asian nation never colonized by a European power — famed for Bangkok, gilded temples, and Andaman islands.","Единственная страна Юго-Восточной Азии, никогда не бывшая европейской колонией — знаменита Бангкоком и храмами."],"222":["1.40M","Tetum, Portuguese","US dollar (USD)","Tatamailau (2,986 m)","First new sovereign state of the 21st century (2002), occupying the eastern half of Timor island north of Australia.","Первое новое суверенное государство XXI века (2002), занимающее восточную половину острова Тимор."],"223":["9.52M","French","West African CFA franc (XOF)","Mount Agou (986 m)","Slender West African strip (~56 km wide at its coast) wedged vertically between Ghana and Benin on the Gulf of Guinea.","Узкая вертикальная полоса в Западной Африке (всего ~56 км побережья), зажатая между Ганой и Бенином."],"225":["104K","Tongan, English","Paʻanga (TOP)","Kao Island (1,033 m)","Polynesian \"Friendly Islands\" — the ONLY Pacific island nation never formally colonized and the region's sole surviving monarchy.","«Острова Дружбы» в Полинезии — единственная монархия Океании, никогда не терявшая формального суверенитета."],"226":["1.51M","English","Trinidad & Tobago dollar (TTD)","El Cerro del Aripo (940 m)","Twin-island nation just 11 km off Venezuela — birthplace of the steelpan drum, calypso, and Pitch Lake (largest natural asphalt lake).","Два острова всего в 11 км от Венесуэлы — родина калипсо, стального барабана и крупнейшего в мире асфальтового озера."],"227":["12.3M","Arabic","Tunisian dinar (TND)","Jebel ech Chambi (1,544 m)","Northernmost country in Africa (Cape Angela) — home to ancient Carthage, Roman El Jem amphitheatre, and Star Wars Tatooine sets.","Самая северная страна Африки — родина древнего Карфагена, амфитеатра Эль-Джем и декораций «Звёздных войн»."],"228":["87.5M","Turkish","Turkish lira (TRY)","Mount Ararat (5,137 m)","Transcontinental bridge between Europe and Asia across the Bosphorus — Istanbul is the world's only major city on two continents.","Мост между Европой и Азией через Босфор — Стамбул является единственным мегаполисом на двух континентах."],"229":["7.49M","Turkmen","Manat (TMT)","Aýrybaba (3,139 m)","Caspian–Central Asian nation ~80% covered by the Karakum Desert — famed for white-marble Ashgabat and the Darvaza Gas Crater.","Страна на Каспии, на 80% занятая пустыней Каракумы — известна беломраморным Ашхабадом и кратером Дарваза."],"231":["10K","Tuvaluan, English","Australian dollar (AUD)","Niulakita (4.6 m)","Fourth-smallest country on Earth (26 km²) across 9 low Polynesian atolls — earns major revenue licensing its \".tv\" internet domain!","Четвёртая самая маленькая страна Земли (26 км²) на 9 атоллах — получает весомую часть бюджета от домена «.tv»."],"232":["50.0M","English, Swahili","Ugandan shilling (UGX)","Mount Stanley (5,109 m)","\"Pearl of Africa\" straddling the Equator on Lake Victoria — where the White Nile begins its 6,650 km journey north.","«Жемчужина Африки» на экваторе и озере Виктория — именно отсюда берёт начало Белый Нил."],"233":["37.9M","Ukrainian","Hryvnia (UAH)","Hoverla (2,061 m)","Largest country wholly inside Europe — \"Breadbasket of Europe\" crossed by the Dnieper River from the Carpathians to the Black Sea.","Крупнейшая страна, целиком лежащая в Европе — «житница Европы» вдоль Днепра от Карпат до Чёрного моря."],"234":["11.0M","Arabic","UAE dirham (AED)","Jebel Jais (1,934 m)","Federation of 7 emirates on the Persian Gulf — home to Abu Dhabi and Dubai's Burj Khalifa (828 m, world's tallest building).","Федерация 7 эмиратов на Персидском заливе — дом Абу-Даби и Бурдж-Халифы (828 м, высочайшего здания мира)."],"235":["69.1M","English","Pound sterling (GBP)","Ben Nevis (1,345 m)","Island union of England, Scotland, Wales, and Northern Ireland — Greenwich defines the Prime Meridian (0° longitude).","Островной союз Англии, Шотландии, Уэльса и Северной Ирландии — через Гринвич проходит нулевой меридиан (0°)."],"237":["345.4M","English","US dollar (USD)","Denali (6,190 m)","50-state federation spanning 6 time zones from Atlantic to Pacific plus Alaska & Hawaii — home to Grand Canyon and Yellowstone.","Федерация 50 штатов от Атлантики до Тихого океана плюс Аляска и Гавайи — дом Гранд-Каньона и Йеллоустона."],"238":["3.39M","Spanish","Uruguayan peso (UYU)","Cerro Catedral (514 m)","Second-smallest South American country tucked between Brazil and Argentina — hosted and won the very first FIFA World Cup (1930).","Вторая самая маленькая страна Южной Америки между Бразилией и Аргентиной — хозяин и первый чемпион мира по футболу (1930)."],"239":["36.4M","Uzbek","Uzbekistani som (UZS)","Khazret Sultan (4,643 m)","Silk Road jewel (Samarkand, Bukhara, Khiva) — alongside Liechtenstein, one of ONLY two doubly landlocked countries on Earth!","Жемчужина Шёлкового пути (Самарканд, Бухара, Хива) — вместе с Лихтенштейном единственные дважды замкнутые страны мира."],"240":["328K","Bislama, English, French","Vatu (VUV)","Mount Tabwemasana (1,879 m)","Y-shaped Melanesian archipelago of 83 volcanic islands — birthplace of bungee jumping (land diving) and underwater post offices.","Меланезийский архипелаг из 83 вулканических островов — родина банджи-джампинга и подводной почты."],"241":["28.4M","Spanish","Bolívar (VES)","Pico Bolívar (4,978 m)","Caribbean–Andean nation home to Angel Falls (979 m, world's tallest waterfall) and the world's largest proven oil reserves.","Страна на севере Южной Америки — здесь падает высочайший водопад мира Анхель (979 м) и лежат крупнейшие запасы нефти."],"242":["101.0M","Vietnamese","Đồng (VND)","Fansipan (3,143 m)","S-shaped Southeast Asian coast famed for Hạ Long Bay's karst towers, Sơn Đoòng (world's largest cave), and the Mekong Delta.","S-образное побережье Юго-Восточной Азии, знаменитое бухтой Халонг, крупнейшей пещерой Шондонг и дельтой Меконга."],"246":["40.6M","Arabic","Yemeni rial (YER)","Jabal an-Nabi Shu'ayb (3,666 m)","Southern Arabian crossroads guarding Bab-el-Mandeb — home to alien dragon-blood trees of Socotra Island and mud skyscrapers of Shibam.","Юг Аравийского полуострова у Баб-эль-Мандеба — родина острова Сокотра с драконовыми деревьями и глиняных небоскрёбов Шибама."],"247":["21.3M","English","Zambian kwacha (ZMW)","Mafinga Central (2,339 m)","Landlocked Southern African copper-belt nation sharing mighty Victoria Falls (\"Mosi-oa-Tunya\") on the Zambezi River with Zimbabwe.","Страна в Южной Африке, делящая с Зимбабве грандиозный водопад Виктория на реке Замбези."],"248":["16.6M","Shona, Ndebele, English (+13)","Zimbabwe Gold (ZiG)","Mount Nyangani (2,592 m)","Named after medieval stone ruins of Great Zimbabwe — shares Victoria Falls and holds 16 official languages (world record!).","Названа в честь древних каменных руин Большого Зимбабве; делит водопад Виктория и имеет 16 официальных языков (рекорд)."],"002":["30.6K","Swedish","Euro (EUR)","Orrdalsklint (129 m)","Demilitarized, Swedish-speaking autonomous archipelago of 6,700+ islands belonging to Finland in the Baltic Sea.","Демилитаризованный шведоязычный автономный архипелаг Финляндии из 6 700+ островов в Балтийском море."],"005":["47.5K","Samoan, English","US dollar (USD)","Lata Mountain (966 m)","Only inhabited US territory in the Southern Hemisphere — famous for producing an extraordinary number of NFL players.","Единственная населённая территория США в Южном полушарии — мировой рекордсмен по числу игроков НФЛ на душу населения."],"008":["15.9K","English","East Caribbean dollar (XCD)","Crocus Hill (73 m)","Flat coral-limestone British Caribbean island ringed by 33 powdery white-sand beaches — its name means 'eel' in Spanish.","Плоский коралловый британский остров на Карибах с 33 белоснежными пляжами; название переводится с испанского как «угорь»."],"012":["108K","Dutch, Papiamento","Aruban florin (AWG)","Mount Jamanota (188 m)","Westernmost of the Dutch 'ABC' Caribbean islands, sitting just outside the hurricane belt with trade-wind-bent divi-divi trees.","Самый западный из голландских островов «ABC» у берегов Венесуэлы — лежит вне пояса ураганов и славится наклонёнными ветром деревьями диви-диви."],"024":["64.6K","English","Bermudian dollar (BMD)","Town Hill (79 m)","Subtropical North Atlantic British archipelago famous for pink-sand beaches, white limestone roofs, and the Bermuda Triangle.","Субтропический британский архипелаг в Атлантике — родина пляжей с розовым песком, белых ступенчатых крыш и легенды о Бермудском треугольнике."],"027":["30.4K","Dutch, Papiamento, English","US dollar (USD)","Mount Scenery (887 m)","Three special municipalities of the Netherlands — Bonaire, Sint Eustatius, and Saba, home to the Dutch kingdom's highest volcano.","Три особые общины Нидерландов на Карибах — Бонайре, Синт-Эстатиус и Саба, где возвышается высочайшая точка королевства (887 м)."],"030":["0 (Uninhabited)","Norwegian (admin.)","Norwegian krone (NOK)","Olavtoppen (780 m)","The most remote uninhabited volcanic island on Earth — 93% glacier-covered Norwegian dependency in the South Atlantic.","Самый удалённый необитаемый остров на Земле — норвежский вулканический остров в Южной Атлантике, на 93% покрытый ледником."],"032":["~3K (Military)","English","USD / GBP","Diego Garcia (15 m)","Chagos Archipelago atolls in the Indian Ocean hosting the strategic Diego Garcia base; subject of a UK–Mauritius sovereignty treaty.","Архипелаг Чагос в Индийском океане с военной базой на атолле Диего-Гарсия — предмет соглашения о передаче суверенитета Маврикию."],"041":["84.7K","English","Cayman Islands dollar (KYD)","The Bluff (43 m)","Three flat Caribbean islands famed as a major offshore financial hub and for Stingray City's crystal-clear sandbars.","Три плоских карибских острова — мировой офшорный центр и родина знаменитой отмели Stingray City с ручными скатами."],"046":["1.7K","English, Chinese, Malay","Australian dollar (AUD)","Murray Hill (361 m)","Australian Indian Ocean island closer to Java than Perth — famous for the annual migration of 50+ million red crabs.","Австралийский остров ближе к Яве, чем к Австралии — знаменит ежегодной миграцией свыше 50 миллионов красных крабов."],"047":["590","Malay, English","Australian dollar (AUD)","South Island (5 m)","Pair of low-lying Australian coral atolls in the Indian Ocean populated mostly by Cocos Malays across 27 tiny islands.","Два низменных австралийских коралловых атолла в Индийском океане, населённых преимущественно кокосовыми малайцами."],"057":["155K","Dutch, Papiamento, English","Caribbean guilder (XCG)","Christoffelberg (372 m)","Largest of the Dutch 'ABC' islands — famous for Willemstad's pastel colonial harborfront and bright blue curaçao liqueur.","Крупнейший из голландских островов «ABC» — знаменит разноцветной набережной Виллемстада (ЮНЕСКО) и синим ликёром кюрасао."],"072":["3.7K","English","Falkland Islands pound (FKP)","Mount Usborne (705 m)","Wind-swept South Atlantic archipelago off Patagonia where sheep and five penguin species vastly outnumber human residents.","Суровый архипелаг в Южной Атлантике у берегов Патагонии, где овец и пяти видов пингвинов в сотни раз больше, чем людей."],"073":["54.8K","Faroese, Danish","Faroese króna (DKK)","Slættaratindur (880 m)","18 volcanic North Atlantic islands between Iceland and Norway linked by undersea tunnels — including the world's first subsea roundabout.","18 вулканических островов между Исландией и Норвегией, соединённых подводными тоннелями — включая первую в мире подводную кольцевую развязку."],"077":["308K","French","Euro (EUR)","Bellevue de l'Inini (851 m)","Overseas French region in South America covered 95% by Amazon rainforest and home to Europe's Kourou Spaceport.","Заморский регион Франции в Южной Америке: на 95% покрыт амазонской сельвой и вмещает европейский космодром Куру."],"078":["281K","French, Tahitian","CFP franc (XPF)","Mont Orohena (2,241 m)","118 South Pacific islands — including Tahiti and Bora Bora — scattered across an ocean area as wide as Western Europe.","118 островов в Тихом океане, включая Таити и Бора-Бора, раскинувшихся на акватории размером с Западную Европу."],"079":["~200 (Rotating)","French","Euro (EUR)","Mont Ross (1,850 m)","French sub-Antarctic and Indian Ocean islands (Kerguelen, Crozet, Amsterdam) with no permanent population — only scientists and king penguins.","Французские субантарктические острова (Кергелен, Крозе и др.) без постоянного населения — только полярники и королевские пингвины."],"085":["34K","English, Llanito","Gibraltar pound (GIP)","Rock of Gibraltar (426 m)","Tiny British peninsula guarding the 14 km strait between Europe and Africa — home to Europe's only wild Barbary macaques.","Крошечный британский полуостров у 14-километрового пролива между Европой и Африкой — единственное место в Европе с дикими макаками."],"087":["56.8K","Greenlandic, Danish","Danish krone (DKK)","Gunnbjørn Fjeld (3,694 m)","World's largest island (an autonomous Danish territory) — 80% buried under an ice sheet up to 3 km thick.","Крупнейший остров планеты (автономия Дании) — на 80% скрыт под ледниковым щитом толщиной до 3 км."],"089":["378K","French, Antillean Creole","Euro (EUR)","La Grande Soufrière (1,467 m)","Butterfly-shaped French Caribbean archipelago split into mountainous volcanic Basse-Terre and flat limestone Grande-Terre.","Французский архипелаг на Карибах в форме бабочки: гористая вулканическая Бас-Тер и плоская известняковая Гранд-Тер."],"090":["168K","English, Chamorro","US dollar (USD)","Mount Lamlam (406 m)","Westernmost US territory in Micronesia ('Where America's Day Begins'), rising right beside the 11 km deep Mariana Trench.","Самая западная территория США в Микронезии («Где начинается день Америки»), возвышающаяся прямо у Марианской впадины."],"092":["64.5K","English, Guernésiais","Guernsey pound (GGP)","Le Moulin, Sark (114 m)","British Crown Dependency off Normandy where Victor Hugo wrote Les Misérables; includes car-free Sark and Alderney.","Коронное владение Британии у берегов Нормандии, где Виктор Гюго написал «Отверженных»; включает безавтомобильный остров Сарк."],"097":["0 (Uninhabited)","English (admin.)","Australian dollar (AUD)","Mawson Peak (2,745 m)","Glaciated sub-Antarctic Australian volcanic islands — Mawson Peak on Heard Island is Australia's highest active volcano.","Покрытые ледниками субантарктические острова Австралии — пик Моусона (2 745 м) является высшей точкой всех территорий Австралии."],"100":["7.53M","Cantonese, English, Mandarin","Hong Kong dollar (HKD)","Tai Mo Shan (957 m)","Special Administrative Region of China with the world's densest skyline of skyscrapers framing Victoria Harbour.","Особый административный район Китая с самым плотным в мире лесом небоскрёбов вокруг бухты Виктория."],"108":["84.5K","English, Manx","Manx pound (IMP)","Snaefell (621 m)","Self-governing Irish Sea island famed for its three-legged triskelion flag, the 1,000-year-old Tynwald parliament, and Isle of Man TT races.","Самоуправляемый остров в Ирландском море с флагом-трискелионом, тысячелетним парламентом Тинвальд и легендарными мотогонками TT."],"113":["103K","English, French","Jersey pound (JEP)","Les Platons (136 m)","Largest Channel Island just 22 km off France — namesake of New Jersey, jersey knit fabric, and famous dairy cattle.","Крупнейший из Нормандских островов в 22 км от Франции — дал имя штату Нью-Джерси, ткани джерси и породе коров."],"118":["1.59M","Albanian, Serbian","Euro (EUR)","Velika Rudoka (2,658 m)","Landlocked Balkan republic that declared independence in 2008; uses the euro unilaterally and displays its own golden map on its flag.","Балканская республика без выхода к морю, провозгласившая независимость в 2008 году; использует евро и изображает свой контур на флаге."],"130":["687K","Cantonese, Portuguese, Mandarin","Macanese pataca (MOP)","Alto de Coloane (172 m)","World's most densely populated territory — former Portuguese enclave in China blending pastel Iberian plazas with mega-casinos.","Самая густонаселённая территория планеты — бывший португальский анклав в Китае, где колониальные площади соседствуют с мегаказино."],"138":["355K","French, Martinican Creole","Euro (EUR)","Mount Pelée (1,397 m)","Volcanic French Caribbean 'Island of Flowers', shadowed by Mount Pelée whose 1902 eruption famously destroyed Saint-Pierre.","Вулканический французский «Остров цветов» на Карибах у подножия горы Монтань-Пеле, разрушившей Сен-Пьер в 1902 году."],"141":["321K","French, Shimaore","Euro (EUR)","Mont Bénara (660 m)","French overseas department in the Comoros Archipelago surrounded by one of the world's largest double-barrier coral lagoons.","Заморский департамент Франции в Коморском архипелаге, окружённый одной из крупнейших двойных коралловых лагун мира."],"148":["4.4K","English","East Caribbean dollar (XCD)","Chances Peak (915 m)","Caribbean 'Emerald Isle' whose former capital Plymouth was buried by the Soufrière Hills volcano in 1995–1997 — a modern Pompeii.","«Изумрудный остров» Кариб, чья столица Плимут была погребена под пеплом вулкана Суфриер-Хилс в 1995–1997 годах."],"156":["268K","French","CFP franc (XPF)","Mont Panié (1,628 m)","French Melanesian archipelago holding ~25% of the world's nickel reserves and the planet's largest enclosed coral lagoon.","Французский архипелаг в Меланезии — около четверти мировых запасов никеля и крупнейшая закрытая коралловая лагуна на Земле."],"161":["1.7K","Niuean, English","New Zealand dollar (NZD)","Mutalau (68 m)","Self-governing Pacific raised coral atoll ('The Rock of Polynesia') in free association with New Zealand — the first Dark Sky Nation.","Самоуправляемый поднятый коралловый атолл в свободной ассоциации с Новой Зеландией — первая в мире «страна тёмного неба»."],"162":["2.2K","English, Norfuk","Australian dollar (AUD)","Mount Bates (319 m)","Lush South Pacific Australian island crowned with towering Norfolk Island pines and settled by descendants of HMS Bounty mutineers.","Зелёный австралийский остров в Тихом океане, символ которого — норфолкская сосна на флаге, а жители — потомки мятежников с «Баунти»."],"165":["47.3K","English, Chamorro, Carolinian","US dollar (USD)","Agrihan (965 m)","14 volcanic US islands in Micronesia stretching north of Guam, including Saipan and Tinian — site of pivotal WWII Pacific battles.","Цепь из 14 вулканических островов США к северу от Гуама (Сайпан, Тиниан), ставших ареной ключевых сражений Второй мировой."],"170":["5.48M","Arabic","ILS / JOD / EGP","Mount Nabi Yunis (1,030 m)","Partially recognized UN observer state encompassing the West Bank and Gaza Strip, home to historic sites in Jerusalem, Bethlehem, and Jericho.","Частично признанное государство-наблюдатель ООН (Западный берег и сектор Газа) с древними городами Иерусалимом, Вифлеемом и Иерихоном."],"176":["~35","English, Pitkern","New Zealand dollar (NZD)","Pawala Valley Ridge (347 m)","Least populous national jurisdiction on Earth — four remote South Pacific volcanic islands settled by HMS Bounty mutineers in 1790.","Самая малонаселённая юрисдикция на Земле (~35 жителей) — затерянный в Тихом океане архипелаг потомков мятежников с «Баунти»."],"179":["3.20M","Spanish, English","US dollar (USD)","Cerro de Punta (1,338 m)","Caribbean US commonwealth famed for Old San Juan's colorful fortresses, El Yunque rainforest, and bioluminescent bays.","Свободно ассоциированная с США территория на Карибах: крепости Старого Сан-Хуана, тропический лес Эль-Юнке и светящиеся бухты."],"181":["23.4M","Mandarin","New Taiwan dollar (TWD)","Yu Shan (3,952 m)","Mountainous East Asian democracy producing over 60% of the world's semiconductors (and >90% of the most advanced chips).","Гористый остров в Восточной Азии, выпускающий свыше 60% мировых полупроводников и более 90% самых передовых чипов."],"182":["885K","French, Réunion Creole","Euro (EUR)","Piton des Neiges (3,070 m)","Dramatic French volcanic island east of Madagascar featuring Piton de la Fournaise — one of Earth's most active volcanoes.","Вулканический французский остров к востоку от Мадагаскара с Питон-де-ла-Фурнез — одним из самых активных вулканов планеты."],"186":["10.6K","French","Euro (EUR)","Morne du Vitet (286 m)","Tiny upscale French Caribbean island once ruled by Sweden for nearly a century — reflected in its capital Gustavia.","Крошечный французский остров на Карибах, почти век принадлежавший Швеции — отсюда название столицы Густавия."],"187":["5.6K","English","Saint Helena pound (SHP)","Queen Mary's Peak (2,062 m)","Three remote South Atlantic British islands: Napoleon's exile on St. Helena, Ascension, and Tristan da Cunha — Earth's most remote inhabited island.","Три затерянных британских острова в Атлантике: место ссылки Наполеона (Св. Елена), Вознесения и Тристан-да-Кунья — самый удалённый обитаемый остров."],"190":["5.8K","French","Euro (EUR)","Morne de la Grande Montagne (240 m)","Last remaining piece of New France in North America — a small French archipelago sitting just 25 km off Newfoundland, Canada.","Последний осколок Новой Франции в Северной Америке — крошечный французский архипелаг всего в 25 км от канадского Ньюфаундленда."],"192":["31.5K","French","Euro (EUR)","Pic Paradis (424 m)","Northern French half of the smallest sea island in the world divided between two European nations (France and the Netherlands).","Северная французская часть самого маленького в мире морского острова, разделённого между двумя государствами (Францией и Нидерландами)."],"202":["43.3K","Dutch, English","Caribbean guilder (XCG)","Sentry Hill (341 m)","Southern Dutch half of St. Martin island — world-famous for Maho Beach where jumbo jets skim just meters above sunbathers.","Южная нидерландская часть острова Сен-Мартен — знаменита пляжем Махо, где лайнеры заходят на посадку в считанных метрах над головами."],"208":["~30 (Seasonal)","English","Falkland Islands pound (FKP)","Mount Paget (2,934 m)","Glaciated sub-Antarctic British archipelago — Ernest Shackleton's final resting place and home to millions of king penguins.","Субантарктический британский архипелаг ледников, место упокоения Эрнеста Шеклтона и дом для миллионов королевских пингвинов."],"215":["2.6K","Norwegian","Norwegian krone (NOK)","Newtontoppen (1,713 m)","High-Arctic Norwegian archipelago where polar bears outnumber people — hosts the Global Seed Vault carved inside permafrost.","Арктический архипелаг Норвегии, где белых медведей больше, чем жителей; здесь в вечной мерзлоте скрыто Всемирное семенохранилище."],"224":["1.9K","Tokelauan, English","New Zealand dollar (NZD)","Atoll rim (5 m)","Three remote New Zealand coral atolls with no airport or harbor — famous for running on solar power and the .tk domain.","Три коралловых атолла Новой Зеландии без аэропорта и гавани — знамениты переходом на солнечную энергию и доменом .tk."],"230":["46.5K","English","US dollar (USD)","Blue Hills (49 m)","40 low-lying coral islands southeast of the Bahamas prized for Grace Bay's turquoise reefs and Providenciales resorts.","40 плоских коралловых островов к юго-востоку от Багам, знаменитых бирюзовыми рифами бухты Грейс-Бей."],"236":["87.1K","English","US dollar (USD)","Crown Mountain (474 m)","Three main Caribbean islands (St. Thomas, St. John, St. Croix) bought by the US from Denmark in 1917 — the only US territory driving on the left.","Острова Сент-Томас, Сент-Джон и Санта-Крус, купленные США у Дании в 1917 году — единственная территория США с левосторонним движением."],"243":["31.5K","English","US dollar (USD)","Mount Sage (521 m)","60+ British Caribbean islands around Tortola and Virgin Gorda — world yachting capital famed for the giant granite boulders of The Baths.","Более 60 британских островов на Карибах — мировая столица яхтинга, знаменитая гигантскими гранитными гротами The Baths."],"244":["11.2K","French, Wallisian, Futunan","CFP franc (XPF)","Mont Puke (524 m)","Remote French Polynesian territory of three traditional kingdoms sitting between Fiji and Samoa.","Удалённая заморская община Франции в Полинезии между Фиджи и Самоа, объединяющая три традиционных королевства."],"245":["590K","Arabic, Spanish","Moroccan dirham (MAD)","Unnamed peak (805 m)","Sparsely populated Atlantic Sahara territory disputed between Morocco and the Sahrawi Republic, rich in phosphates and desert dunes.","Малонаселённая пустынная территория на атлантическом побережье Сахары — спорная между Марокко и САДР, богатая фосфатами."]};

  function initCountryDossier(root) {
    if (!root) return;
    // Detect country 3-digit Locator ID on card back (works on Map, Flag, Capital, Quiz, Pinpoint & Neighbors backs!)
    var fullInfo = root.querySelector('.wg-full-info');
    if (!fullInfo) return;
    var gEl = root.querySelector('.cotw-globe[data-id]') ||
              root.querySelector('#wg-quiz-back-anchor[data-id]') ||
              root.querySelector('#wg-pp-back-anchor[data-id]') ||
              root.querySelector('#wg-nb-back-anchor[data-id]');
    var cid = gEl ? (gEl.getAttribute('data-id') || '').trim() : '';
    var info = cid && ORBIS_COUNTRIES[cid];
    if (!info) return;

    // 1. Inject rich 4-stat Country Dossier card at the top of Passport & Info (.wg-full-info)
    if (!fullInfo.querySelector('.orb-country-dossier')) {
      var dos = document.createElement('div');
      dos.className = 'orb-country-dossier';
      dos.innerHTML =
        '<div class="orb-cd-grid">' +
          '<div class="orb-cd-stat"><span class="orb-cd-k">' + esc(T('lbl_pop','Population')) + '</span><span class="orb-cd-v">' + esc(info[0]) + '</span></div>' +
          '<div class="orb-cd-stat"><span class="orb-cd-k">' + esc(T('lbl_cur','Currency')) + '</span><span class="orb-cd-v">' + esc(info[2]) + '</span></div>' +
          '<div class="orb-cd-stat"><span class="orb-cd-k">' + esc(T('lbl_lang','Language')) + '</span><span class="orb-cd-v">' + esc(info[1]) + '</span></div>' +
          '<div class="orb-cd-stat"><span class="orb-cd-k">' + esc(T('lbl_peak','Highest Point')) + '</span><span class="orb-cd-v">' + esc(info[3]) + '</span></div>' +
        '</div>' +
        '<div class="orb-cd-fact">' +
          '<div>' + esc(info[4]) + '</div>' +
          (ORB_LOC === 'en-ru' ? '<div class="orb-cd-fact-ru orb-ru-inline">' + esc(info[5]) + '</div>' : '') +
        '</div>';
      fullInfo.insertBefore(dos, fullInfo.firstChild);
    }

    // 2. Subtle compact Memory Anchor right below the card's map/globe section for effortless passive retention
    var cardEl = root.querySelector('.wg-card');
    if (cardEl && !cardEl.querySelector('.orb-country-anchor')) {
      var anc = document.createElement('div');
      anc.className = 'orb-country-anchor';
      anc.innerHTML =
        '<div class="orb-ca-pills">' +
          '<span>' + esc(info[0]) + '</span>' +
          '<span>' + esc(info[2]) + '</span>' +
          '<span>' + esc(info[3]) + '</span>' +
        '</div>' +
        '<div class="orb-ca-txt">' + esc(info[4]) + '</div>' +
        (ORB_LOC === 'en-ru' ? '<div class="orb-ca-ru orb-ru-inline">' + esc(info[5]) + '</div>' : '');
      cardEl.appendChild(anc);
    }
  }

  function initPassport(root) {
    if (!root) return;

    // 1. Subtle Flag Watermark behind back .wg-answer block
    var ans = root.querySelector('.wg-answer');
    if (ans && !ans.querySelector('.orb-flag-wm')) {
      var flagImg = root.querySelector('.wg-mini-flag img') || root.querySelector('.wg-flag-wrap img');
      if (flagImg && flagImg.getAttribute('src')) {
        var wm = document.createElement('img');
        wm.className = 'orb-flag-wm';
        wm.src = flagImg.getAttribute('src');
        wm.alt = '';
        wm.setAttribute('aria-hidden', 'true');
        ans.insertBefore(wm, ans.firstChild);
      }
    }

    // 2. Clickable neighbor chips -> fly to neighbor on 3D Globe!
    var hasGlobe = !!root.querySelector('.cotw-globe');
    if (hasGlobe) {
      var nbrs = root.querySelectorAll('.cotw-neighbor');
      for (var i = 0; i < nbrs.length; i++) {
        (function (el) {
          if (el.getAttribute('data-orb-nbr')) return;
          var img = el.querySelector('img');
          var src = img ? (img.getAttribute('src') || '') : '';
          var m = /cotw-(\d{3})-flag/.exec(src);
          if (!m) return;
          el.setAttribute('data-orb-nbr', m[1]);
          el.classList.add('orb-clickable-nbr');
          el.title = T('lbl_locate_globe','Locate on 3D Globe');
          el.addEventListener('click', function (e) {
            e.preventDefault();
            var gEl = switchToGlobeTab(root);
            playSfx('tap'); vibe('tap');
            setTimeout(function () {
              if (gEl && gEl.__cotwGlobe && gEl.__cotwGlobe.focusCountry) {
                gEl.__cotwGlobe.focusCountry(m[1]);
              }
            }, 60);
          });
        })(nbrs[i]);
      }

      // 3. Auto-inject clickable Notable Landmarks row in Country Full Info
      var fullInfo = root.querySelector('.wg-full-info');
      var backGlobe = root.querySelector('.cotw-globe[data-show-landmarks]');
      if (fullInfo && backGlobe && !fullInfo.querySelector('.orb-lm-passport-row')) {
        var cid = (backGlobe.getAttribute('data-id') || '').trim();
        var lms = (window.COTWGlobe && window.COTWGlobe.getLandmarksFor) ? window.COTWGlobe.getLandmarksFor(cid) : [];
        if (lms && lms.length) {
          var row = document.createElement('div');
          row.className = 'wg-info-row orb-lm-passport-row';
          var chips = '', pinIdx = 0;
          for (var j = 0; j < lms.length; j++) {
            var lm = lms[j];
            var idxForLm = pinIdx;
            pinIdx += (lm.pts && lm.pts.length) ? lm.pts.length : 1;
            chips += '<button type="button" class="orb-lm-chip" data-pin-idx="' + idxForLm + '">' +
              '<canvas class="orb-pin-badge" data-pin-icon="' + esc(lm.icon || '') + '" data-size="20"></canvas>' +
              '<span>' + esc(lm.n) + '</span></button>';
          }
          row.innerHTML = '<div class="wg-info-k">' + esc(T('lbl_landmarks','Landmarks')) + '</div><div class="wg-info-v"><div class="orb-lm-chip-list">' + chips + '</div></div>';
          fullInfo.appendChild(row);
          var lmBtns = row.querySelectorAll('.orb-lm-chip');
          for (var k = 0; k < lmBtns.length; k++) {
            (function (btn) {
              btn.addEventListener('click', function (e) {
                e.preventDefault();
                var idx = parseInt(btn.getAttribute('data-pin-idx') || '0', 10);
                var gEl = switchToGlobeTab(root);
                playSfx('tap'); vibe('tap');
                setTimeout(function () {
                  if (gEl && gEl.__cotwGlobe && gEl.__cotwGlobe.focusLandmark) {
                    gEl.__cotwGlobe.focusLandmark(idx);
                  }
                }, 60);
              });
            })(lmBtns[k]);
          }
        }
      }
    }

    // 4. Render all unique landmark vector medallion badges (Passport chips + Landmark card backs)
    function paintBadges() {
      if (!window.COTWGlobe || !window.COTWGlobe.renderPinBadge) return;
      var badges = root.querySelectorAll('canvas.orb-pin-badge[data-pin-icon]');
      for (var bi = 0; bi < badges.length; bi++) {
        var ik = badges[bi].getAttribute('data-pin-icon');
        if (ik) window.COTWGlobe.renderPinBadge(badges[bi], ik);
      }
      // Auto-unlock landmark pin into Collection when viewing a Landmark card back
      var lmGlobe = root.querySelector('.cotw-globe[data-pin-icon][data-tooltip]');
      if (lmGlobe) {
        unlockLandmarkPin(
          lmGlobe.getAttribute('data-pin-icon') || '',
          lmGlobe.getAttribute('data-pin-name') || root.getAttribute('data-item-label') || '',
          lmGlobe.getAttribute('data-pin-ru') || ''
        );
      }
    }
    paintBadges();
    setTimeout(paintBadges, 80);
  }

  // --- Orbis Studio Pronunciation Engine v2 (HD Neural Audio + Smart Language-Locked Offline Fallback) ---
  var activeTtsAudio = null;
  var activeTtsBtn = null;
  var activeTtsTimer = 0;
  var cachedVoices = [];

  function ensureNoReferrerMeta() {
    if (document.querySelector('meta[name="referrer"]')) return;
    try {
      var m = document.createElement('meta');
      m.name = 'referrer';
      m.content = 'no-referrer';
      (document.head || document.documentElement).appendChild(m);
    } catch (e) {}
  }

  function refreshVoices() {
    try {
      if (window.speechSynthesis && typeof window.speechSynthesis.getVoices === 'function') {
        var v = window.speechSynthesis.getVoices();
        if (v && v.length) cachedVoices = v;
      }
    } catch (e) {}
    return cachedVoices;
  }

  function cleanTtsText(raw, isRu) {
    var s = String(raw || '').trim();
    if (!s) return '';
    // Keep only primary name before slash alternatives (e.g. "Ouagadougou / Wagadugu")
    if (s.indexOf('/') >= 0) s = s.split('/')[0].trim();
    // Strip explanatory parentheticals like "(Ivory Coast)", "(КНДР)", "(Munich)"
    var stripped = s.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
    if (stripped.length >= 2) s = stripped;
    // Pause cleanly between multiple capitals separated by middle dot
    s = s.replace(/\s*·\s*/g, ', ');
    if (!isRu) {
      s = s.replace(/\bSt\.\s+/g, 'Saint ');
      s = s.replace(/\u2019/g, "'");
    }
    return s.trim();
  }

  function pickBestOfflineVoice(isRu) {
    var voices = refreshVoices();
    if (!voices || !voices.length) return null;
    var wantPrefix = isRu ? 'ru' : 'en';
    var best = null, bestScore = -9999;

    for (var i = 0; i < voices.length; i++) {
      var v = voices[i];
      var vl = String(v.lang || '').toLowerCase().replace('_', '-');
      // STRICT language gate: never let a Russian voice read English or vice versa!
      if (vl.indexOf(wantPrefix) !== 0) continue;

      var nm = String(v.name || '').toLowerCase();
      var sc = 0;
      if (isRu) {
        if (vl === 'ru-ru') sc += 25;
        if (/natural|neural|online|wavenet|google|premium|enhanced|siri/.test(nm)) sc += 120;
        if (/svetlana|dmitry|milena|katya|yuri|dariya/.test(nm)) sc += 55;
        if (/irina|pavel/.test(nm)) sc -= 25; // legacy robotic Windows SAPI5
      } else {
        if (vl === 'en-us') sc += 28;
        else if (vl === 'en-gb') sc += 22;
        if (/natural|neural|online|wavenet|google|premium|enhanced|siri/.test(nm)) sc += 120;
        if (/aria|jenny|guy|ana|andrew|emma|brian|samantha|ava|allison|daniel|karen|serena|alex/.test(nm)) sc += 55;
        if (/david|zira|mark|hazel|george|susan/.test(nm)) sc -= 25; // legacy robotic Windows SAPI5
      }
      if (v.localService) sc += 5;
      if (sc > bestScore) { bestScore = sc; best = v; }
    }
    return best;
  }

  function stopAllTTS() {
    if (activeTtsTimer) { clearTimeout(activeTtsTimer); activeTtsTimer = 0; }
    if (activeTtsAudio) {
      try { activeTtsAudio.onended = activeTtsAudio.onerror = activeTtsAudio.oncanplaythrough = null; activeTtsAudio.pause(); activeTtsAudio.src = ''; } catch (e) {}
      activeTtsAudio = null;
    }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    if (activeTtsBtn) {
      activeTtsBtn.classList.remove('is-speaking', 'is-loading', 'is-err');
      activeTtsBtn = null;
    }
  }

  function speakOffline(text, isRu, btn) {
    var synth = window.speechSynthesis;
    if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
      btn.classList.remove('is-loading', 'is-speaking');
      btn.classList.add('is-err');
      setTimeout(function () { btn.classList.remove('is-err'); }, 700);
      return;
    }
    var voice = pickBestOfflineVoice(isRu);
    if (!voice) {
      // No voice for this language installed on device: avoid mangling in wrong accent!
      btn.classList.remove('is-loading', 'is-speaking');
      btn.classList.add('is-err');
      btn.title = isRu ? T('tts_no_ru','Offline: no Russian voice installed') : T('tts_no_en','Offline: no English voice installed');
      setTimeout(function () { btn.classList.remove('is-err'); }, 800);
      return;
    }
    try {
      synth.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang || (isRu ? 'ru-RU' : 'en-US');
      u.rate = isRu ? 0.98 : 0.94;
      u.pitch = 1.0;
      btn.classList.remove('is-loading');
      btn.classList.add('is-speaking');
      u.onend = u.onerror = function () {
        btn.classList.remove('is-speaking', 'is-loading');
        if (activeTtsBtn === btn) activeTtsBtn = null;
      };
      synth.speak(u);
    } catch (err) {
      btn.classList.remove('is-speaking', 'is-loading');
    }
  }

  function buildOnlineTtsUrls(text, isRu) {
    var q = encodeURIComponent(text);
    if (isRu) {
      return [
        'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ru&q=' + q,
        'https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=ru&q=' + q
      ];
    }
    return [
      'https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=' + q,
      'https://dict.youdao.com/dictvoice?type=2&audio=' + q,
      'https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=en&q=' + q
    ];
  }

  function speakHD(text, isRu, btn) {
    var cache = window.__orbTtsOkUrl = window.__orbTtsOkUrl || {};
    var cacheKey = (isRu ? 'ru:' : 'en:') + text;
    var urls = buildOnlineTtsUrls(text, isRu);
    if (cache[cacheKey]) {
      urls = [cache[cacheKey]].concat(urls.filter(function (u) { return u !== cache[cacheKey]; }));
    }

    var idx = 0;
    function tryNext() {
      if (activeTtsBtn !== btn) return;
      if (idx >= urls.length) {
        speakOffline(text, isRu, btn);
        return;
      }
      var url = urls[idx++];
      var settled = false;
      var audio = new Audio();
      audio.preload = 'auto';
      activeTtsAudio = audio;

      function fail() {
        if (settled || activeTtsBtn !== btn) return;
        settled = true;
        if (activeTtsTimer) { clearTimeout(activeTtsTimer); activeTtsTimer = 0; }
        try { audio.onended = audio.onerror = audio.onplaying = null; audio.pause(); audio.src = ''; } catch (e) {}
        tryNext();
      }

      activeTtsTimer = setTimeout(fail, 2400);

      audio.onplaying = function () {
        if (settled || activeTtsBtn !== btn) return;
        if (activeTtsTimer) { clearTimeout(activeTtsTimer); activeTtsTimer = 0; }
        cache[cacheKey] = url;
        btn.classList.remove('is-loading');
        btn.classList.add('is-speaking');
      };
      audio.onended = function () {
        settled = true;
        if (activeTtsTimer) { clearTimeout(activeTtsTimer); activeTtsTimer = 0; }
        btn.classList.remove('is-speaking', 'is-loading');
        if (activeTtsBtn === btn) { activeTtsBtn = null; activeTtsAudio = null; }
      };
      audio.onerror = fail;

      try {
        audio.src = url;
        var p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(fail);
      } catch (err) {
        fail();
      }
    }
    tryNext();
  }

  function initTTS(root) {
    stopAllTTS();
    ensureNoReferrerMeta();
    refreshVoices();
    try {
      if (window.speechSynthesis && !window.__orbVoicesHooked) {
        window.__orbVoicesHooked = true;
        window.speechSynthesis.onvoiceschanged = refreshVoices;
      }
    } catch (e) {}

    var btns = root.querySelectorAll('.wg-tts-btn');
    if (!btns.length) return;
    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        if (btn.getAttribute('data-wg-tts')) return;
        btn.setAttribute('data-wg-tts', '1');
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var wasSame = (activeTtsBtn === btn);
          stopAllTTS();
          if (wasSame) return;

          var lang = btn.getAttribute('data-tts-lang') || 'en-US';
          var isRu = lang.toLowerCase().indexOf('ru') === 0;
          var text = cleanTtsText(btn.getAttribute('data-tts') || '', isRu);
          if (!text) return;

          activeTtsBtn = btn;
          btn.classList.add('is-loading');
          if (getVoiceEngine() === 'offline' || (navigator && navigator.onLine === false)) {
            speakOffline(text, isRu, btn);
          } else {
            speakHD(text, isRu, btn);
          }
        });
      })(btns[i]);
    }
  }

  // --- Continent Quick-Teleports ---
  var TELEPORTS = {
    EU: [15, 50, 1.85],
    AS: [95, 34, 1.35],
    AF: [20, 4, 1.45],
    NA: [-98, 40, 1.40],
    SA: [-60, -18, 1.55],
    OC: [142, -20, 1.50],
    ATL: [-32, 16, 1.15],
    PAC: [-160, 4, 1.05],
    IND: [76, -12, 1.25],
    ARC: [20, 78, 1.30],
    MED: [20, 38, 2.05],
    SEA: [118, 8, 1.65]
  };

  // --- Orbis 1.7: Interactive Marine Passport (Depth Gauge, Salinity, Clickable Coasts) ---
  function initWaterPassport(root) {
    var anyGlobe = root.querySelector('.cotw-globe[data-id]');
    var gid = anyGlobe ? (anyGlobe.getAttribute('data-id') || '').trim() : '';
    var isW = gid.indexOf('w_') === 0;
    var isC = gid.indexOf('c_') === 0;
    var isR = gid.indexOf('r_') === 0;
    var hosts = root.querySelectorAll('.orb-water-passport[data-water-id]');

    if (isW || isC || isR) {
      var pill = root.querySelector('.wg-task-pill');
      if (pill && pill.textContent) {
        var mapSrc = T('pill_map_country', 'Map → Country');
        var ppSrc = T('pill_ocean_pp', 'Ocean Pinpoint');
        if (pill.textContent.indexOf(mapSrc) >= 0) {
          pill.innerHTML = pill.innerHTML.replace(mapSrc, isW ? T('pill_map_water','Map → Ocean / Sea') : (isC ? T('pill_map_cont','Map → Continent') : T('pill_map_reg','Map → Region')));
        } else if (pill.textContent.indexOf(ppSrc) >= 0 && (isC || isR)) {
          pill.innerHTML = pill.innerHTML.replace(ppSrc, isC ? T('pill_cont_pp','Continent Pinpoint') : T('pill_reg_pp','Region Pinpoint'));
        }
      }
      if (isC || isR) {
        var tpBar = root.querySelector('.wg-tp-bar');
        if (tpBar && tpBar.querySelector('[data-tp="ATL"]')) {
          var codes = ['EU','AS','AF','NA','SA','OC'];
          var lbls = [T('tp_EU','EU'),T('tp_AS','AS'),T('tp_AF','AF'),T('tp_NA','NA'),T('tp_SA','SA'),T('tp_OC','OC')];
          var btns = tpBar.querySelectorAll('.wg-tp-btn');
          for (var bi = 0; bi < btns.length && bi < codes.length; bi++) {
            btns[bi].setAttribute('data-tp', codes[bi]);
            btns[bi].textContent = lbls[bi];
          }
        }
      }
      if (hosts.length) {
        var pBtn = root.querySelector('.wg-info-trigger');
        if (pBtn && (isW || isC)) pBtn.style.display = 'none';
      }
    }
    if (!hosts.length) return;
    function tryRender() {
      var getW = window.COTWGlobe && window.COTWGlobe.getWaterMeta;
      var getP = window.COTWGlobe && window.COTWGlobe.getPlaceMeta;
      if (!getW && !getP) return false;
      for (var i = 0; i < hosts.length; i++) {
        var box = hosts[i];
        var wid = (box.getAttribute('data-water-id') || '').trim();
        if (!wid) { box.style.display = 'none'; continue; }
        var pm = getP ? getP(wid) : null;
        if (pm) {
          if (box.getAttribute('data-orb-wp-done') === wid) continue;
          box.setAttribute('data-orb-wp-done', wid);
          box.classList.add('orb-place-passport');
          box.style.display = 'block';
          var pChips = '';
          if (pm.chips && pm.chips.length) {
            for (var ci = 0; ci < pm.chips.length; ci++) {
              var ch = pm.chips[ci];
              var fl2 = ch[2] ? '<img src="cotw-' + ch[0] + '-flag.svg" alt="">' : '';
              pChips += '<button type="button" class="orb-coast-chip" data-cid="' + ch[0] + '" title="' + esc(T('fly_to','Fly to')) + ' ' + esc(ch[1]) + '">' + fl2 + '<span>' + esc(ch[1]) + '</span></button>';
            }
          }
          var landBar = pm.landPct
            ? '<div class="orb-wp-depth">' +
                '<div class="orb-wp-depth-top">' +
                  '<span class="orb-wp-lbl">' + esc(T('lbl_land_share','Share of Earth’s Land')) + '</span>' +
                  '<span class="orb-wp-val"><b>' + pm.landPct + '%</b> · ' + esc(pm.area) + '</span>' +
                '</div>' +
                '<div class="orb-pp-land-track"><div class="orb-pp-land-fill" style="width:' + Math.min(100, Math.round(pm.landPct * 2.8)) + '%"></div></div>' +
              '</div>'
            : '';
          box.innerHTML =
            '<div class="orb-wp-head">' +
              '<span class="orb-wp-badge orb-pl-badge">' + esc(pm.typeEn) + (ORB_LOC === 'en-ru' ? '<span class="orb-ru-inline"> · ' + esc(pm.typeRu) + '</span>' : '') + '</span>' +
              '<span class="orb-wp-parent">' + esc(pm.parent) + '</span>' +
            '</div>' +
            landBar +
            '<div class="orb-wp-stats">' +
              (!pm.landPct ? '<div class="orb-wp-stat"><span class="orb-wp-stat-k">' + esc(T('lbl_area','Area')) + '</span><span class="orb-wp-stat-v">' + esc(pm.area) + '</span></div>' : '') +
              '<div class="orb-wp-stat"><span class="orb-wp-stat-k">' + esc(T('lbl_pop','Population')) + '</span><span class="orb-wp-stat-v">' + esc(pm.pop) + '</span></div>' +
              '<div class="orb-wp-stat"><span class="orb-wp-stat-k">' + esc(pm.stat3Lbl) + '</span><span class="orb-wp-stat-v">' + esc(pm.stat3Val) + '</span></div>' +
              '<div class="orb-wp-stat"' + (pm.landPct ? ' style="grid-column:1 / -1"' : '') + '><span class="orb-wp-stat-k">' + esc(pm.stat4Lbl) + '</span><span class="orb-wp-stat-v">' + esc(pm.stat4Val) + '</span></div>' +
            '</div>' +
            '<div class="orb-wp-fact orb-pl-fact">' +
              '<div>' + esc(pm.factEn) + '</div>' +
              (ORB_LOC === 'en-ru' && pm.factRu ? '<div class="orb-wp-fact-ru orb-ru-inline">' + esc(pm.factRu) + '</div>' : '') +
            '</div>' +
            (pChips ? '<div class="orb-wp-coasts"><div class="orb-wp-coasts-k">' + (pm.kind === 'continent' ? T('lbl_key_countries','Key Countries') : (pm.hostCid ? T('lbl_parent_reg','Parent & Neighbors') : T('lbl_ct_list','Member Countries'))) + ' <span style="opacity:.65">(' + esc(T('lbl_tap_fly','tap to fly on 3D Globe')) + ')</span></div><div class="orb-wp-coasts-list">' + pChips + '</div></div>' : '');
          var pChipBtns = box.querySelectorAll('.orb-coast-chip[data-cid]');
          for (var pk = 0; pk < pChipBtns.length; pk++) {
            (function (btn) {
              btn.addEventListener('click', function (e) {
                e.preventDefault();
                var cid = btn.getAttribute('data-cid');
                var gEl = switchToGlobeTab(root);
                playSfx('tap'); vibe('tap');
                setTimeout(function () {
                  if (gEl && gEl.__cotwGlobe && gEl.__cotwGlobe.focusCountry) gEl.__cotwGlobe.focusCountry(cid);
                }, 60);
              });
            })(pChipBtns[pk]);
          }
          continue;
        }
        var wm = getW ? getW(wid) : null;
        if (!wm) { box.style.display = 'none'; continue; }
        if (box.getAttribute('data-orb-wp-done') === wid) continue;
        box.setAttribute('data-orb-wp-done', wid);
        box.style.display = 'block';

        var d = wm.maxD || 0;
        var pct = 0;
        if (d <= 200) pct = (d / 200) * 18;
        else if (d <= 1000) pct = 18 + ((d - 200) / 800) * 20;
        else if (d <= 4000) pct = 38 + ((d - 1000) / 3000) * 27;
        else if (d <= 6000) pct = 65 + ((d - 4000) / 2000) * 15;
        else pct = 80 + Math.min(20, ((d - 6000) / 5000) * 20);
        pct = Math.max(3, Math.min(98, Math.round(pct)));

        var zoneName = d <= 200 ? T('zone_sunlight','Sunlight Zone') : (d <= 1000 ? T('zone_twilight','Twilight Zone') : (d <= 4000 ? T('zone_midnight','Midnight Zone') : (d <= 6000 ? T('zone_abyssal','Abyssal Zone') : T('zone_hadal','Hadal Trench'))));
        var sal = wm.sal;
        var salCls = sal < 1 ? 'sal-fresh' : (sal < 25 ? 'sal-brack' : (sal < 33 ? 'sal-low' : (sal <= 36 ? 'sal-norm' : (sal <= 45 ? 'sal-high' : 'sal-hyper'))));

        var coastsHtml = '';
        if (wm.coasts && wm.coasts.length) {
          for (var c = 0; c < wm.coasts.length; c++) {
            var co = wm.coasts[c];
            var fl = co[2] ? '<img src="cotw-' + co[0] + '-flag.svg" alt="">' : '';
            coastsHtml += '<button type="button" class="orb-coast-chip" data-cid="' + co[0] + '" title="' + esc(T('fly_to','Fly to')) + ' ' + esc(co[1]) + '">' + fl + '<span>' + esc(co[1]) + '</span></button>';
          }
        }

        var html =
          '<div class="orb-wp-head">' +
            '<span class="orb-wp-badge">' + esc(wm.typeEn) + (ORB_LOC === 'en-ru' ? '<span class="orb-ru-inline"> · ' + esc(wm.typeRu) + '</span>' : '') + '</span>' +
            '<span class="orb-wp-parent">' + esc(wm.parent) + '</span>' +
            (wm.connects ? '<span class="orb-wp-connects">↔ ' + esc(wm.connects) + '</span>' : '') +
          '</div>' +
          '<div class="orb-wp-depth">' +
            '<div class="orb-wp-depth-top">' +
              '<span class="orb-wp-lbl">' + esc(T('lbl_depth','Depth Profile')) + ' · <b>' + esc(zoneName) + '</b></span>' +
              '<span class="orb-wp-val">' + esc(T('lbl_max','Max')) + ' <b>' + d.toLocaleString() + ' ' + esc(T('lbl_m','m')) + '</b>' + (wm.avgD ? ' · ' + esc(T('lbl_avg','Avg')) + ' ' + wm.avgD.toLocaleString() + ' ' + esc(T('lbl_m','m')) : '') + '</span>' +
            '</div>' +
            '<div class="orb-wp-bar">' +
              '<div class="orb-wp-zones"><span></span><span></span><span></span><span></span><span></span></div>' +
              '<div class="orb-wp-pin" style="left:' + pct + '%"></div>' +
            '</div>' +
            '<div class="orb-wp-depth-sub">' +
              '<span>0 ' + esc(T('lbl_m','m')) + '</span><span>200 ' + esc(T('lbl_m','m')) + '</span><span>1 ' + esc(T('lbl_km','km')) + '</span><span>4 ' + esc(T('lbl_km','km')) + '</span><span>11 ' + esc(T('lbl_km','km')) + '</span>' +
            '</div>' +
            (wm.deepName ? '<div class="orb-wp-deep">' + esc(T('lbl_deepest','Deepest')) + ': <b>' + esc(wm.deepName) + '</b></div>' : '') +
          '</div>' +
          '<div class="orb-wp-stats">' +
            '<div class="orb-wp-stat"><span class="orb-wp-stat-k">' + (wm.kind === 'strait' ? T('lbl_width','Width') : T('lbl_area','Area')) + '</span><span class="orb-wp-stat-v">' + esc(wm.area) + '</span></div>' +
            '<div class="orb-wp-stat"><span class="orb-wp-stat-k">' + esc(T('lbl_salinity','Salinity')) + '</span><span class="orb-wp-stat-v"><span class="orb-sal-pill ' + salCls + '">' + sal + '‰ · ' + esc(wm.salLbl) + '</span></span></div>' +
          '</div>' +
          '<div class="orb-wp-fact">' +
            '<div>' + esc(wm.factEn) + '</div>' +
            (ORB_LOC === 'en-ru' && wm.factRu ? '<div class="orb-wp-fact-ru orb-ru-inline">' + esc(wm.factRu) + '</div>' : '') +
          '</div>' +
          (coastsHtml ? '<div class="orb-wp-coasts"><div class="orb-wp-coasts-k">' + esc(T('lbl_shores','Shores & Coasts')) + ' <span style="opacity:.65">(' + esc(T('lbl_tap_fly','tap to fly on 3D Globe')) + ')</span></div><div class="orb-wp-coasts-list">' + coastsHtml + '</div></div>' : '');

        box.innerHTML = html;
        var chips = box.querySelectorAll('.orb-coast-chip[data-cid]');
        for (var k = 0; k < chips.length; k++) {
          (function (btn) {
            btn.addEventListener('click', function (e) {
              e.preventDefault();
              var cid = btn.getAttribute('data-cid');
              var gEl = switchToGlobeTab(root);
              playSfx('tap'); vibe('tap');
              setTimeout(function () {
                if (gEl && gEl.__cotwGlobe && gEl.__cotwGlobe.focusCountry) {
                  gEl.__cotwGlobe.focusCountry(cid);
                }
              }, 60);
            });
          })(chips[k]);
        }
      }
      return true;
    }
    if (!tryRender()) {
      setTimeout(tryRender, 90);
      setTimeout(tryRender, 280);
    }
  }

  function initTeleports(root) {
    var bars = root.querySelectorAll('.wg-tp-bar');
    for (var b = 0; b < bars.length; b++) {
      (function (bar) {
        if (bar.getAttribute('data-wg-tp')) return;
        bar.setAttribute('data-wg-tp', '1');
        var btns = bar.querySelectorAll('.wg-tp-btn');
        for (var i = 0; i < btns.length; i++) {
          (function (btn) {
            btn.addEventListener('click', function (e) {
              e.preventDefault();
              var code = btn.getAttribute('data-tp');
              var coords = TELEPORTS[code];
              var gEl = root.querySelector('.cotw-globe');
              if (coords && gEl && gEl.__cotwGlobe && gEl.__cotwGlobe.teleport) {
                playSfx('tap'); vibe('tap');
                gEl.__cotwGlobe.teleport(coords[0], coords[1], coords[2]);
              }
            });
          })(btns[i]);
        }
      })(bars[b]);
    }
  }

  // --- Map Tabs ---
  function initMapTabs(root) {
    var switchers = root.querySelectorAll('.wg-map-switcher');
    for (var s = 0; s < switchers.length; s++) {
      (function (sw) {
        if (sw.getAttribute('data-wg-tabs-ready')) return;
        sw.setAttribute('data-wg-tabs-ready', '1');
        var storeKey = sw.getAttribute('data-store-key') || 'wgMapTab';
        var defaultTab = sw.getAttribute('data-default-tab') || 'globe';
        var bar = sw.querySelector('.wg-tab-bar');
        var btns = sw.querySelectorAll('.wg-tab-btn');
        var panels = sw.querySelectorAll('.wg-map-panel');

        var pill = null;
        if (bar && btns.length > 1) {
          bar.classList.add('orb-sliding-bar');
          pill = document.createElement('span');
          pill.className = 'orb-tab-pill';
          bar.insertBefore(pill, bar.firstChild);
        }

        function syncPill(animate) {
          if (!pill || !bar) return;
          var act = bar.querySelector('.wg-tab-btn.active');
          if (!act) { pill.style.opacity = '0'; return; }
          pill.style.transition = animate ? 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), width 0.24s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
          pill.style.width = act.offsetWidth + 'px';
          pill.style.transform = 'translateX(' + (act.offsetLeft - 3) + 'px)';
          pill.style.opacity = '1';
        }

        function activate(tabName, save) {
          var found = false;
          for (var i = 0; i < panels.length; i++) {
            if (panels[i].getAttribute('data-tab') === tabName) found = true;
          }
          if (!found && panels.length) tabName = panels[0].getAttribute('data-tab');
          for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].getAttribute('data-tab') === tabName);
          }
          for (var i = 0; i < panels.length; i++) {
            panels[i].classList.toggle('active', panels[i].getAttribute('data-tab') === tabName);
          }
          var stEl = sw.querySelector('.wg-map-stage');
          if (stEl) stEl.classList.toggle('orb-tab-2d', tabName !== 'globe');
          syncPill(!!save);
          if (save) { set(storeKey, tabName); playSfx('tap'); }
          if (tabName === 'globe') triggerGlobeRender();
        }

        for (var i = 0; i < btns.length; i++) {
          (function (btn) {
            btn.addEventListener('click', function () {
              activate(btn.getAttribute('data-tab'), true);
            });
          })(btns[i]);
        }
        activate(get(storeKey) || defaultTab, false);
        setTimeout(function () { syncPill(false); }, 40);
        setTimeout(function () { syncPill(false); }, 220);
      })(switchers[s]);
    }
  }

  // --- Photo Gallery & Fullscreen Lightbox ---
  function initGalleries(root) {
    var gals = root.querySelectorAll('.wg-gallery');
    for (var g = 0; g < gals.length; g++) {
      (function (gal) {
        if (gal.getAttribute('data-wg-gal-ready')) return;
        gal.setAttribute('data-wg-gal-ready', '1');
        var slides = gal.querySelectorAll('.wg-slide');
        if (!slides.length) return;
        var prevBtn = gal.querySelector('.wg-gal-prev');
        var nextBtn = gal.querySelector('.wg-gal-next');
        var counter = gal.querySelector('.wg-gal-count');
        var dots = gal.querySelectorAll('.wg-gal-dot');
        var idx = 0;

        function show(n) {
          idx = ((n % slides.length) + slides.length) % slides.length;
          for (var i = 0; i < slides.length; i++) slides[i].classList.toggle('active', i === idx);
          for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('active', i === idx);
          if (counter) counter.textContent = (idx + 1) + ' / ' + slides.length;
        }
        if (slides.length <= 1) {
          gal.classList.add('wg-single');
        } else {
          if (prevBtn) prevBtn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); playSfx('tap'); show(idx - 1); });
          if (nextBtn) nextBtn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); playSfx('tap'); show(idx + 1); });
          for (var d = 0; d < dots.length; d++) {
            (function (dot, di) {
              dot.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); playSfx('tap'); show(di); });
            })(dots[d], d);
          }
          var sx = 0, sy = 0;
          gal.addEventListener('touchstart', function (e) {
            if (e.touches && e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
          }, { passive: true });
          gal.addEventListener('touchend', function (e) {
            if (!e.changedTouches || !e.changedTouches.length) return;
            var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
            if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.4) show(dx < 0 ? idx + 1 : idx - 1);
          }, { passive: true });
        }
        show(0);
      })(gals[g]);
    }
  }

  function initLightbox() {
    var existing = document.getElementById('wg-lightbox');
    if (existing) existing.classList.remove('is-open', 'is-zoomed');
    if (window.__wgLightboxBound) return;
    window.__wgLightboxBound = true;

    var gallery = [], curIdx = 0, scale = 1, panX = 0, panY = 0;
    var isDrag = false, didMove = false, sx = 0, sy = 0, spx = 0, spy = 0;

    function getLb() {
      var lb = document.getElementById('wg-lightbox');
      if (lb) return lb;
      lb = document.createElement('div');
      lb.id = 'wg-lightbox';
      lb.innerHTML =
        '<div class="wg-lb-stage"><img class="wg-lb-img" alt=""></div>' +
        '<div class="wg-lb-hud">' +
          '<button type="button" class="wg-lb-btn wg-lb-prev">‹</button>' +
          '<span class="wg-lb-count">1 / 1</span>' +
          '<button type="button" class="wg-lb-btn wg-lb-next">›</button>' +
          '<button type="button" class="wg-lb-btn wg-lb-zoom">' + ic('zoom') + '<span>2×</span></button>' +
          '<button type="button" class="wg-lb-btn wg-lb-close">' + ic('x') + '</button>' +
        '</div>';
      document.body.appendChild(lb);

      var stage = lb.querySelector('.wg-lb-stage');
      var imgEl = lb.querySelector('.wg-lb-img');
      var prev = lb.querySelector('.wg-lb-prev');
      var next = lb.querySelector('.wg-lb-next');
      var cnt = lb.querySelector('.wg-lb-count');
      var zbtn = lb.querySelector('.wg-lb-zoom');
      var cbtn = lb.querySelector('.wg-lb-close');

      function apply(smooth) {
        if (scale <= 1.02) {
          scale = 1; panX = 0; panY = 0;
          lb.classList.remove('is-zoomed');
          zbtn.innerHTML = ic('zoom') + '<span>2×</span>';
        } else {
          lb.classList.add('is-zoomed');
          zbtn.innerHTML = ic('zoom') + '<span>100%</span>';
        }
        imgEl.style.transition = smooth ? 'transform 0.2s cubic-bezier(0.2, 0, 0, 1)' : 'none';
        imgEl.style.transform = 'translate3d(' + panX + 'px,' + panY + 'px,0) scale(' + scale + ')';
      }
      function show(idx) {
        if (!gallery.length) return;
        curIdx = ((idx % gallery.length) + gallery.length) % gallery.length;
        scale = 1; panX = 0; panY = 0; apply(false);
        imgEl.src = gallery[curIdx];
        var many = gallery.length > 1;
        prev.style.display = many ? 'inline-flex' : 'none';
        next.style.display = many ? 'inline-flex' : 'none';
        cnt.style.display = many ? 'inline-block' : 'none';
        cnt.textContent = (curIdx + 1) + ' / ' + gallery.length;
      }
      function close() {
        lb.classList.remove('is-open', 'is-zoomed');
        scale = 1; panX = 0; panY = 0; apply(false);
      }
      lb.__open = function (list, idx) { gallery = list; show(idx); lb.classList.add('is-open'); };
      lb.__step = function (d) { if (gallery.length > 1) show(curIdx + d); };
      lb.__close = close;

      stage.addEventListener('click', function (e) { if (e.target === stage && !didMove) close(); });
      cbtn.addEventListener('click', function (e) { e.stopPropagation(); close(); });
      prev.addEventListener('click', function (e) { e.stopPropagation(); show(curIdx - 1); });
      next.addEventListener('click', function (e) { e.stopPropagation(); show(curIdx + 1); });
      zbtn.addEventListener('click', function (e) {
        e.stopPropagation();
        scale = scale > 1 ? 1 : 2.25; panX = 0; panY = 0; apply(true);
      });
      imgEl.addEventListener('click', function (e) {
        e.stopPropagation();
        if (didMove) { didMove = false; return; }
        if (scale > 1) { scale = 1; panX = 0; panY = 0; }
        else {
          var r = imgEl.getBoundingClientRect();
          scale = 2.25;
          panX = (r.left + r.width / 2 - e.clientX) * (scale - 1);
          panY = (r.top + r.height / 2 - e.clientY) * (scale - 1);
        }
        apply(true);
      });
      lb.addEventListener('wheel', function (e) {
        if (!lb.classList.contains('is-open')) return;
        e.preventDefault();
        scale = Math.min(4, Math.max(1, scale + (e.deltaY < 0 ? 0.35 : -0.35)));
        if (scale <= 1.02) { panX = 0; panY = 0; }
        apply(false);
      }, { passive: false });
      imgEl.addEventListener('mousedown', function (e) {
        if (scale <= 1 || e.button !== 0) return;
        e.preventDefault(); isDrag = true; didMove = false;
        sx = e.clientX; sy = e.clientY; spx = panX; spy = panY;
      });
      window.addEventListener('mousemove', function (e) {
        if (!isDrag) return;
        var dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) didMove = true;
        panX = spx + dx; panY = spy + dy; apply(false);
      });
      window.addEventListener('mouseup', function () { isDrag = false; });
      imgEl.addEventListener('touchstart', function (e) {
        if (e.touches.length !== 1) return;
        isDrag = scale > 1; didMove = false;
        sx = e.touches[0].clientX; sy = e.touches[0].clientY; spx = panX; spy = panY;
      }, { passive: true });
      imgEl.addEventListener('touchmove', function (e) {
        if (!isDrag || e.touches.length !== 1) return;
        var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
          didMove = true; e.preventDefault();
          panX = spx + dx; panY = spy + dy; apply(false);
        }
      }, { passive: false });
      imgEl.addEventListener('touchend', function () { isDrag = false; });
      return lb;
    }

    document.addEventListener('click', function (e) {
      var img = e.target && e.target.closest ? e.target.closest('.wg-slide img') : null;
      if (!img) return;
      e.preventDefault();
      e.stopPropagation();
      var gal = img.closest('.wg-gallery');
      var imgs = gal ? Array.prototype.slice.call(gal.querySelectorAll('.wg-slide img')) : [img];
      var srcs = imgs.map(function (el) { return el.src; });
      var idx = Math.max(0, imgs.indexOf(img));
      getLb().__open(srcs.length ? srcs : [img.src], idx);
    });
  }

  function initLandmarkNameToggle(root) {
    var box = root.querySelector('.wg-lm-name-box');
    var revealBtn = root.querySelector('.wg-lm-reveal');
    if (!box) return;
    if (revealBtn && !revealBtn.getAttribute('data-wg-bound')) {
      revealBtn.setAttribute('data-wg-bound', '1');
      revealBtn.addEventListener('click', function (e) {
        e.preventDefault();
        box.setAttribute('data-manual-reveal', '1');
        box.classList.add('revealed');
        playSfx('hint'); vibe('hint');
      });
    }
    applyCardSettingClasses(root);
  }

  // --- 3D Globe Quiz HUD (Find Country / Flag / Capital / Landmark) ---
  function initGlobeQuiz(root) {
    var hud = root.querySelector('.wg-quiz-hud:not(.wg-pp-hud):not(.wg-nb-hud)');
    var globeEl = root.querySelector('.cotw-globe[data-quiz]');
    if (hud && globeEl) {
      if (hud.getAttribute('data-wg-qready')) return;
      hud.setAttribute('data-wg-qready', '1');

      var targetId = (globeEl.getAttribute('data-id') || '').trim();
      var qKey = 'quiz:' + targetId + ':' + (globeEl.getAttribute('data-quiz-mode') || 'country');
      set('wgQuizKey', qKey);
      set('wgQuizRes', '');

      var statusEl = hud.querySelector('.wg-q-status');
      var barWrap = hud.querySelector('.wg-q-bar-wrap');
      var barFill = hud.querySelector('.wg-q-bar-fill');
      var barLbl = hud.querySelector('.wg-q-bar-lbl');
      var missesEl = hud.querySelector('.wg-q-misses');
      var hintBtn = hud.querySelector('.wg-q-hint');
      var giveUpBtn = hud.querySelector('.wg-q-giveup');
      var flipBtn = hud.querySelector('.wg-q-flip');
      var triesEl = hud.querySelector('.wg-q-tries');
      var regionChip = hud.querySelector('.wg-q-region-hint');
      var prevTries = 0, prevHints = 0;

      function renderHUD(d) {
        if (!d) return;
        if (triesEl) triesEl.textContent = T('q_tries','Tries') + ': ' + d.tries;

        if (regionChip) {
          if (d.hints >= 1 && d.region) {
            regionChip.innerHTML = ic('map') + '<span>' + esc(d.region) + '</span>';
            regionChip.style.display = 'inline-flex';
          } else {
            regionChip.style.display = 'none';
          }
        }

        if (hintBtn) {
          if (d.solved || d.gaveUp) {
            hintBtn.style.display = 'none';
          } else {
            hintBtn.style.display = 'inline-flex';
            var labels = [
              ic('hint') + '<span>' + esc(T('btn_hint1','Hint (1/3)')) + '</span>',
              ic('radar') + '<span>' + esc(T('btn_hint2','Radar (2/3)')) + '</span>',
              ic('compass') + '<span>' + esc(T('btn_hint3_nbr','Neighbors (3/3)')) + '</span>',
              ic('check') + '<span>' + esc(T('btn_all_hints','All Hints')) + '</span>'
            ];
            hintBtn.innerHTML = labels[Math.min(d.hints, 3)];
            hintBtn.disabled = d.hints >= 3;
          }
        }
        if (giveUpBtn) giveUpBtn.style.display = (d.solved || d.gaveUp) ? 'none' : 'inline-flex';
        if (flipBtn) flipBtn.style.display = (d.solved || d.gaveUp) ? 'inline-flex' : 'none';

        var g = d.lastGuess;
        if (d.solved) {
          var bullseye = d.tries === 1 && d.hints === 0;
          statusEl.className = 'wg-q-status wg-q-win';
          var crown = bullseye
            ? T('q_bullseye','Bullseye — 1st try!')
            : (T('q_found_in','Found in') + ' ' + d.tries + ' ' + (d.tries === 1 ? T('q_try_1','try') : T('q_try_n','tries')) + (d.hints ? ' · ' + d.hints + ' ' + T('q_hint_short','hint(s)') : ''));
          var nm = d.targetEn + (isShowRu() && d.targetRu ? ' (' + d.targetRu + ')' : '');
          statusEl.innerHTML = ic(bullseye ? 'target' : 'check') + '<b>' + esc(crown) + '</b><span class="wg-q-sub">' + esc(nm) + '</span>';
          if (barWrap) barWrap.style.display = 'none';
          if (!hud.getAttribute('data-wg-qscored')) {
            hud.setAttribute('data-wg-qscored', '1');
            playSfx(bullseye ? 'win' : 'hit');
            vibe(bullseye ? 'win' : 'hit');
            if (bullseye) launchConfetti();
            recordOutcome(root, d.tries <= 2 && d.hints <= 1);
          }
        } else if (d.gaveUp) {
          statusEl.className = 'wg-q-status wg-q-fail';
          var nm2 = d.targetEn + (isShowRu() && d.targetRu ? ' (' + d.targetRu + ')' : '');
          statusEl.innerHTML = ic('flag') + '<b>' + esc(T('q_revealed','Revealed on globe')) + '</b><span class="wg-q-sub">' + esc(nm2) + '</span>';
          if (barWrap) barWrap.style.display = 'none';
          if (!hud.getAttribute('data-wg-qscored')) {
            hud.setAttribute('data-wg-qscored', '1');
            playSfx('miss'); vibe('miss');
            recordOutcome(root, false);
          }
        } else if (g && !g.correct) {
          if (d.tries > prevTries) { playSfx('miss'); vibe('miss'); }
          statusEl.className = 'wg-q-status wg-q-' + (g.heat || 'warm');
          var cname = g.nameEn + (isShowRu() && g.nameRu && g.nameRu.toLowerCase() !== g.nameEn.toLowerCase() ? ' (' + g.nameRu + ')' : '');
          var distTxt = g.isNeighbor ? T('q_neighbor','Neighbor — right next to it') : (g.km.toLocaleString() + ' ' + T('lbl_km','km') + ' · ' + g.dir);
          statusEl.innerHTML = ic('x') + '<b>' + esc(cname) + '</b><span class="wg-q-sub">' + esc(distTxt) + '</span>';
          if (barWrap && barFill) {
            barWrap.style.display = 'flex';
            barFill.style.width = g.pct + '%';
            barFill.style.background = g.dayColor || '#F97316';
            if (barLbl) barLbl.textContent = g.label || '';
          }
        } else if (d.hints > 0) {
          if (d.hints > prevHints) { playSfx('hint'); vibe('hint'); }
          statusEl.className = 'wg-q-status wg-q-hint-msg';
          var hmsgs = [
            '',
            T('q_region_lbl','Region') + ': ' + (d.region || T('q_check_hemi','Check hemisphere')),
            T('q_radar_msg','Target is inside the cyan 3D radar zone'),
            T('q_nbr_msg','Neighbors highlighted in cyan (or tight island zone)')
          ];
          statusEl.innerHTML = ic('radar') + '<b>' + esc(hmsgs[d.hints] || '') + '</b>';
        } else {
          statusEl.className = 'wg-q-status wg-q-idle';
          var tinyHint = d.isTiny ? (' · ' + T('q_tiny','Zoom in for microstate')) : '';
          statusEl.innerHTML = '<span class="wg-q-dot"></span>' + esc(T('q_idle','Spin the 3D globe & tap the country')) + esc(tinyHint);
          if (barWrap) barWrap.style.display = 'none';
        }

        prevTries = d.tries;
        prevHints = d.hints;

        if (missesEl) {
          if (d.misses && d.misses.length) {
            missesEl.style.display = 'flex';
            var html = '';
            for (var i = d.misses.length - 1; i >= 0; i--) {
              var m = d.misses[i];
              var distShort = m.isNeighbor ? T('q_adj','adj') : (m.km + ' ' + T('lbl_km','km') + ' ' + m.dir.split(' ')[0]);
              html += '<span class="wg-miss-chip wg-h-' + esc(m.heat) + '">' + esc(m.nameEn) + ' <em>' + esc(distShort) + '</em></span>';
            }
            missesEl.innerHTML = html;
          } else {
            missesEl.style.display = 'none';
            missesEl.innerHTML = '';
          }
        }

        if (d.solved || d.gaveUp || d.tries > 0 || d.hints > 0) {
          set('wgQuizRes', JSON.stringify({
            solved: d.solved, gaveUp: d.gaveUp, tries: d.tries, hints: d.hints,
            misses: (d.misses || []).slice(0, 6).map(function (x) { return x.nameEn; })
          }));
        }
      }

      globeEl.addEventListener('cotw-quiz-update', function (ev) { renderHUD(ev.detail); });
      if (globeEl.__cotwQuizDetail) renderHUD(globeEl.__cotwQuizDetail);
      if (hintBtn) hintBtn.addEventListener('click', function (e) { e.preventDefault(); if (globeEl.__cotwGlobe) globeEl.__cotwGlobe.quizHint(); });
      if (giveUpBtn) giveUpBtn.addEventListener('click', function (e) { e.preventDefault(); if (globeEl.__cotwGlobe) globeEl.__cotwGlobe.quizGiveUp(); });
      if (flipBtn) flipBtn.addEventListener('click', function (e) { e.preventDefault(); exitGlobeFullscreen(); triggerFlip(); });
      return;
    }

    var qAnchor = root.querySelector('#wg-quiz-back-anchor');
    if (qAnchor && !root.querySelector('.wg-quiz-banner')) {
      var expKey = 'quiz:' + (qAnchor.getAttribute('data-id') || '').trim() + ':' + (qAnchor.getAttribute('data-quiz-mode') || 'country');
      var raw = get('wgQuizKey') === expKey ? get('wgQuizRes') : '';
      if (!raw) return;
      try {
        var res = JSON.parse(raw);
        if (!res) return;
        var el = document.createElement('div');
        var extra = [];
        if (res.hints) extra.push(res.hints + ' ' + T('q_hint_short','hint(s)'));
        if (res.misses && res.misses.length) extra.push(T('q_missed_lbl','Missed') + ': ' + res.misses.join(', '));
        var note = extra.length ? '<div class="wg-result-note">' + esc(extra.join(' · ')) + '</div>' : '';

        if (res.solved && res.tries === 1 && !res.hints) {
          el.className = 'wg-result ok wg-quiz-banner';
          el.innerHTML = '<div class="orb-res-row">' + ic('target') + '<span>' + esc(T('q_banner_bull','Bullseye — Found on 1st try')) + '</span></div>' + note;
        } else if (res.solved && res.tries <= 2 && !res.hints) {
          el.className = 'wg-result ok wg-quiz-banner';
          el.innerHTML = '<div class="orb-res-row">' + ic('check') + '<span>' + esc(T('q_banner_fast','Found on 3D Globe in')) + ' ' + res.tries + ' ' + esc(T('q_try_n','tries')) + '</span></div>' + note;
        } else if (res.solved) {
          el.className = 'wg-result warn wg-quiz-banner';
          el.innerHTML = '<div class="orb-res-row">' + ic('check') + '<span>' + esc(T('q_found_in','Found in')) + ' ' + res.tries + ' ' + esc(res.tries === 1 ? T('q_try_1','try') : T('q_try_n','tries')) + '</span></div>' + note;
        } else if (res.gaveUp) {
          el.className = 'wg-result no wg-quiz-banner';
          el.innerHTML = '<div class="orb-res-row">' + ic('flag') + '<span>' + esc(T('q_revealed','Revealed on 3D Globe')) + '</span></div>' + note;
        } else {
          return;
        }
        qAnchor.parentNode.insertBefore(el, qAnchor.nextSibling);
        set('wgQuizRes', '');
      } catch (e) {}
    }
  }

  // --- Pinpoint (GeoGuessr) HUD with Animated Score Counter (0 -> 5,000) ---
  function animateNumber(el, toVal, durMs, suffix) {
    var t0 = performance.now ? performance.now() : Date.now();
    function tick() {
      var u = Math.min(1, ((performance.now ? performance.now() : Date.now()) - t0) / (durMs || 680));
      var e = 1 - Math.pow(1 - u, 3);
      var v = Math.round(toVal * e);
      el.textContent = v.toLocaleString() + (suffix || '');
      if (u < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initPinpointQuiz(root) {
    var hud = root.querySelector('.wg-pp-hud');
    var globeEl = root.querySelector('.cotw-globe[data-pinpoint]');
    if (hud && globeEl) {
      if (hud.getAttribute('data-wg-ppready')) return;
      hud.setAttribute('data-wg-ppready', '1');

      var ppKey = 'pp:' + (globeEl.getAttribute('data-id') || '') + ':' + (globeEl.getAttribute('data-pin') || globeEl.getAttribute('data-pinpoint') || '');
      set('wgPpKey', ppKey);
      set('wgPpRes', '');

      var statusEl = hud.querySelector('.wg-q-status');
      var scoreWrap = hud.querySelector('.wg-pp-score-wrap');
      var scoreFill = hud.querySelector('.wg-pp-score-fill');
      var scoreLbl = hud.querySelector('.wg-pp-score-lbl');
      var lockBtn = hud.querySelector('.wg-pp-lock');
      var hintBtn = hud.querySelector('.wg-pp-hint');
      var giveBtn = hud.querySelector('.wg-pp-giveup');
      var flipBtn = hud.querySelector('.wg-pp-flip');
      var regChip = hud.querySelector('.wg-q-region-hint');
      var scoredThisCard = false, prevHints = 0;

      function renderPP(d) {
        if (!d) return;
        if (regChip) {
          if (d.hints >= 1 && d.region) {
            regChip.innerHTML = ic('map') + '<span>' + esc(d.region) + '</span>';
            regChip.style.display = 'inline-flex';
          } else regChip.style.display = 'none';
        }
        if (lockBtn) {
          lockBtn.style.display = d.locked ? 'none' : 'inline-flex';
          lockBtn.disabled = !d.hasPin;
        }
        if (hintBtn) {
          hintBtn.style.display = d.locked ? 'none' : 'inline-flex';
          var hl = [
            ic('hint') + '<span>' + esc(T('btn_hint1','Hint (1/3)')) + '</span>',
            ic('radar') + '<span>' + esc(T('btn_hint2','Radar (2/3)')) + '</span>',
            ic('map') + '<span>' + (d.isWater ? T('btn_h3_coasts','Coasts (3/3)') : (d.isPlace ? T('btn_h3_ctx','Context (3/3)') : T('btn_h3_country','Country (3/3)'))) + '</span>',
            ic('check') + '<span>' + esc(T('btn_all_hints','All Hints')) + '</span>'
          ];
          hintBtn.innerHTML = hl[Math.min(d.hints, 3)];
          hintBtn.disabled = d.hints >= 3;
        }
        if (giveBtn) giveBtn.style.display = d.locked ? 'none' : 'inline-flex';
        if (flipBtn) flipBtn.style.display = d.locked ? 'inline-flex' : 'none';

        if (d.locked && d.gaveUp) {
          statusEl.className = 'wg-q-status wg-q-fail';
          statusEl.innerHTML = ic('flag') + '<b>' + esc(T('q_revealed','Revealed on 3D Globe')) + '</b><span class="wg-q-sub">' + esc(d.targetLabel + (d.countryEn ? ' · ' + d.countryEn : '')) + '</span>';
          if (scoreWrap) scoreWrap.style.display = 'none';
          if (!scoredThisCard) {
            scoredThisCard = true;
            playSfx('miss'); vibe('miss');
            recordOutcome(root, false, 0);
          }
        } else if (d.locked) {
          var sc = d.score || 0;
          var cls = sc >= 4200 ? 'wg-q-win' : (sc >= 2800 ? 'wg-q-neighbor' : (sc >= 1500 ? 'wg-q-hot' : 'wg-q-fail'));
          var verdict = sc >= 4700 ? T('pp_bull','Bullseye!') : (sc >= 3500 ? T('pp_great','Great pin!') : (sc >= 2000 ? T('pp_close','Close') : T('pp_far','Long flight')));
          statusEl.className = 'wg-q-status ' + cls;
          var distTxt = ((d.isWater || d.isPlace) && d.km === 0) ? (d.isWater ? T('pp_hit_water','Direct hit inside target waters!') : (d.placeKind === 'continent' ? T('pp_hit_cont','Direct hit inside target continent!') : T('pp_hit_reg','Direct hit inside target region!'))) : (d.km.toLocaleString() + ' ' + T('pp_km_off','km off') + ' · ' + esc(d.dir));
          statusEl.innerHTML = ic(sc >= 3500 ? 'target' : 'pin') + '<b>' + esc(verdict) + ' <span class="orb-anim-score">0</span> / 5,000</b><span class="wg-q-sub">' + distTxt + '</span>';
          var numEl = statusEl.querySelector('.orb-anim-score');
          if (numEl) animateNumber(numEl, sc, 680, '');
          if (scoreWrap && scoreFill) {
            scoreWrap.style.display = 'flex';
            scoreFill.style.width = '0%';
            scoreFill.style.background = sc >= 3500 ? '#22C55E' : (sc >= 2000 ? '#F59E0B' : '#EF4444');
            setTimeout(function () { scoreFill.style.width = Math.round(sc / 50) + '%'; }, 20);
            if (scoreLbl) animateNumber(scoreLbl, sc, 680, ' ' + T('lbl_pts','pts'));
          }
          if (!scoredThisCard) {
            scoredThisCard = true;
            if (sc >= 4600) { playSfx('win'); vibe('win'); launchConfetti(); }
            else if (sc >= 3000) { playSfx('hit'); vibe('hit'); }
            else { playSfx('miss'); vibe('miss'); }
            recordOutcome(root, sc >= 3500 && d.hints <= 1, sc);
          }
        } else if (d.hasPin) {
          playSfx('pin'); vibe('pin');
          statusEl.className = 'wg-q-status wg-q-hint-msg';
          statusEl.innerHTML = ic('pin') + '<b>' + esc(T('pp_placed','Pin placed')) + '</b><span class="wg-q-sub">' + esc(T('pp_adjust','Tap elsewhere to adjust, or Lock In')) + '</span>';
          if (scoreWrap) scoreWrap.style.display = 'none';
        } else if (d.hints > 0) {
          if (d.hints > prevHints) { playSfx('hint'); vibe('hint'); }
          statusEl.className = 'wg-q-status wg-q-hint-msg';
          var hm = d.isWater
            ? ['', (d.waterHint || T('q_check_hemi','Check hemisphere')), T('pp_h2_water','Target waters inside the cyan 3D radar zone'), T('pp_h3_water','Coastal countries highlighted in cyan')]
            : (d.isPlace
              ? ['', (d.waterHint || T('q_check_hemi','Check hemisphere')), T('pp_h2_place','Target area inside the cyan 3D radar zone'), T('pp_h3_place','Parent / key countries highlighted in cyan')]
              : ['', T('q_region_lbl','Region') + ': ' + (d.region || T('q_check_hemi','Check hemisphere')), T('q_radar_msg','Target is inside the cyan 3D radar zone'), T('pp_h3_country','Host country highlighted in cyan')]);
          statusEl.innerHTML = ic('radar') + '<b>' + esc(hm[d.hints] || '') + '</b>';
        } else {
          statusEl.className = 'wg-q-status wg-q-idle';
          statusEl.innerHTML = '<span class="wg-q-dot"></span>' + esc(T('pp_idle','Spin the 3D globe & drop a pinpoint'));
          if (scoreWrap) scoreWrap.style.display = 'none';
        }
        prevHints = d.hints;

        if (d.locked) {
          set('wgPpRes', JSON.stringify({ score: d.score || 0, km: d.km, gaveUp: d.gaveUp, hints: d.hints }));
        }
      }

      globeEl.addEventListener('cotw-pinpoint-update', function (ev) { renderPP(ev.detail); });
      if (globeEl.__cotwPinpointDetail) renderPP(globeEl.__cotwPinpointDetail);
      if (lockBtn) lockBtn.addEventListener('click', function (e) { e.preventDefault(); if (globeEl.__cotwGlobe) globeEl.__cotwGlobe.pinpointLock(); });
      if (hintBtn) hintBtn.addEventListener('click', function (e) { e.preventDefault(); if (globeEl.__cotwGlobe) globeEl.__cotwGlobe.pinpointHint(); });
      if (giveBtn) giveBtn.addEventListener('click', function (e) { e.preventDefault(); if (globeEl.__cotwGlobe) globeEl.__cotwGlobe.pinpointGiveUp(); });
      if (flipBtn) flipBtn.addEventListener('click', function (e) { e.preventDefault(); exitGlobeFullscreen(); triggerFlip(); });
      return;
    }

    var anchor = root.querySelector('#wg-pp-back-anchor');
    if (anchor && !root.querySelector('.wg-pp-banner')) {
      var expKey = 'pp:' + (anchor.getAttribute('data-id') || '') + ':' + (anchor.getAttribute('data-pin') || anchor.getAttribute('data-pinpoint') || '');
      var raw = get('wgPpKey') === expKey ? get('wgPpRes') : '';
      if (!raw) return;
      try {
        var r = JSON.parse(raw);
        var el = document.createElement('div');
        var note = r.hints ? '<div class="wg-result-note">' + esc(T('hints_used','Hints used')) + ': ' + r.hints + '</div>' : '';
        if (r.gaveUp) {
          el.className = 'wg-result no wg-pp-banner';
          el.innerHTML = '<div class="orb-res-row">' + ic('flag') + '<span>' + esc(T('q_revealed','Revealed on 3D Globe')) + ' (0 / 5,000)</span></div>' + note;
        } else {
          var cls = r.score >= 3500 ? 'ok' : (r.score >= 1800 ? 'warn' : 'no');
          el.className = 'wg-result ' + cls + ' wg-pp-banner';
          el.innerHTML = '<div class="orb-res-row">' + ic('target') + '<span>' + esc(T('pp_score_lbl','Pinpoint Score')) + ': <b>' + r.score.toLocaleString() + ' / 5,000</b> (' + (r.km || 0).toLocaleString() + ' ' + esc(T('pp_km_off','km off')) + ')</span></div>' + note;
        }
        anchor.parentNode.insertBefore(el, anchor.nextSibling);
        set('wgPpRes', '');
      } catch (e) {}
    }
  }

  // --- Neighbors Blitz HUD with Ascending Pentatonic Chimes ---
  function initNeighborsQuiz(root) {
    var hud = root.querySelector('.wg-nb-hud');
    var globeEl = root.querySelector('.cotw-globe[data-neighbors-quiz]');
    if (hud && globeEl) {
      if (hud.getAttribute('data-wg-nbready')) return;
      hud.setAttribute('data-wg-nbready', '1');

      var nbKey = 'nb:' + (globeEl.getAttribute('data-id') || '');
      set('wgNbKey', nbKey);
      set('wgNbRes', '');

      var statusEl = hud.querySelector('.wg-q-status');
      var barFill = hud.querySelector('.wg-nb-bar-fill');
      var barLbl = hud.querySelector('.wg-nb-bar-lbl');
      var chipsEl = hud.querySelector('.wg-nb-chips');
      var hintBtn = hud.querySelector('.wg-nb-hint');
      var giveBtn = hud.querySelector('.wg-nb-giveup');
      var flipBtn = hud.querySelector('.wg-nb-flip');
      var errEl = hud.querySelector('.wg-nb-errors');
      var scoredThisCard = false, prevFound = 0, prevMistakes = 0;

      function renderNB(d) {
        if (!d) return;
        var pct = d.total ? Math.round((d.foundCount / d.total) * 100) : 100;
        if (barFill) barFill.style.width = pct + '%';
        if (barLbl) barLbl.textContent = d.foundCount + ' / ' + d.total;
        if (errEl) errEl.textContent = T('nb_mistakes','Mistakes') + ': ' + d.mistakes;

        var done = d.solved || d.gaveUp;
        if (hintBtn) hintBtn.style.display = done ? 'none' : 'inline-flex';
        if (giveBtn) giveBtn.style.display = done ? 'none' : 'inline-flex';
        if (flipBtn) flipBtn.style.display = done ? 'inline-flex' : 'none';

        if (d.solved) {
          var perfect = d.mistakes === 0 && d.hints === 0;
          statusEl.className = 'wg-q-status wg-q-win';
          var perf = perfect ? T('nb_perfect','Perfect Neighbors Blitz!') : (T('nb_all_found','All neighbors found') + ' (' + d.total + ')');
          statusEl.innerHTML = ic(perfect ? 'trophy' : 'check') + '<b>' + esc(perf) + '</b><span class="wg-q-sub">' + esc(T('nb_mistakes','Mistakes')) + ': ' + d.mistakes + '</span>';
          if (!scoredThisCard) {
            scoredThisCard = true;
            playSfx(perfect ? 'win' : 'hit');
            vibe(perfect ? 'win' : 'hit');
            if (perfect) launchConfetti();
            recordOutcome(root, d.mistakes <= 1 && d.hints === 0);
          }
        } else if (d.gaveUp) {
          statusEl.className = 'wg-q-status wg-q-fail';
          statusEl.innerHTML = ic('flag') + '<b>' + esc(T('nb_revealed','Revealed remaining borders')) + '</b><span class="wg-q-sub">' + d.foundCount + ' / ' + d.total + '</span>';
          if (!scoredThisCard) {
            scoredThisCard = true;
            playSfx('miss'); vibe('miss');
            recordOutcome(root, false);
          }
        } else if (d.last && d.last.ok) {
          if (d.foundCount > prevFound) { playSfx('step', d.foundCount); vibe('step'); }
          statusEl.className = 'wg-q-status wg-q-win';
          var nm = d.last.nameEn + (isShowRu() && d.last.nameRu ? ' (' + d.last.nameRu + ')' : '');
          statusEl.innerHTML = ic('check') + '<b>' + esc(nm) + '</b><span class="wg-q-sub">' + esc(T('nb_left','Left')) + ': ' + (d.total - d.foundCount) + '</span>';
        } else if (d.last && d.last.ok === false) {
          if (d.mistakes > prevMistakes) { playSfx('miss'); vibe('miss'); }
          statusEl.className = 'wg-q-status wg-q-warm';
          statusEl.innerHTML = ic('x') + '<b>' + esc(d.last.nameEn) + '</b><span class="wg-q-sub">' + esc(T('nb_no_border','No land border')) + '</span>';
        } else if (d.last && d.last.hint) {
          playSfx('hint'); vibe('hint');
          statusEl.className = 'wg-q-status wg-q-hint-msg';
          statusEl.innerHTML = ic('radar') + '<b>' + esc(T('nb_beacon','Look for the cyan beacon')) + '</b>';
        } else {
          statusEl.className = 'wg-q-status wg-q-idle';
          statusEl.innerHTML = '<span class="wg-q-dot"></span>' + esc(T('nb_tap_all','Tap all land neighbors around the blue country')) + ' (<b>' + d.total + '</b>)';
        }

        prevFound = d.foundCount;
        prevMistakes = d.mistakes;

        if (chipsEl) {
          var html = '';
          for (var i = 0; i < d.found.length; i++) {
            html += '<span class="wg-nb-chip is-ok">' + ic('check') + '<span>' + esc(d.found[i].nameEn) + '</span></span>';
          }
          for (var j = 0; j < d.missed.length; j++) {
            html += '<span class="wg-nb-chip is-miss"><span>' + esc(d.missed[j].nameEn) + '</span></span>';
          }
          chipsEl.innerHTML = html;
          chipsEl.style.display = html ? 'flex' : 'none';
        }

        if (done) {
          set('wgNbRes', JSON.stringify({ solved: d.solved, gaveUp: d.gaveUp, found: d.foundCount, total: d.total, mistakes: d.mistakes, hints: d.hints }));
        }
      }

      globeEl.addEventListener('cotw-neighbors-update', function (ev) { renderNB(ev.detail); });
      if (globeEl.__cotwNeighborsDetail) renderNB(globeEl.__cotwNeighborsDetail);
      if (hintBtn) hintBtn.addEventListener('click', function (e) { e.preventDefault(); if (globeEl.__cotwGlobe) globeEl.__cotwGlobe.neighborsHint(); });
      if (giveBtn) giveBtn.addEventListener('click', function (e) { e.preventDefault(); if (globeEl.__cotwGlobe) globeEl.__cotwGlobe.neighborsGiveUp(); });
      if (flipBtn) flipBtn.addEventListener('click', function (e) { e.preventDefault(); exitGlobeFullscreen(); triggerFlip(); });
      return;
    }

    var anchor = root.querySelector('#wg-nb-back-anchor');
    if (anchor && !root.querySelector('.wg-nb-banner')) {
      var expKey = 'nb:' + (anchor.getAttribute('data-id') || '');
      var raw = get('wgNbKey') === expKey ? get('wgNbRes') : '';
      if (!raw) return;
      try {
        var r = JSON.parse(raw);
        var el = document.createElement('div');
        var note = '<div class="wg-result-note">' + esc(T('nb_found_lbl','Found')) + ': ' + r.found + '/' + r.total + ' · ' + esc(T('nb_mistakes','Mistakes')) + ': ' + r.mistakes + (r.hints ? ' · ' + esc(T('lbl_hints','Hints')) + ': ' + r.hints : '') + '</div>';
        if (r.solved && r.mistakes === 0 && !r.hints) {
          el.className = 'wg-result ok wg-nb-banner';
          el.innerHTML = '<div class="orb-res-row">' + ic('trophy') + '<span>' + esc(T('nb_perfect','Perfect Neighbors Blitz!')) + '</span></div>' + note;
        } else if (r.solved) {
          el.className = 'wg-result ' + (r.mistakes <= 1 ? 'ok' : 'warn') + ' wg-nb-banner';
          el.innerHTML = '<div class="orb-res-row">' + ic('check') + '<span>' + esc(T('nb_all_found','All neighbors found')) + '</span></div>' + note;
        } else {
          el.className = 'wg-result no wg-nb-banner';
          el.innerHTML = '<div class="orb-res-row">' + ic('flag') + '<span>' + esc(T('nb_revealed','Revealed remaining neighbors')) + '</span></div>' + note;
        }
        anchor.parentNode.insertBefore(el, anchor.nextSibling);
        set('wgNbRes', '');
      } catch (e) {}
    }
  }


  // --- Orbis Flag Drawing Studio & Back-Side Comparison Engine ---
  var FLAG_PALETTE = [
    { hex: '#FFFFFF', name: T('col_white','White') },
    { hex: '#111827', name: T('col_black','Black') },
    { hex: '#CE1126', name: T('col_crimson','Crimson') },
    { hex: '#EF4444', name: T('col_red','Red') },
    { hex: '#F97316', name: T('col_orange','Orange') },
    { hex: '#FCD116', name: T('col_gold','Gold') },
    { hex: '#007A3D', name: T('col_emerald','Emerald') },
    { hex: '#16A34A', name: T('col_green','Green') },
    { hex: '#38BDF8', name: T('col_sky','Sky Blue') },
    { hex: '#0038A8', name: T('col_royal','Royal Blue') },
    { hex: '#00205B', name: T('col_navy','Navy') },
    { hex: '#8A1538', name: T('col_maroon','Maroon') }
  ];

  var FLAG_LAYOUTS = [
    { id: 'blank',   label: T('lay_blank','Blank'),   svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' },
    { id: 'h2',      label: T('lay_h2','2 Horz'),  svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="1" y1="10" x2="29" y2="10" stroke="currentColor" stroke-width="1.5"/></svg>' },
    { id: 'h3',      label: T('lay_h3','3 Horz'),  svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="1" y1="7" x2="29" y2="7" stroke="currentColor" stroke-width="1.3"/><line x1="1" y1="13" x2="29" y2="13" stroke="currentColor" stroke-width="1.3"/></svg>' },
    { id: 'v3',      label: T('lay_v3','3 Vert'),  svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="10.3" y1="1" x2="10.3" y2="19" stroke="currentColor" stroke-width="1.3"/><line x1="19.7" y1="1" x2="19.7" y2="19" stroke="currentColor" stroke-width="1.3"/></svg>' },
    { id: 'cross',   label: T('lay_cross','Cross'),   svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M1 10h28M11 1v18" stroke="currentColor" stroke-width="3"/></svg>' },
    { id: 'saltire', label: T('lay_saltire','Saltire'), svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2 2l26 16M28 2L2 18" stroke="currentColor" stroke-width="2.4"/></svg>' },
    { id: 'v2',      label: T('lay_v2','2 Vert'),  svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="15" y1="1" x2="15" y2="19" stroke="currentColor" stroke-width="1.5"/></svg>' },
    { id: 'canton',  label: T('lay_canton','Canton'),  svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="1" y="1" width="13" height="9.5" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.3"/></svg>' },
    { id: 'hoist',   label: T('lay_chevron','Chevron'), svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><polygon points="1,1 13,10 1,19" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.3"/><line x1="13" y1="10" x2="29" y2="10" stroke="currentColor" stroke-width="1.3"/></svg>' },
    { id: 'diag_tr', label: T('lay_dtr','Diag ↗'),  svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="2" y1="18" x2="28" y2="2" stroke="currentColor" stroke-width="4"/></svg>' },
    { id: 'diag_tl', label: T('lay_dtl','Diag ↘'),  svg: '<svg viewBox="0 0 30 20"><rect x="1" y="1" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="2" y1="2" x2="28" y2="18" stroke="currentColor" stroke-width="4"/></svg>' }
  ];

  function saveSketch(key, dataUrl) {
    MEM.orbSketchKey = key;
    MEM.orbSketchUrl = dataUrl;
    try { sessionStorage.setItem('orbSketchKey', key); sessionStorage.setItem('orbSketchUrl', dataUrl); } catch (e) {}
    try { localStorage.setItem('orbSketchKey', key); localStorage.setItem('orbSketchUrl', dataUrl); } catch (e) {}
  }

  function loadSketch(key) {
    if (MEM.orbSketchKey === key && MEM.orbSketchUrl) return MEM.orbSketchUrl;
    try {
      if (sessionStorage.getItem('orbSketchKey') === key) {
        var sv = sessionStorage.getItem('orbSketchUrl');
        if (sv) return sv;
      }
    } catch (e) {}
    try {
      if (localStorage.getItem('orbSketchKey') === key) {
        var lv = localStorage.getItem('orbSketchUrl');
        if (lv) return lv;
      }
    } catch (e) {}
    return '';
  }

  function clearSketch() {
    MEM.orbSketchKey = '';
    MEM.orbSketchUrl = '';
    try { sessionStorage.removeItem('orbSketchKey'); sessionStorage.removeItem('orbSketchUrl'); } catch (e) {}
    try { localStorage.removeItem('orbSketchKey'); localStorage.removeItem('orbSketchUrl'); } catch (e) {}
  }

  function hexToRgba(hex) {
    var h = String(hex || '#000000').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16) || 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255];
  }

  function drawStarPath(ctx, cx, cy, r) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var rad = (i % 2 === 0) ? r : r * 0.382;
      var ang = -Math.PI / 2 + (i * Math.PI) / 5;
      var x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function drawShapeOn(ctx, tool, x0, y0, x1, y1, color, size, shiftSnap) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (tool === 'line') {
      var lx = x1, ly = y1;
      if (shiftSnap) {
        var ang = Math.atan2(y1 - y0, x1 - x0);
        var snap = Math.round(ang / (Math.PI / 4)) * (Math.PI / 4);
        var dist = Math.hypot(x1 - x0, y1 - y0);
        lx = x0 + Math.cos(snap) * dist;
        ly = y0 + Math.sin(snap) * dist;
      }
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(lx, ly);
      ctx.stroke();
    } else if (tool === 'rect') {
      ctx.fillRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0));
    } else if (tool === 'circle') {
      var r = Math.hypot(x1 - x0, y1 - y0);
      if (r > 1) {
        ctx.beginPath();
        ctx.arc(x0, y0, r, 0, 2 * Math.PI);
        ctx.fill();
      }
    } else if (tool === 'tri') {
      var dx = x1 - x0, dy = y1 - y0;
      ctx.beginPath();
      if (Math.abs(dx) > Math.abs(dy) * 1.1) {
        // Horizontal chevron / hoist triangle pointing toward drag direction
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, (y0 + y1) / 2);
        ctx.lineTo(x0, y1);
      } else {
        // Classic upright/inverted triangle
        ctx.moveTo((x0 + x1) / 2, y0);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x0, y1);
      }
      ctx.closePath();
      ctx.fill();
    } else if (tool === 'star') {
      var sr = Math.hypot(x1 - x0, y1 - y0);
      if (sr > 2) {
        drawStarPath(ctx, x0, y0, sr);
        ctx.fill();
      }
    } else if (tool === 'crescent') {
      var cr = Math.hypot(x1 - x0, y1 - y0);
      if (cr > 3) {
        var cAng = Math.atan2(y1 - y0, x1 - x0);
        // Clean geometric crescent via two intersecting arcs (no composite erase, works on any color!)
        ctx.save();
        ctx.translate(x0, y0);
        ctx.rotate(cAng);
        var rOut = cr, rIn = cr * 0.80, dOff = cr * 0.36;
        var xi = (rOut * rOut - rIn * rIn + dOff * dOff) / (2 * dOff);
        var yi = Math.sqrt(Math.max(0, rOut * rOut - xi * xi));
        var aOut = Math.atan2(yi, xi);
        var aIn = Math.atan2(yi, xi - dOff);
        ctx.beginPath();
        ctx.arc(0, 0, rOut, aOut, -aOut, false);
        ctx.arc(dOff, 0, rIn, -aIn, aIn, true);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  /** Fast scanline flood-fill on 600x400 canvas with smart blueprint-safe tolerance. */
  function floodFillCanvas(ctx, sx, sy, fillHex) {
    var W = ctx.canvas.width, H = ctx.canvas.height;
    sx = Math.max(0, Math.min(W - 1, Math.round(sx)));
    sy = Math.max(0, Math.min(H - 1, Math.round(sy)));
    var img = ctx.getImageData(0, 0, W, H);
    var d = img.data;
    var startOff = (sy * W + sx) * 4;
    var sr = d[startOff], sg = d[startOff + 1], sb = d[startOff + 2];
    var fc = hexToRgba(fillHex);
    if (Math.abs(sr - fc[0]) <= 3 && Math.abs(sg - fc[1]) <= 3 && Math.abs(sb - fc[2]) <= 3) return false;

    // Tighter tolerance on pale blueprint layout zones so adjacent zones never bleed; wider on painted areas
    var isBlueprintTint = (sr > 210 && sg > 218 && sb > 226 && Math.abs(sr - sb) <= 20);
    var tol = isBlueprintTint ? 24 : 52;

    var visited = new Uint8Array(W * H);
    function match(idx) {
      var o = idx * 4;
      return (Math.abs(d[o] - sr) + Math.abs(d[o + 1] - sg) + Math.abs(d[o + 2] - sb)) <= tol;
    }

    var stack = [sx, sy];
    while (stack.length) {
      var y = stack.pop(), x = stack.pop();
      var rowOff = y * W;
      var lx = x;
      while (lx > 0 && !visited[rowOff + lx - 1] && match(rowOff + lx - 1)) lx--;
      var rx = x;
      while (rx < W - 1 && !visited[rowOff + rx + 1] && match(rowOff + rx + 1)) rx++;

      var spanUp = false, spanDown = false;
      for (var px = lx; px <= rx; px++) {
        var idx = rowOff + px;
        visited[idx] = 1;
        var o = idx * 4;
        d[o] = fc[0]; d[o + 1] = fc[1]; d[o + 2] = fc[2]; d[o + 3] = 255;

        if (y > 0) {
          var upIdx = idx - W;
          var upOk = !visited[upIdx] && match(upIdx);
          if (upOk && !spanUp) { stack.push(px, y - 1); spanUp = true; }
          else if (!upOk) spanUp = false;
        }
        if (y < H - 1) {
          var dnIdx = idx + W;
          var dnOk = !visited[dnIdx] && match(dnIdx);
          if (dnOk && !spanDown) { stack.push(px, y + 1); spanDown = true; }
          else if (!dnOk) spanDown = false;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
    return true;
  }

  /** Paint 1-click crisp blueprint flag split layouts (adjacent zones differ cleanly for zero-seam Bucket Fill!). */
  function applyFlagLayout(ctx, layoutId) {
    var W = ctx.canvas.width, H = ctx.canvas.height;
    var T0 = '#FFFFFF', T1 = '#EDF2F7', T2 = '#D8E2EE';
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = T0;
    ctx.fillRect(0, 0, W, H);

    if (layoutId === 'h2') {
      ctx.fillStyle = T1;
      ctx.fillRect(0, Math.round(H / 2), W, H - Math.round(H / 2));
    } else if (layoutId === 'h3') {
      var h1 = Math.round(H / 3), h2 = Math.round((H * 2) / 3);
      ctx.fillStyle = T1; ctx.fillRect(0, h1, W, h2 - h1);
      ctx.fillStyle = T2; ctx.fillRect(0, h2, W, H - h2);
    } else if (layoutId === 'v3') {
      var w1 = Math.round(W / 3), w2 = Math.round((W * 2) / 3);
      ctx.fillStyle = T1; ctx.fillRect(w1, 0, w2 - w1, H);
      ctx.fillStyle = T2; ctx.fillRect(w2, 0, W - w2, H);
    } else if (layoutId === 'cross') {
      ctx.fillStyle = T1; ctx.fillRect(0, 0, W, H);
      var bar = Math.round(H * 0.19);
      var cx = Math.round(W * 0.36), cy = Math.round(H * 0.5);
      ctx.fillStyle = T0;
      ctx.fillRect(cx - Math.round(bar / 2), 0, bar, H);
      ctx.fillRect(0, cy - Math.round(bar / 2), W, bar);
    } else if (layoutId === 'saltire') {
      ctx.fillStyle = T1;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W / 2, H / 2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W, H); ctx.lineTo(W / 2, H / 2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = T2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, H); ctx.lineTo(W / 2, H / 2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(W / 2, H / 2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = T0;
      ctx.lineWidth = Math.round(H * 0.18);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, H); ctx.moveTo(W, 0); ctx.lineTo(0, H); ctx.stroke();
    } else if (layoutId === 'canton') {
      var cw = Math.round(W * 0.45), ch = Math.round(H * 0.52);
      ctx.fillStyle = T0; ctx.fillRect(0, 0, W, ch);
      ctx.fillStyle = T1; ctx.fillRect(0, ch, W, H - ch);
      ctx.fillStyle = T2; ctx.fillRect(0, 0, cw, ch);
    } else if (layoutId === 'hoist') {
      ctx.fillStyle = T1; ctx.fillRect(0, Math.round(H / 2), W, H - Math.round(H / 2));
      ctx.fillStyle = T2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.round(W * 0.44), Math.round(H / 2)); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    } else if (layoutId === 'v2') {
      ctx.fillStyle = T1;
      ctx.fillRect(Math.round(W / 2), 0, W - Math.round(W / 2), H);
    } else if (layoutId === 'diag_tr') {
      ctx.fillStyle = T1;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      ctx.fillStyle = T2;
      ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = T0;
      ctx.lineWidth = Math.round(H * 0.22);
      ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W, 0); ctx.stroke();
    } else if (layoutId === 'diag_tl') {
      ctx.fillStyle = T1;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      ctx.fillStyle = T2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = T0;
      ctx.lineWidth = Math.round(H * 0.22);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, H); ctx.stroke();
    }
    ctx.restore();
  }

  var drawFsState = null;
  function exitDrawFullscreen() {
    if (!drawFsState) return;
    var s = drawFsState;
    drawFsState = null;
    if (s.card) s.card.classList.remove('orb-draw-fs');
    if (s.topBar && s.topBar.parentNode) s.topBar.parentNode.removeChild(s.topBar);
    if (s.fsBtn) { s.fsBtn.innerHTML = ic('maximize'); s.fsBtn.title = T('draw_fs','Fullscreen Studio'); }
    document.body.classList.remove('orb-fs-open');
  }

  function initFlagStudio(root) {
    exitDrawFullscreen();
    if (!root) return;

    // 1. FRONT SIDE — Interactive Flag Drawing Studio
    var studio = root.querySelector('.orb-draw-studio');
    if (studio && !studio.getAttribute('data-orb-draw-ready')) {
      studio.setAttribute('data-orb-draw-ready', '1');
      var cardKey = 'flag:' + norm(studio.getAttribute('data-flag-key') || root.getAttribute('data-item-key') || '');
      var cardTitle = studio.getAttribute('data-flag-title') || root.getAttribute('data-item-label') || T('recall_flag','Recall Flag');

      // Reset previous card's sketch if moving to a new country
      if (MEM.orbSketchKey !== cardKey) clearSketch();

      var CW = 600, CH = 400;
      var toolsDef = [
        { id: 'brush',  icon: 'brush',  tip: T('t_brush','Brush (B)') },
        { id: 'fill',   icon: 'fill',   tip: T('t_fill','Fill Bucket (F)') },
        { id: 'line',   icon: 'line',   tip: T('t_line','Line (L, Shift=45°)') },
        { id: 'rect',   icon: 'rect',   tip: T('t_rect','Rectangle (R)') },
        { id: 'circle', icon: 'circle', tip: T('t_circle','Circle (O)') },
        { id: 'tri',    icon: 'tri',    tip: T('t_tri','Triangle / Chevron (T)') },
        { id: 'star',     icon: 'star',   tip: T('t_star','5-Point Star (S)') },
        { id: 'crescent', icon: 'moon',   tip: T('t_crescent','Crescent Moon (C)') },
        { id: 'eraser',   icon: 'eraser', tip: T('t_eraser','Eraser (E)') }
      ];

      var toolsHtml = toolsDef.map(function (td) {
        return '<button type="button" class="orb-dt-btn' + (td.id === 'brush' ? ' active' : '') + '" data-tool="' + td.id + '" title="' + td.tip + '">' + ic(td.icon) + '</button>';
      }).join('');

      var swatchesHtml = FLAG_PALETTE.map(function (c, idx) {
        return '<button type="button" class="orb-swatch' + (idx === 2 ? ' active' : '') + (c.hex === '#FFFFFF' ? ' is-white' : '') +
          '" data-color="' + c.hex + '" title="' + c.name + '" style="background:' + c.hex + '"></button>';
      }).join('') +
      '<label class="orb-swatch orb-swatch-custom" title="' + esc(T('col_custom','Custom color')) + '"><input type="color" class="orb-color-pick" value="#7C3AED"><span>+</span></label>';

      var layoutsHtml = FLAG_LAYOUTS.map(function (ly) {
        return '<button type="button" class="orb-lay-btn" data-layout="' + ly.id + '" title="' + ly.label + '">' + ly.svg + '<span>' + ly.label + '</span></button>';
      }).join('');

      studio.innerHTML =
        '<div class="orb-draw-top">' +
          '<div class="orb-dt-group">' + toolsHtml + '</div>' +
          '<div class="orb-dt-group orb-dt-right">' +
            '<button type="button" class="orb-dt-btn orb-dt-sym" title="' + esc(T('sym_off_tip','Axis Symmetry (M): Off')) + '">' + ic('sym') + '</button>' +
            '<button type="button" class="orb-dt-btn orb-dt-lay-toggle" title="' + esc(T('t_layouts','Flag Layouts')) + '">' + ic('layout') + '</button>' +
            '<button type="button" class="orb-dt-btn orb-dt-grid active" title="' + esc(T('t_grid','Alignment Grid (G)')) + '">' + ic('grid') + '</button>' +
            '<button type="button" class="orb-dt-btn orb-dt-fs" title="' + esc(T('draw_fs','Fullscreen Studio')) + '">' + ic('maximize') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="orb-lay-drawer">' + layoutsHtml + '</div>' +
        '<div class="orb-canvas-frame">' +
          '<canvas class="orb-draw-cvs" width="' + CW + '" height="' + CH + '"></canvas>' +
          '<canvas class="orb-prev-cvs" width="' + CW + '" height="' + CH + '"></canvas>' +
        '</div>' +
        '<div class="orb-palette-row">' + swatchesHtml + '</div>' +
        '<div class="orb-draw-foot">' +
          '<div class="orb-size-group">' +
            '<button type="button" class="orb-sz-btn" data-sz="8" title="' + esc(T('sz_s','Small brush')) + '"><span style="width:5px;height:5px"></span></button>' +
            '<button type="button" class="orb-sz-btn active" data-sz="20" title="' + esc(T('sz_m','Medium brush')) + '"><span style="width:9px;height:9px"></span></button>' +
            '<button type="button" class="orb-sz-btn" data-sz="42" title="' + esc(T('sz_l','Large brush')) + '"><span style="width:14px;height:14px"></span></button>' +
          '</div>' +
          '<div class="orb-act-group">' +
            '<button type="button" class="orb-dt-btn orb-dt-undo" disabled title="' + esc(T('t_undo','Undo (Ctrl+Z)')) + '">' + ic('undo') + '</button>' +
            '<button type="button" class="orb-dt-btn orb-dt-redo" disabled title="' + esc(T('t_redo','Redo (Ctrl+Y)')) + '">' + ic('redo') + '</button>' +
            '<button type="button" class="orb-dt-btn orb-dt-clear" title="' + esc(T('t_clear','Clear')) + '">' + ic('trash') + '</button>' +
            '<button type="button" class="wg-q-btn wg-q-primary orb-dt-check">' + ic('check') + '<span>' + esc(T('btn_compare','Compare')) + '</span></button>' +
          '</div>' +
        '</div>';

      var cvs = studio.querySelector('.orb-draw-cvs');
      var prevCvs = studio.querySelector('.orb-prev-cvs');
      var ctx = cvs.getContext('2d', { willReadFrequently: true });
      var pctx = prevCvs.getContext('2d');

      var state = {
        tool: 'brush',
        color: '#CE1126',
        size: 20,
        sym: 0, // 0=Off, 1=Mirror X, 2=Mirror Y, 3=Quad X+Y
        grid: get('orbDrawGrid') !== '0',
        dirty: false,
        drawing: false,
        x0: 0, y0: 0, lastX: 0, lastY: 0, midX: 0, midY: 0,
        hist: [],
        histIdx: -1
      };

      var undoBtn = studio.querySelector('.orb-dt-undo');
      var redoBtn = studio.querySelector('.orb-dt-redo');
      var symBtn = studio.querySelector('.orb-dt-sym');
      var gridBtn = studio.querySelector('.orb-dt-grid');
      var layDrawer = studio.querySelector('.orb-lay-drawer');
      var layToggle = studio.querySelector('.orb-dt-lay-toggle');
      var fsBtn = studio.querySelector('.orb-dt-fs');
      if (gridBtn) gridBtn.classList.toggle('active', state.grid);

      function paintSymAxes() {
        if (!state.sym) return;
        pctx.save();
        pctx.strokeStyle = 'rgba(139, 92, 246, 0.72)';
        pctx.lineWidth = 1.6;
        pctx.setLineDash([7, 4]);
        pctx.beginPath();
        if (state.sym === 1 || state.sym === 3) { pctx.moveTo(CW / 2, 0); pctx.lineTo(CW / 2, CH); }
        if (state.sym === 2 || state.sym === 3) { pctx.moveTo(0, CH / 2); pctx.lineTo(CW, CH / 2); }
        pctx.stroke();
        pctx.restore();
      }

      function withSymmetry(targetCtx, fn) {
        fn(targetCtx);
        if (state.sym === 1 || state.sym === 3) {
          targetCtx.save(); targetCtx.translate(CW, 0); targetCtx.scale(-1, 1); fn(targetCtx); targetCtx.restore();
        }
        if (state.sym === 2 || state.sym === 3) {
          targetCtx.save(); targetCtx.translate(0, CH); targetCtx.scale(1, -1); fn(targetCtx); targetCtx.restore();
        }
        if (state.sym === 3) {
          targetCtx.save(); targetCtx.translate(CW, CH); targetCtx.scale(-1, -1); fn(targetCtx); targetCtx.restore();
        }
      }

      function paintGrid() {
        pctx.clearRect(0, 0, CW, CH);
        if (!state.grid) { paintSymAxes(); return; }
        pctx.save();
        pctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
        pctx.lineWidth = 1;
        pctx.setLineDash([6, 6]);
        pctx.beginPath();
        // Center crosshair
        pctx.moveTo(CW / 2, 0); pctx.lineTo(CW / 2, CH);
        pctx.moveTo(0, CH / 2); pctx.lineTo(CW, CH / 2);
        // Rule of thirds
        pctx.moveTo(CW / 3, 0); pctx.lineTo(CW / 3, CH);
        pctx.moveTo((CW * 2) / 3, 0); pctx.lineTo((CW * 2) / 3, CH);
        pctx.moveTo(0, CH / 3); pctx.lineTo(CW, CH / 3);
        pctx.moveTo(0, (CH * 2) / 3); pctx.lineTo(CW, (CH * 2) / 3);
        pctx.stroke();
        // Subtle diagonals
        pctx.strokeStyle = 'rgba(100, 116, 139, 0.16)';
        pctx.beginPath();
        pctx.moveTo(0, 0); pctx.lineTo(CW, CH);
        pctx.moveTo(CW, 0); pctx.lineTo(0, CH);
        pctx.stroke();
        pctx.restore();
        paintSymAxes();
      }

      function updateUndoUI() {
        if (undoBtn) undoBtn.disabled = state.histIdx <= 0;
        if (redoBtn) redoBtn.disabled = state.histIdx >= state.hist.length - 1;
      }

      function pushHistory(markDirty) {
        try {
          var snap = ctx.getImageData(0, 0, CW, CH);
          if (state.histIdx < state.hist.length - 1) state.hist.length = state.histIdx + 1;
          state.hist.push(snap);
          if (state.hist.length > 26) state.hist.shift();
          state.histIdx = state.hist.length - 1;
          updateUndoUI();
          if (markDirty) {
            state.dirty = true;
            saveSketch(cardKey, cvs.toDataURL('image/png'));
          }
        } catch (e) {}
      }

      function setTool(nextTool) {
        state.tool = nextTool;
        var btns = studio.querySelectorAll('.orb-dt-btn[data-tool]');
        for (var i = 0; i < btns.length; i++) {
          btns[i].classList.toggle('active', btns[i].getAttribute('data-tool') === nextTool);
        }
        cvs.style.cursor = nextTool === 'fill' ? 'cell' : 'crosshair';
      }

      function setColor(hex) {
        state.color = hex;
        var sws = studio.querySelectorAll('.orb-swatch[data-color]');
        for (var i = 0; i < sws.length; i++) {
          sws[i].classList.toggle('active', sws[i].getAttribute('data-color').toLowerCase() === hex.toLowerCase());
        }
        if (state.tool === 'eraser') setTool('brush');
      }

      // Initialize white flag canvas (or restore saved sketch for same card)
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, CW, CH);
      var existingUrl = loadSketch(cardKey);
      if (existingUrl) {
        var rImg = new Image();
        rImg.onload = function () {
          ctx.drawImage(rImg, 0, 0, CW, CH);
          state.dirty = true;
          pushHistory(false);
        };
        rImg.src = existingUrl;
      } else {
        pushHistory(false);
      }
      paintGrid();

      function canvasPt(e) {
        var r = cvs.getBoundingClientRect();
        return [
          (e.clientX - r.left) * (CW / (r.width || CW)),
          (e.clientY - r.top) * (CH / (r.height || CH))
        ];
      }

      cvs.addEventListener('pointerdown', function (e) {
        if (e.button && e.button !== 0) return;
        e.preventDefault();
        var pt = canvasPt(e);
        if (state.tool === 'fill') {
          if (floodFillCanvas(ctx, pt[0], pt[1], state.color)) {
            playSfx('pin'); vibe('tap');
            pushHistory(true);
          }
          return;
        }
        if (cvs.setPointerCapture) { try { cvs.setPointerCapture(e.pointerId); } catch (err) {} }
        state.drawing = true;
        state.x0 = state.lastX = state.midX = pt[0];
        state.y0 = state.lastY = state.midY = pt[1];

        if (state.tool === 'brush' || state.tool === 'eraser') {
          var col = state.tool === 'eraser' ? '#FFFFFF' : state.color;
          withSymmetry(ctx, function (c) {
            c.save(); c.fillStyle = col; c.beginPath();
            c.arc(pt[0], pt[1], state.size / 2, 0, 2 * Math.PI); c.fill(); c.restore();
          });
        }
      });

      cvs.addEventListener('pointermove', function (e) {
        if (!state.drawing) return;
        e.preventDefault();
        var pt = canvasPt(e);
        if (state.tool === 'brush' || state.tool === 'eraser') {
          var col = state.tool === 'eraser' ? '#FFFFFF' : state.color;
          var mx = (state.lastX + pt[0]) / 2, my = (state.lastY + pt[1]) / 2;
          withSymmetry(ctx, function (c) {
            c.save(); c.strokeStyle = col; c.lineWidth = state.size; c.lineCap = 'round'; c.lineJoin = 'round';
            c.beginPath(); c.moveTo(state.midX, state.midY); c.quadraticCurveTo(state.lastX, state.lastY, mx, my);
            c.stroke(); c.restore();
          });
          state.lastX = pt[0]; state.lastY = pt[1];
          state.midX = mx; state.midY = my;
        } else {
          paintGrid();
          withSymmetry(pctx, function (c) {
            drawShapeOn(c, state.tool, state.x0, state.y0, pt[0], pt[1], state.color, state.size, e.shiftKey);
          });
        }
      });

      function finishStroke(e) {
        if (!state.drawing) return;
        state.drawing = false;
        var pt = canvasPt(e);
        if (state.tool === 'brush' || state.tool === 'eraser') {
          var col = state.tool === 'eraser' ? '#FFFFFF' : state.color;
          withSymmetry(ctx, function (c) {
            c.save(); c.strokeStyle = col; c.lineWidth = state.size; c.lineCap = 'round';
            c.beginPath(); c.moveTo(state.midX, state.midY); c.lineTo(pt[0], pt[1]); c.stroke(); c.restore();
          });
        } else {
          withSymmetry(ctx, function (c) {
            drawShapeOn(c, state.tool, state.x0, state.y0, pt[0], pt[1], state.color, state.size, e.shiftKey);
          });
          paintGrid();
        }
        playSfx('tap');
        pushHistory(true);
      }

      cvs.addEventListener('pointerup', finishStroke);
      cvs.addEventListener('pointercancel', function () {
        if (!state.drawing) return;
        state.drawing = false;
        paintGrid();
      });

      // Bind toolbar buttons
      var tBtns = studio.querySelectorAll('.orb-dt-btn[data-tool]');
      for (var ti = 0; ti < tBtns.length; ti++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            setTool(btn.getAttribute('data-tool'));
            playSfx('tap'); vibe('tap');
          });
        })(tBtns[ti]);
      }

      var swBtns = studio.querySelectorAll('.orb-swatch[data-color]');
      for (var si = 0; si < swBtns.length; si++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            setColor(btn.getAttribute('data-color'));
            playSfx('tap'); vibe('tap');
          });
        })(swBtns[si]);
      }

      var customPick = studio.querySelector('.orb-color-pick');
      if (customPick) {
        customPick.addEventListener('input', function () {
          var custLbl = customPick.parentNode;
          custLbl.style.background = customPick.value;
          custLbl.classList.add('has-custom', 'active');
          setColor(customPick.value);
        });
      }

      var szBtns = studio.querySelectorAll('.orb-sz-btn');
      for (var zi = 0; zi < szBtns.length; zi++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            state.size = parseInt(btn.getAttribute('data-sz'), 10) || 20;
            for (var k = 0; k < szBtns.length; k++) szBtns[k].classList.toggle('active', szBtns[k] === btn);
            playSfx('tap');
          });
        })(szBtns[zi]);
      }

      if (layToggle && layDrawer) {
        layToggle.addEventListener('click', function () {
          var open = layDrawer.classList.toggle('open');
          layToggle.classList.toggle('active', open);
          playSfx('tap');
        });
      }

      var layBtns = studio.querySelectorAll('.orb-lay-btn');
      for (var li = 0; li < layBtns.length; li++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            var lid = btn.getAttribute('data-layout');
            applyFlagLayout(ctx, lid);
            if (lid !== 'blank') setTool('fill');
            pushHistory(lid !== 'blank');
            if (lid === 'blank') { state.dirty = false; clearSketch(); }
            if (layDrawer) layDrawer.classList.remove('open');
            if (layToggle) layToggle.classList.remove('active');
            playSfx('pin'); vibe('tap');
          });
        })(layBtns[li]);
      }

      function cycleSym() {
        state.sym = (state.sym + 1) % 4;
        var names = [T('sym_off','Off'), T('sym_x','Mirror X'), T('sym_y','Mirror Y'), T('sym_xy','Quad X+Y')];
        if (symBtn) {
          symBtn.classList.toggle('active', state.sym > 0);
          symBtn.title = T('sym_lbl','Axis Symmetry (M)') + ': ' + names[state.sym];
        }
        paintGrid();
        playSfx('tap'); vibe('tap');
      }
      if (symBtn) symBtn.addEventListener('click', cycleSym);

      if (gridBtn) {
        gridBtn.addEventListener('click', function () {
          state.grid = !state.grid;
          set('orbDrawGrid', state.grid ? '1' : '0');
          gridBtn.classList.toggle('active', state.grid);
          paintGrid();
          playSfx('tap');
        });
      }

      function doUndo() {
        if (state.histIdx <= 0) return;
        state.histIdx -= 1;
        ctx.putImageData(state.hist[state.histIdx], 0, 0);
        updateUndoUI();
        if (state.histIdx === 0) { state.dirty = false; clearSketch(); }
        else saveSketch(cardKey, cvs.toDataURL('image/png'));
        playSfx('tap');
      }
      function doRedo() {
        if (state.histIdx >= state.hist.length - 1) return;
        state.histIdx += 1;
        ctx.putImageData(state.hist[state.histIdx], 0, 0);
        updateUndoUI();
        state.dirty = true;
        saveSketch(cardKey, cvs.toDataURL('image/png'));
        playSfx('tap');
      }
      if (undoBtn) undoBtn.addEventListener('click', doUndo);
      if (redoBtn) redoBtn.addEventListener('click', doRedo);

      var clearBtn = studio.querySelector('.orb-dt-clear');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, CW, CH);
          state.dirty = false;
          clearSketch();
          pushHistory(false);
          playSfx('miss'); vibe('tap');
        });
      }

      var checkBtn = studio.querySelector('.orb-dt-check');
      if (checkBtn) {
        checkBtn.addEventListener('click', function (e) {
          e.preventDefault();
          if (state.dirty) saveSketch(cardKey, cvs.toDataURL('image/png'));
          exitDrawFullscreen();
          triggerFlip();
        });
      }

      if (fsBtn) {
        fsBtn.addEventListener('click', function (e) {
          e.preventDefault();
          if (drawFsState) { exitDrawFullscreen(); playSfx('tap'); return; }
          var card = studio.closest('.wg-card');
          if (!card) return;
          var topBar = document.createElement('div');
          topBar.className = 'orb-fs-topbar';
          topBar.innerHTML =
            '<span class="orb-fs-title">' + esc(cardTitle) + '</span>' +
            '<button type="button" class="orb-fs-exit">' + ic('minimize') + '<span>' + esc(T('btn_done','Done')) + '</span></button>';
          card.insertBefore(topBar, card.firstChild);
          topBar.querySelector('.orb-fs-exit').addEventListener('click', function () {
            playSfx('tap'); exitDrawFullscreen();
          });
          card.classList.add('orb-draw-fs');
          document.body.classList.add('orb-fs-open');
          fsBtn.innerHTML = ic('minimize');
          fsBtn.title = T('fs_exit_esc','Exit Fullscreen (Esc)');
          drawFsState = { card: card, topBar: topBar, fsBtn: fsBtn };
          playSfx('tap'); vibe('tap');
        });
      }

      // Expose handy API for desktop keyboard shortcuts
      studio.__orbDrawApi = {
        setTool: setTool,
        undo: doUndo,
        redo: doRedo,
        toggleGrid: function () { if (gridBtn) gridBtn.click(); },
        cycleSym: cycleSym,
        commitAndFlip: function () {
          if (state.dirty) saveSketch(cardKey, cvs.toDataURL('image/png'));
          exitDrawFullscreen();
          triggerFlip();
        }
      };
      return;
    }

    // 2. BACK SIDE — Interactive Flag Comparison Studio (Side-by-Side / Wipe Slider / Overlay + Similarity %)
    var cmpHost = root.querySelector('.orb-flag-compare-host');
    if (cmpHost && !cmpHost.getAttribute('data-orb-cmp-ready')) {
      cmpHost.setAttribute('data-orb-cmp-ready', '1');
      var backKey = 'flag:' + norm(cmpHost.getAttribute('data-flag-key') || root.getAttribute('data-item-key') || '');
      var sketchUrl = loadSketch(backKey);
      if (!sketchUrl) return; // User didn't draw -> keep clean original flag layout!
      saveToSketchAlbum(root.getAttribute('data-item-label') || backKey.replace(/^flag:/, ''), sketchUrl);

      var origImg = root.querySelector('.wg-answer .wg-flag-wrap img');
      if (!origImg || !origImg.getAttribute('src')) return;
      var origSrc = origImg.getAttribute('src');
      var savedMode = get('orbFlagCmpMode') || 'side';

      // Hide standalone static official flag inside .wg-answer since Comparison Studio shows it interactively
      origImg.style.display = 'none';

      var cmp = document.createElement('div');
      cmp.className = 'orb-cmp-studio';
      cmp.innerHTML =
        '<div class="orb-cmp-head">' +
          '<div class="orb-cmp-tabs">' +
            '<button type="button" class="orb-cmp-tab' + (savedMode === 'side' ? ' active' : '') + '" data-mode="side">' + ic('columns') + '<span>' + esc(T('cmp_side','Side by Side')) + '</span></button>' +
            '<button type="button" class="orb-cmp-tab' + (savedMode === 'slider' ? ' active' : '') + '" data-mode="slider">' + ic('sliders') + '<span>' + esc(T('cmp_slider','Slider')) + '</span></button>' +
            '<button type="button" class="orb-cmp-tab' + (savedMode === 'overlay' ? ' active' : '') + '" data-mode="overlay">' + ic('layers') + '<span>' + esc(T('cmp_overlay','Overlay')) + '</span></button>' +
          '</div>' +
          '<span class="orb-cmp-match" style="display:none"></span>' +
        '</div>' +
        '<div class="orb-cmp-panel' + (savedMode === 'side' ? ' active' : '') + '" data-panel="side">' +
          '<div class="orb-cmp-grid">' +
            '<div class="orb-cmp-slot"><div class="orb-cmp-frame"><img class="orb-cmp-sketch" src="' + sketchUrl + '" alt="' + esc(T('cmp_your_sketch','Your Sketch')) + '"></div><span class="orb-cmp-cap">' + esc(T('cmp_your_sketch','Your Sketch')) + '</span></div>' +
            '<div class="orb-cmp-slot"><div class="orb-cmp-frame"><img class="orb-cmp-official" src="' + esc(origSrc) + '" alt="' + esc(T('cmp_official_flag','Official Flag')) + '"></div><span class="orb-cmp-cap">' + esc(T('cmp_official_flag','Official Flag')) + '</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="orb-cmp-panel' + (savedMode === 'slider' ? ' active' : '') + '" data-panel="slider">' +
          '<div class="orb-wipe-box" style="--wipe:50%">' +
            '<img class="orb-wipe-base" src="' + esc(origSrc) + '" alt="' + esc(T('cmp_official_flag','Official Flag')) + '">' +
            '<div class="orb-wipe-top"><img src="' + sketchUrl + '" alt="' + esc(T('cmp_your_sketch','Your Sketch')) + '"></div>' +
            '<div class="orb-wipe-line"><div class="orb-wipe-knob">‹ ›</div></div>' +
            '<span class="orb-wipe-tag orb-wt-left">' + esc(T('lbl_sketch','Sketch')) + '</span>' +
            '<span class="orb-wipe-tag orb-wt-right">' + esc(T('lbl_official','Official')) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="orb-cmp-panel' + (savedMode === 'overlay' ? ' active' : '') + '" data-panel="overlay">' +
          '<div class="orb-ov-box">' +
            '<img class="orb-ov-base" src="' + esc(origSrc) + '" alt="' + esc(T('cmp_official_flag','Official Flag')) + '">' +
            '<img class="orb-ov-top" src="' + sketchUrl + '" alt="' + esc(T('cmp_your_sketch','Your Sketch')) + '" style="opacity:0.5">' +
          '</div>' +
          '<div class="orb-ov-ctrl"><span>' + esc(T('lbl_official','Official')) + '</span><input type="range" class="orb-ov-range" min="0" max="100" value="50"><span>' + esc(T('lbl_sketch','Sketch')) + '</span></div>' +
        '</div>' +
        '<div class="orb-cmp-grade">' +
          '<button type="button" class="orb-grade-btn is-ok" data-grade="1">' + ic('check') + '<span>' + esc(T('btn_nailed','Nailed it')) + '</span></button>' +
          '<button type="button" class="orb-grade-btn is-no" data-grade="0">' + ic('x') + '<span>' + esc(T('btn_missed','Missed')) + '</span></button>' +
        '</div>';

      cmpHost.appendChild(cmp);

      // Mode switching
      var cTabs = cmp.querySelectorAll('.orb-cmp-tab');
      var cPanels = cmp.querySelectorAll('.orb-cmp-panel');
      for (var i = 0; i < cTabs.length; i++) {
        (function (tab) {
          tab.addEventListener('click', function () {
            var m = tab.getAttribute('data-mode');
            set('orbFlagCmpMode', m);
            for (var j = 0; j < cTabs.length; j++) cTabs[j].classList.toggle('active', cTabs[j] === tab);
            for (var j = 0; j < cPanels.length; j++) cPanels[j].classList.toggle('active', cPanels[j].getAttribute('data-panel') === m);
            playSfx('tap');
          });
        })(cTabs[i]);
      }

      // Interactive Wipe Slider (Mouse + Touch Pointer Events)
      var wipeBox = cmp.querySelector('.orb-wipe-box');
      if (wipeBox) {
        var draggingWipe = false;
        function setWipeFromClientX(cx) {
          var r = wipeBox.getBoundingClientRect();
          var pct = Math.max(0, Math.min(100, ((cx - r.left) / (r.width || 1)) * 100));
          wipeBox.style.setProperty('--wipe', pct.toFixed(1) + '%');
        }
        wipeBox.addEventListener('pointerdown', function (e) {
          e.preventDefault();
          draggingWipe = true;
          if (wipeBox.setPointerCapture) { try { wipeBox.setPointerCapture(e.pointerId); } catch (err) {} }
          setWipeFromClientX(e.clientX);
        });
        wipeBox.addEventListener('pointermove', function (e) {
          if (!draggingWipe) return;
          e.preventDefault();
          setWipeFromClientX(e.clientX);
        });
        wipeBox.addEventListener('pointerup', function () { draggingWipe = false; });
        wipeBox.addEventListener('pointercancel', function () { draggingWipe = false; });
      }

      // Onion-skin opacity slider
      var ovRange = cmp.querySelector('.orb-ov-range');
      var ovTop = cmp.querySelector('.orb-ov-top');
      if (ovRange && ovTop) {
        ovRange.addEventListener('input', function () {
          ovTop.style.opacity = String((parseInt(ovRange.value, 10) || 0) / 100);
        });
      }

      // Self-grade buttons -> feed Orbis Session HUD + Sound + Confetti
      var gradeRow = cmp.querySelector('.orb-cmp-grade');
      var gBtns = cmp.querySelectorAll('.orb-grade-btn');
      for (var gi = 0; gi < gBtns.length; gi++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            if (gradeRow.getAttribute('data-graded')) return;
            gradeRow.setAttribute('data-graded', '1');
            var ok = btn.getAttribute('data-grade') === '1';
            recordOutcome(root, ok);
            playSfx(ok ? 'win' : 'miss');
            vibe(ok ? 'win' : 'miss');
            if (ok) launchConfetti();
            gradeRow.innerHTML = '<span class="orb-grade-done ' + (ok ? 'is-ok' : 'is-no') + '">' +
              ic(ok ? 'check' : 'x') + '<span>' + (ok ? T('cmp_log_ok','Logged as Nailed it') : T('cmp_log_no','Logged as Missed')) + '</span></span>';
          });
        })(gBtns[gi]);
      }

      // Optional client-side visual color/layout similarity % (safely wrapped for any WebView CORS policy)
      var matchEl = cmp.querySelector('.orb-cmp-match');
      if (matchEl) {
        var imgA = new Image(), imgB = new Image();
        var loadedCount = 0;
        function computeSimilarity() {
          if (++loadedCount < 2) return;
          try {
            var sw = 48, sh = 32;
            var ca = document.createElement('canvas'); ca.width = sw; ca.height = sh;
            var cb = document.createElement('canvas'); cb.width = sw; cb.height = sh;
            var xa = ca.getContext('2d'), xb = cb.getContext('2d');
            xa.fillStyle = '#FFFFFF'; xa.fillRect(0, 0, sw, sh);
            xb.fillStyle = '#FFFFFF'; xb.fillRect(0, 0, sw, sh);
            xa.drawImage(imgA, 0, 0, sw, sh);
            xb.drawImage(imgB, 0, 0, sw, sh);
            var da = xa.getImageData(0, 0, sw, sh).data;
            var db = xb.getImageData(0, 0, sw, sh).data;
            var sumSim = 0, n = sw * sh;
            for (var p = 0; p < da.length; p += 4) {
              // Weighted perceptual RGB distance (redmean)
              var rMean = (da[p] + db[p]) * 0.5;
              var dr = da[p] - db[p], dg = da[p + 1] - db[p + 1], dbv = da[p + 2] - db[p + 2];
              var dist = Math.sqrt((2 + rMean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rMean) / 256) * dbv * dbv);
              // Max redmean distance ~764; reward close color matches cleanly
              var s = Math.max(0, 1 - dist / 460);
              sumSim += Math.pow(s, 1.15);
            }
            var pct = Math.max(0, Math.min(99, Math.round((sumSim / n) * 100)));
            matchEl.textContent = pct + '% ' + T('cmp_match','visual match');
            matchEl.className = 'orb-cmp-match ' + (pct >= 72 ? 'is-hi' : (pct >= 48 ? 'is-mid' : 'is-lo'));
            matchEl.style.display = 'inline-flex';
          } catch (err) {}
        }
        imgA.onload = computeSimilarity;
        imgB.onload = computeSimilarity;
        imgA.src = sketchUrl;
        imgB.src = origSrc;
      }
    }
  }

  // --- Global Keyboard Shortcuts (Desktop) ---
  function bindGlobalKeys() {
    if (window.__orbKeysBound) return;
    window.__orbKeysBound = true;
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var lb = document.getElementById('wg-lightbox');
        if (lb && lb.classList.contains('is-open')) { e.preventDefault(); e.stopPropagation(); lb.__close(); return; }
        if (document.getElementById('orb-settings-pop') || document.getElementById('orb-dash-modal')) {
          e.preventDefault(); e.stopPropagation(); closeOverlays(); return;
        }
        if (fsState) { e.preventDefault(); e.stopPropagation(); exitGlobeFullscreen(); return; }
        if (drawFsState) { e.preventDefault(); e.stopPropagation(); exitDrawFullscreen(); return; }
      }
      var lbOpen = document.getElementById('wg-lightbox');
      if (lbOpen && lbOpen.classList.contains('is-open')) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); lbOpen.__step(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); lbOpen.__step(1); }
        return;
      }
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      var activeDraw = document.querySelector('.orb-draw-studio');
      if (activeDraw && activeDraw.__orbDrawApi && document.querySelector('.cotw.orb-draw-on')) {
        var api = activeDraw.__orbDrawApi;
        var k = (e.key || '').toLowerCase();
        if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); if (e.shiftKey) api.redo(); else api.undo(); return; }
        if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); api.redo(); return; }
        if (!e.ctrlKey && !e.metaKey && !e.altKey) {
          if (k === 'b') { api.setTool('brush'); return; }
          if (k === 'f') { api.setTool('fill'); return; }
          if (k === 'l') { api.setTool('line'); return; }
          if (k === 'r') { api.setTool('rect'); return; }
          if (k === 'o') { api.setTool('circle'); return; }
          if (k === 't') { api.setTool('tri'); return; }
          if (k === 's') { api.setTool('star'); return; }
          if (k === 'c') { api.setTool('crescent'); return; }
          if (k === 'e') { api.setTool('eraser'); return; }
          if (k === 'm') { api.cycleSym(); return; }
          if (k === 'g') { api.toggleGrid(); return; }
          if (e.key === 'Enter') { e.preventDefault(); api.commitAndFlip(); return; }
        }
      }
      var activeGlobe = document.querySelector('.cotw-globe[data-quiz], .cotw-globe[data-pinpoint], .cotw-globe[data-neighbors-quiz]');
      if (!activeGlobe || !activeGlobe.__cotwGlobe) return;
      var g = activeGlobe.__cotwGlobe;
      var isH = (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р');
      var isR = (e.key === 'r' || e.key === 'R' || e.key === 'к' || e.key === 'К');
      if (isR) { e.preventDefault(); g.reset(); return; }
      if (g.quiz && g.quizState) {
        if (isH && !g.quizState.solved && !g.quizState.gaveUp) { e.preventDefault(); g.quizHint(); }
        else if (e.key === 'Enter' && (g.quizState.solved || g.quizState.gaveUp)) { e.preventDefault(); exitGlobeFullscreen(); triggerFlip(); }
      } else if (g.pinpoint && g.ppState) {
        if (isH && !g.ppState.locked) { e.preventDefault(); g.pinpointHint(); }
        else if ((e.key === ' ' || e.key === 'Enter') && !g.ppState.locked && g.ppState.guessLL) { e.preventDefault(); g.pinpointLock(); }
        else if (e.key === 'Enter' && g.ppState.locked) { e.preventDefault(); exitGlobeFullscreen(); triggerFlip(); }
      } else if (g.nbQuiz && g.nbState) {
        if (isH && !g.nbState.solved && !g.nbState.gaveUp) { e.preventDefault(); g.neighborsHint(); }
        else if (e.key === 'Enter' && (g.nbState.solved || g.nbState.gaveUp)) { e.preventDefault(); exitGlobeFullscreen(); triggerFlip(); }
      }
    }, true);
  }

  // --- Main Card Bootstrap ---
  function initCard() {
    closeOverlays();
    var root = document.querySelector('.cotw');
    if (!root) return;

    bindGlobalKeys();
    renderTopBarControls(root);
    applyCardSettingClasses(root);
    initTTS(root);
    initMapTabs(root);
    initGalleries(root);
    initLightbox();
    initGlobeFullscreen(root);
    initLandmarkNameToggle(root);
    initTeleports(root);
    initSilkFlags(root);
    initEraTimeline(root);
    initPassport(root);
    initCountryDossier(root);
    initWaterPassport(root);
    initAreaScale(root);
    applyFlagAccent(root);
    setTimeout(function () { applyFlagAccent(root); }, 70);
    initBackStagger(root);
    initGlobeQuiz(root);
    initPinpointQuiz(root);
    initNeighborsQuiz(root);
    initFlagStudio(root);

    // Full info / Country Passport toggle
    var infoBtns = root.querySelectorAll('.wg-info-trigger');
    for (var b = 0; b < infoBtns.length; b++) {
      (function (btn) {
        if (btn.getAttribute('data-wg-bound')) return;
        btn.setAttribute('data-wg-bound', '1');
        btn.addEventListener('click', function () {
          var open = root.classList.toggle('cotw-show-info');
          btn.classList.toggle('wg-active', open);
          playSfx('tap');
          if (open) triggerGlobeRender();
        });
      })(infoBtns[b]);
    }

    // Typing Engine
    var ansEl = root.querySelector('#wg-ans-data');
    if (!ansEl) return;
    var alts = (ansEl.textContent || '').split('|').map(function (x) { return x.trim(); }).filter(Boolean);
    var nalts = alts.map(norm).filter(Boolean);
    var key = nalts.join('|');
    var isBack = !!root.querySelector('#wg-back-anchor');

    if (!isBack) {
      var inp = root.querySelector('#wg-input');
      var hintBtn = root.querySelector('#wg-hint-btn');
      var metaEl = root.querySelector('#wg-type-meta');
      if (!inp || inp.getAttribute('data-wg-ready')) return;
      inp.setAttribute('data-wg-ready', '1');

      if (get('wgKey') !== key || get('wgDone') === '1') {
        set('wgKey', key);
        set('wgTyped', '');
        set('wgHints', '0');
        set('wgDone', '0');
      } else {
        inp.value = get('wgTyped') || '';
      }

      function updateStatus() {
        var v = norm(inp.value);
        inp.classList.remove('wg-ok', 'wg-bad');
        if (!v) return;
        var exact = nalts.indexOf(v) >= 0;
        var prefix = nalts.some(function (a) { return a.indexOf(v) === 0; });
        if (exact) inp.classList.add('wg-ok');
        else if (!prefix) inp.classList.add('wg-bad');
      }

      function giveHint() {
        var raw = inp.value, v = norm(raw), cyr = hasCyrillic(raw);
        var pool = [];
        for (var i = 0; i < alts.length; i++) {
          if (cyr ? hasCyrillic(alts[i]) : !hasCyrillic(alts[i])) pool.push(alts[i]);
        }
        if (!pool.length) pool = alts;
        var tgt = pool[0] || '';
        for (var i = 0; i < pool.length; i++) {
          if (v && norm(pool[i]).indexOf(v) === 0) { tgt = pool[i]; break; }
        }
        var nt = norm(tgt), n = 0;
        while (n < v.length && n < nt.length && v[n] === nt[n]) n++;
        var nextLen = Math.min(nt.length, n + 1);
        while (nextLen < nt.length && nt[nextLen - 1] === ' ') nextLen++;
        inp.value = nt.slice(0, nextLen);
        set('wgTyped', inp.value);
        var h = parseInt(get('wgHints') || '0', 10) + 1;
        set('wgHints', h);
        if (metaEl) metaEl.textContent = T('lbl_hints','Hints') + ': ' + h;
        playSfx('hint'); vibe('hint');
        updateStatus();
        inp.focus();
      }

      inp.addEventListener('input', function () {
        set('wgTyped', inp.value);
        updateStatus();
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          set('wgTyped', inp.value);
          inp.blur();
          triggerFlip();
        } else if (e.key === 'Tab') {
          e.preventDefault();
          giveHint();
        }
      });
      if (hintBtn) hintBtn.addEventListener('click', function (e) { e.preventDefault(); giveHint(); });
      updateStatus();
    } else {
      var anchor = root.querySelector('#wg-back-anchor');
      if (!anchor || root.querySelector('.wg-result')) return;
      if (!isTypingEnabled()) return;
      var typed = get('wgKey') === key ? (get('wgTyped') || '') : '';
      var nt = norm(typed);
      var hints = parseInt(get('wgHints') || '0', 10);
      var note = hints ? '<div class="wg-result-note">' + esc(T('hints_used','Hints used')) + ': ' + hints + '</div>' : '';
      var el = document.createElement('div');
      var passed = false;

      if (!nt) {
        el.className = 'wg-result skip';
        el.innerHTML = '<div class="orb-res-row">' + ic('x') + '<span>' + esc(T('type_no_input','No input — Expected')) + ': <b>' + esc(alts[0] || '') + '</b></span></div>' + note;
      } else if (nalts.indexOf(nt) >= 0) {
        passed = true;
        el.className = 'wg-result ok';
        el.innerHTML = '<div class="orb-res-row">' + ic('check') + '<span>' + esc(T('type_exact','Exact match')) + ': <b>' + esc(typed.trim()) + '</b></span></div>' + note;
      } else {
        var typedCyr = hasCyrillic(nt), candIdx = [];
        for (var i = 0; i < nalts.length; i++) {
          if (hasCyrillic(nalts[i]) === typedCyr) candIdx.push(i);
        }
        if (!candIdx.length) {
          for (var i = 0; i < nalts.length; i++) candIdx.push(i);
        }
        var bestIdx = candIdx[0], bestDist = 9999;
        for (var k = 0; k < candIdx.length; k++) {
          var idx = candIdx[k], dist = levenshtein(nt, nalts[idx]);
          if (dist < bestDist) { bestDist = dist; bestIdx = idx; }
        }
        var targetNorm = nalts[bestIdx];
        var allowedTypos = targetNorm.length >= 12 ? 2 : (targetNorm.length >= 5 ? 1 : 0);
        var d = diff(nt, targetNorm);

        if (allowedTypos > 0 && bestDist <= allowedTypos) {
          passed = true;
          el.className = 'wg-result warn';
          el.innerHTML = '<div class="orb-res-row">' + ic('check') + '<span>' + esc(T('type_almost','Almost! (minor typo)')) + '</span></div>' + note +
            '<div class="wg-diff"><span class="l">' + d[0] +
            '</span><span class="ar">↓ ' + esc(T('type_expected','expected')) + '</span><span class="l">' + d[1] + '</span></div>';
        } else {
          el.className = 'wg-result no';
          el.innerHTML = '<div class="orb-res-row">' + ic('x') + '<span>' + esc(T('type_wrong','Not a match')) + '</span></div>' + note +
            '<div class="wg-diff"><span class="l">' + d[0] +
            '</span><span class="ar">↓ ' + esc(T('type_expected','expected')) + '</span><span class="l">' + d[1] + '</span></div>';
        }
      }
      anchor.parentNode.insertBefore(el, anchor.nextSibling);
      if (get('wgDone') !== '1') {
        playSfx(passed ? 'hit' : 'miss');
        vibe(passed ? 'hit' : 'miss');
        recordOutcome(root, passed && hints <= 1);
      }
      set('wgDone', '1');
    }
  }

  window.wgInit = initCard;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCard, { once: true });
  } else {
    initCard();
  }
  if (Array.isArray(window.onShownHook)) {
    window.onShownHook.push(initCard);
  }
})();
