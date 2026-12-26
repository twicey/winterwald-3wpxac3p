/* Leise Glöckchen über Web Audio, ohne Audiodateien */
(() => {
  let ctx;
  const note = (f, t = 0, d = 0.5, vol = 0.07, type = 'sine', to) => {
    if (!WW.soundOn || !WW.soundOn()) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + t;
      o.type = type;
      o.frequency.setValueAtTime(f, at);
      if (to) o.frequency.exponentialRampToValueAtTime(to, at + d);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, at + d);
      o.connect(g).connect(ctx.destination);
      o.start(at);
      o.stop(at + d + 0.05);
    } catch { /* ohne Ton weiterspielen */ }
  };
  // Mitternacht: a-Moll, etwas verstimmt und mit langem Nachhall
  const dark = (f, t, d = 1.1, vol = 0.05) => [1, 0.42, 0.18].forEach((v, i) => {
    note(f, t + i * 0.27, d, vol * v, 'triangle');
    note(f * 1.006, t + i * 0.27 + 0.02, d, vol * v * 0.7);
  });
  // Weicher Klavierton: Grundton mit schneller verklingenden Obertönen
  const piano = (f, t, d) => [[1, 0.075, 1], [2, 0.026, 0.6], [3, 0.011, 0.4], [4, 0.005, 0.25]].forEach(([k, v, l]) => note(f * k, t, d * l, v));
  let soloEnd = 0;
  WW.sfx = {
    // Zwölf Töne für die Fledermaus: e h fis gis, cis gis dis e, gis dis ais h. Läuft immer erst zu Ende.
    solo: () => {
      if (performance.now() < soloEnd) return;
      if (WW.soundOn()) soloEnd = performance.now() + 5000;
      [64, 71, 78, 80, 61, 68, 75, 76, 56, 63, 70, 71].forEach((m, i) => piano(440 * 2 ** ((m - 69) / 12), i * 0.34, i % 4 ? 1.8 : 2.6));
    },
    flip: () => note(WW.night ? 392 : 520, 0, 0.12, 0.03, 'triangle'),
    pair: () => WW.night ? [440, 523, 659].forEach((f, i) => dark(f, i * 0.11)) : [784, 1047, 1319].forEach((f, i) => note(f, i * 0.09, 0.9)),
    wind: () => note(190, 0, 1, 0.035, 'triangle', 420),
    ball: () => note(240, 0, 0.22, 0.09, 'triangle', 70),
    chirp: () => [0, 0.13, 0.3].forEach(t => note(1700, t, 0.1, 0.045, 'sine', 2500)),
    win: () => WW.night ? [220, 330, 440, 523, 494, 330, 440].forEach((f, i) => dark(f, i * 0.24, 1.6)) : [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => note(f, i * 0.15, 1.1)),
    riff: () => [110, 131, 165, 156, 131, 110].forEach((f, i) => { note(f, i * 0.2, 0.7, 0.05, 'sawtooth'); note(f * 1.5, i * 0.2, 0.7, 0.03, 'sawtooth'); }),
    quack: () => [0, 0.2].forEach(t => note(620, t, 0.15, 0.05, 'sawtooth', 330)),
    bell: () => [220, 554, 880].forEach((f, i) => dark(f / 2, i * 0.02, 2.6, 0.05 / (i + 1)))
  };
})();
