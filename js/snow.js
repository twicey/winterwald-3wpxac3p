/* Schneefall über der ganzen Seite plus Funken-Herzen bei gefundenen Paaren */
(() => {
  const cv = document.getElementById('snow'), c = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, last = 0, flakes = [], bits = [];
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    cv.width = w * d; cv.height = h * d;
    c.setTransform(d, 0, 0, d, 0, 0);
    flakes = calm ? [] : Array.from({ length: Math.min(80, 30 + w / 22) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.4, p: Math.random() * 7 }));
  };
  const heart = (x, y, s) => {
    c.beginPath();
    c.moveTo(x, y + s);
    c.bezierCurveTo(x - s * 1.7, y - s * 0.2, x - s * 0.8, y - s * 1.4, x, y - s * 0.5);
    c.bezierCurveTo(x + s * 0.8, y - s * 1.4, x + s * 1.7, y - s * 0.2, x, y + s);
    c.fill();
  };
  // Verliert der Browser den Grafikspeicher (z. B. nach App-Wechsel), malt er die Fläche weiß
  // über die ganze Seite. Dann lieber ohne Schnee weiterspielen, bis sie wieder da ist.
  let lost = false;
  const setLost = v => { if (v === lost) return; lost = v; cv.style.visibility = v ? 'hidden' : ''; if (!v) size(); };
  cv.addEventListener('contextlost', () => setLost(true));
  cv.addEventListener('contextrestored', () => setLost(false));
  const tick = t => {
    if (c.isContextLost) setLost(c.isContextLost());
    if (lost) { requestAnimationFrame(tick); return; }
    const dt = Math.min((t - last) / 1000, 0.05);
    last = t;
    c.clearRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,.8)';
    for (const f of flakes) {
      f.y += (14 + f.r * 13) * dt;
      f.x += Math.sin(t / 1400 + f.p) * 10 * dt;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.fill();
    }
    bits = bits.filter(b => (b.life -= dt) > 0);
    for (const b of bits) {
      b.vy += 220 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      c.globalAlpha = Math.min(1, b.life * 2);
      c.fillStyle = b.c;
      if (b.heart) heart(b.x, b.y, b.r); else { c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); }
    }
    c.globalAlpha = 1;
    requestAnimationFrame(tick);
  };
  WW.burst = (el, hearts = true, n = 14) => {
    if (calm) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.3, v = 50 + Math.random() * 130;
      bits.push({ x: r.x + r.width / 2, y: r.y + r.height / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70, r: 3 + Math.random() * 4, life: 0.7 + Math.random() * 0.5, heart: hearts && i % 2 === 0, c: hearts && i % 2 === 0 ? (WW.night ? ['#c79bff', '#4fb8c4'] : ['#ff6d82', '#ffd27a'])[i % 4 / 2] : '#fff' });
    }
  };
  addEventListener('resize', size);
  size();
  requestAnimationFrame(tick);
})();
