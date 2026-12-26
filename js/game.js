/* Spielablauf, Fortschritt und Oberfläche */
(() => {
  const { MOTIFS, NIGHT, ITEMS, BADGES, face, sfx } = WW;
  const $ = id => document.getElementById(id);
  const KEY = 'winterwald.v1';
  // Herzen gibt es nach Zügen pro Paar: q[0] für drei, q[1] für zwei
  const SIZES = [
    { name: 'Klein', pairs: 6, q: [1.7, 2.4], bonus: 0, balls: 1 },
    { name: 'Mittel', pairs: 10, q: [1.7, 2.4], bonus: 0, balls: 1 },
    { name: 'Groß', pairs: 15, q: [1.7, 2.4], bonus: 0, balls: 1 },
    { name: 'Sturm', pairs: 18, q: [2.3, 3.3], bonus: 8, balls: 2, storm: true }
  ];
  const size = p => SIZES.find(s => s.pairs === p);
  const RANKS = [[25, 'Herzensmotiv'], [10, 'Vertraut'], [1, 'Entdeckt']];
  const svg = id => `<svg viewBox="0 0 100 100" aria-hidden="true">${WW.art(id)}</svg>`;
  const byId = Object.fromEntries([...MOTIFS, ...NIGHT].map(m => [m.id, m]));

  const fresh = () => ({ flakes: 0, found: {}, rounds: 0, day: '', name: '', sound: true, seen: 0, round: null, badges: {}, stats: null, night: false, rose: false, player: null, eggs: {} });
  const freshStats = () => ({ pairs: 0, moves: 0, hits: 0, ms: 0, hearts: 0, streak: 0, balls: 0, polly: 0, solo: 0, days: 0, nights: 0, doves: 0, fridays: 0, by: {} });
  let S = fresh();
  try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY))); } catch { /* neuer Spielstand */ }
  if (S.round && !(Array.isArray(S.round.cards) && S.round.cards.every(c => byId[c.m]) && size(S.round.pairs))) S.round = null;
  // Spielstände aus 0.1.0 kennen keine Statistik: übernehmen, was sich ableiten lässt
  S.stats = Object.assign(freshStats(), S.stats || { pairs: Object.values(S.found).reduce((a, b) => a + b, 0), days: S.rounds ? 1 : 0 });
  // player: null heißt noch nicht gefragt, '' heißt ohne Namen
  // rose: Der Eingang zur Mitternacht ist gefunden. Vorher verrät nichts, dass es sie gibt.
  if (S.night || S.stats.nights) S.rose = true;
  if (S.round && S.round.helped === undefined) S.round.helped = true;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* privater Modus */ } };
  WW.soundOn = () => S.sound;

  const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const xmas = () => { const d = new Date(); return d.getMonth() === 11 && d.getDate() >= 24 && d.getDate() <= 26; };
  const friday = () => new Date().getDay() === 5;
  const unlocked = () => ITEMS.filter(i => S.flakes >= i.at).length;
  const polly = () => S.name || 'Papagei';
  // „Annas Album“, „Max’ Album“ oder einfach „Album“
  const mine = what => S.player ? `${S.player}${/[sßxz]$/i.test(S.player) ? '’' : 's'} ${what}` : what;
  const call = text => S.player ? `${text}, ${S.player}` : text;
  const flakesText = n => n === 1 ? '1 Schneeflocke' : `${n} Schneeflocken`;

  /* ---------- Abend oder Mitternacht ---------- */
  function paintMode() {
    WW.night = S.night; WW.found = S.rose;
    $('moon').hidden = !S.rose;
    const root = document.documentElement;
    root.dataset.mode = S.night ? 'nacht' : 'abend';
    root.style.setProperty('--knit', S.night ? WW.knit('#1b1226', '#07040b', '#a06ad8', WW.NIGHT_KNIT, '#2a949f') : WW.knit('#b3203a', '#8a142b', '#fff4ee'));
    document.querySelector('meta[name=theme-color]').content = S.night ? '#0d0718' : '#1d3261';
    $('moon').setAttribute('aria-label', S.night ? 'Zurück zum Abend' : 'Mitternacht');
    $('moon').innerHTML = S.night
      ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.500"/><path d="M12 2.500V4.500M12 19.500V21.500M2.500 12H4.500M19.500 12H21.500M5.300 5.300L6.700 6.700M17.300 17.300L18.700 18.700M18.700 5.300L17.300 6.700M6.700 17.300L5.300 18.700"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4A8.500 8.500 0 1 0 20 14.500Z"/></svg>';
    for (const id of ['pollypic', 'namepic', 'playerpic']) $(id).innerHTML = svg('graupapagei');
  }
  const toggleMode = () => {
    const first = !S.rose;
    S.rose = true;
    S.night = !S.night;
    save();
    const go = () => { paintMode(); renderHome(); };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(go); else go();
    WW.night = S.night;
    if (S.night) sfx.bell(); else sfx.pair();
    if (first) toast('Du hast die schwarze Rose gefunden. 6 neue Motive warten um Mitternacht.', 5500);
  };
  $('moon').onclick = toggleMode;
  $('winsign').innerHTML = WW.sign('#a06ad8', '#2a949f', '#2a949f', '#8f1531');

  let toastTimer = 0;
  const toast = (text, ms = 3500) => {
    clearTimeout(toastTimer);
    $('toast').textContent = text; $('toast').classList.add('on');
    toastTimer = setTimeout(() => $('toast').classList.remove('on'), ms);
  };
  // Vergibt neu erreichte Abzeichen und liefert ihre Namen
  const award = () => {
    const got = BADGES.filter(b => !S.badges[b.id] && b.have(S) >= b.goal);
    got.forEach(b => { S.badges[b.id] = today(); });
    if (got.length) save();
    return got.map(b => b.name);
  };

  /* ---------- Wechsel zwischen den Ansichten ---------- */
  const show = id => {
    for (const s of ['home', 'game', 'album']) $(s).hidden = s !== id;
    $('snow').hidden = id === 'album';
    if (id === 'home') renderHome();
    if (id === 'album') renderAlbum();
  };

  /* ---------- Startbild ---------- */
  const fitScene = () => {
    const p = $('pan'), w = Math.max(p.clientWidth, p.clientHeight * 16 / 9);
    $('scene').setAttribute('width', w);
    $('scene').setAttribute('height', w * 9 / 16);
  };
  const panTo = (x, smooth) => {
    const p = $('pan');
    p.scrollTo({ left: x / 1600 * $('scene').clientWidth - p.clientWidth / 2, behavior: smooth ? 'smooth' : 'auto' });
  };

  const homeX = () => S.night ? 845 : 690;

  function renderHome() {
    $('title').textContent = document.title = mine('Winterwald');
    const n = unlocked(), next = ITEMS[n], prev = n ? ITEMS[n - 1].at : 0;
    $('scene').innerHTML = WW.scene(S.flakes) + (S.name ? '' :
      '<g pointer-events="none"><path d="M480 590H610C622 590 622 632 610 632H590L596 648L568 632H480C468 632 468 590 480 590Z" fill="#fff"/><text x="545" y="618" text-anchor="middle" font-family="Mulish,sans-serif" font-weight="800" font-size="19" fill="#1c2747">Wie heiße ich?</text></g>');
    const egg = WW.eggFor(S.player);
    if (egg) $('scene').insertAdjacentHTML('beforeend', WW.eggArt(egg, S.eggs[egg.id]));
    if (egg?.pair && S.eggs[egg.id]) moveIn();
    $('next').innerHTML = next ? `Noch <b>${flakesText(next.at - S.flakes)}</b> bis: ${next.name}` : `Dein Winterwald ist vollständig. <b>${flakesText(S.flakes)}</b> gesammelt`;
    $('barfill').style.width = next ? `${(S.flakes - prev) / (next.at - prev) * 100}%` : '100%';
    $('daily').textContent = (xmas() ? `${call('Frohe Weihnachten')}! ` : '') + (friday() ? 'Freitags verliebt: Heute zählt jede Runde doppelt.' : S.day !== today() ? 'Die erste Runde heute zählt doppelt.' : '');
    $('resume').hidden = !S.round;
    $('toAlbum').textContent = 'Album, Abzeichen, Statistik';
    fitScene();
    if (n > S.seen) {
      for (let i = S.seen; i < n; i++) document.querySelector(`[data-item="${i}"]`).classList.add('fresh');
      panTo(ITEMS[n - 1].x);
      S.seen = n;
      save();
    } else panTo(homeX());
  }

  $('sizes').innerHTML = SIZES.map(s => `<button type="button" data-p="${s.pairs}"><b>${s.name}</b><span>${s.pairs} Paare</span></button>`).join('');
  $('sizes').onclick = e => { const b = e.target.closest('button'); if (b) start(+b.dataset.p); };
  $('resume').onclick = () => openRound();
  $('toAlbum').onclick = () => show('album');
  $('albumBack').onclick = () => show('home');

  const greet = () => {
    const b = document.querySelector('.pollybird');
    b.classList.remove('hop'); void b.getBoundingClientRect(); b.classList.add('hop');
    sfx.chirp();
    if (!S.name) return askName();
    const egg = WW.eggFor(S.player);
    if (egg) toast(`${polly()}: „${S.eggs[egg.id] ? egg.says[said++ % egg.says.length] : egg.hint}“`, 5000);
  };
  let said = 0;
  const moveIn = () => { document.querySelector('.pollybird').innerHTML = WW.eggPair(); };
  // Der zweite Papagei schüttelt den Schnee ab und fliegt ans Fenster
  function flyHome(egg) {
    const g = document.querySelector('.egg'), pic = g.querySelector('.eggpic');
    const land = () => {
      if (!g.isConnected) return; // inzwischen neu gezeichnet, dann sitzt er schon dort
      g.remove(); moveIn();
      const b = document.querySelector('.pollybird');
      b.classList.remove('hop'); void b.getBoundingClientRect(); b.classList.add('hop');
      WW.burst(b, true, 24); sfx.pair();
    };
    WW.burst(g, false, 18);
    g.querySelector(':scope > path')?.remove();
    g.style.pointerEvents = 'none';
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) { panTo(430); return land(); }
    setTimeout(() => { if (g.isConnected) panTo(430, true); }, 750);
    const dx = 612 - egg.x, dy = 640 - egg.y;
    pic.animate([{ transform: 'none' }, { transform: 'translate(0px,-14px)', offset: 0.15 }, { transform: 'none', offset: 0.3 },
      { transform: `translate(${dx * 0.5}px,${dy - 130}px)`, offset: 0.68 }, { transform: `translate(${dx}px,${dy}px)` }], { duration: 2000, easing: 'ease-in-out', fill: 'forwards' });
    setTimeout(land, 2000);
  }
  // Persönlicher Fund: beim ersten Mal gibt es das Abzeichen, danach nur noch Freude
  const touchEgg = () => {
    const egg = WW.eggFor(S.player), first = !S.eggs[egg.id];
    if (first) {
      S.eggs[egg.id] = today(); save();
      const medals = award();
      if (!egg.pair) document.querySelector('.egg').outerHTML = WW.eggArt(egg, true);
      toast(`${egg.found} Neues Abzeichen: ${medals.join(', ')}.`, 6500);
    }
    if (egg.pair) { sfx[egg.sound](); return flyHome(egg); }
    const g = document.querySelector('.egg'), pic = g.querySelector('.eggpic');
    pic.classList.remove('hop'); void pic.getBoundingClientRect(); pic.classList.add('hop');
    WW.burst(g, true, first ? 24 : 10);
    sfx[egg.sound]();
  };
  $('scene').addEventListener('click', e => {
    if (e.target.closest('.polly')) return greet();
    if (e.target.closest('.egg')) return touchEgg();
    if (e.target.closest('.secret') || (S.rose && e.target.closest('.moon'))) return toggleMode();
    const it = e.target.closest('.item');
    if (it) { WW.burst(it, true, 10); sfx.chirp(); }
  });
  $('scene').addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.polly')) { e.preventDefault(); greet(); }
  });

  // Mit der Maus lässt sich die Landschaft ziehen, Touch scrollt nativ
  let drag = null;
  $('pan').addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') drag = { x: e.clientX, l: $('pan').scrollLeft }; });
  addEventListener('pointermove', e => { if (drag) $('pan').scrollLeft = drag.l - (e.clientX - drag.x); });
  addEventListener('pointerup', () => { drag = null; });

  /* ---------- Papagei benennen ---------- */
  function askName() { $('nameinput').value = S.name; $('namedlg').returnValue = ''; $('namedlg').showModal(); }
  $('namecancel').onclick = () => $('namedlg').close('');
  $('namedlg').addEventListener('close', () => {
    if ($('namedlg').returnValue !== 'ok') return;
    S.name = $('nameinput').value.trim();
    save();
    if (!$('home').hidden) renderHome();
    if (!$('album').hidden) renderAlbum();
  });

  /* ---------- Name der spielenden Person ---------- */
  function askPlayer() { $('playerinput').value = S.player || ''; $('playerdlg').returnValue = ''; $('playerdlg').showModal(); }
  const setPlayer = name => { S.player = name; save(); renderHome(); if (!$('album').hidden) renderAlbum(); };
  $('playercancel').onclick = () => { $('playerdlg').close(''); setPlayer(''); };
  $('playerdlg').addEventListener('close', () => { if ($('playerdlg').returnValue === 'ok') setPlayer($('playerinput').value.trim()); });
  $('toPlayer').onclick = askPlayer;

  /* ---------- Ton ---------- */
  const paintSound = () => document.querySelectorAll('.snd').forEach(b => {
    b.setAttribute('aria-label', S.sound ? 'Ton ausschalten' : 'Ton einschalten');
    b.innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9.500V14.500H8L13 19V5L8 9.500Z"/><path d="${S.sound ? 'M16.500 9Q18.500 12 16.500 15M19 6.500Q22.500 12 19 17.500' : 'M17 9.500L22 14.500M22 9.500L17 14.500'}"/></svg>`;
  });
  document.querySelectorAll('.snd').forEach(b => { b.onclick = () => { S.sound = !S.sound; save(); paintSound(); sfx.pair(); }; });
  paintSound();

  /* ---------- Runde ---------- */
  let R = null, open = [], peeking = new Set(), timer = 0, aiming = false, busy = false, token = 0, lastTap = 0, calm = 0, wind = 0;

  const shuffle = a => {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // Selten gefundene Motive kommen etwas öfter dran
  const pick = n => (S.night ? [...MOTIFS, ...NIGHT] : MOTIFS)
    .map(m => ({ m, k: Math.random() * (S.found[m.id] ? 1 : 1.6) + (m.night ? 0.35 : 0) + (m.id === 'graupapagei' && !S.rounds ? 9 : 0) }))
    .sort((a, b) => b.k - a.k).slice(0, n).map(x => x.m.id);

  function start(pairs) {
    const ids = pick(pairs);
    S.round = { pairs, moves: 0, streak: 0, balls: size(pairs).balls, polly: 1, ms: 0, helped: false, night: S.night, cards: shuffle([...ids, ...ids]).map(m => ({ m, done: false })) };
    save();
    openRound();
    if (size(pairs).storm) toast('Der Wind vertauscht verdeckte Karten. Schau genau hin!', 5000);
  }

  function openRound() {
    token++;
    clearTimeout(timer);
    R = S.round; open = []; peeking.clear(); busy = false; wind = 0; setAim(false);
    show('game');
    $('board').innerHTML = R.cards.map((c, i) => `<button type="button" class="card${c.done ? ' open done' : ''}" data-i="${i}"><span class="in"><span class="b"></span><span class="f"></span></span></button>`).join('');
    R.cards.forEach((c, i) => paint(i));
    fitBoard();
    hud();
  }

  const el = i => $('board').children[i];
  const isUp = i => R.cards[i].done || open.includes(i) || peeking.has(i);
  function paint(i) {
    const e = el(i), up = isUp(i), f = e.querySelector('.f');
    // Das Motiv steht erst im DOM, wenn die Karte offen ist
    if (up && !f.firstChild) f.innerHTML = face(byId[R.cards[i].m]);
    e.classList.toggle('open', up);
    e.setAttribute('aria-label', `Karte ${i + 1}, ${up ? byId[R.cards[i].m].name : 'verdeckt'}`);
  }

  function fitBoard() {
    if (!R || $('game').hidden) return;
    const n = R.cards.length, w = Math.min($('field').clientWidth - 20, 1000), h = $('field').clientHeight - 14;
    let best = { s: 0 };
    for (let c = 3; c <= 10; c++) {
      if (n % c) continue;
      const r = n / c, gap = Math.max(6, Math.min(w, h) * 0.018);
      const s = Math.floor(Math.min((w - gap * (c - 1)) / c, (h - gap * (r - 1)) / r, 170));
      if (s > best.s) best = { s, c, gap };
    }
    const st = $('board').style;
    st.setProperty('--s', best.s + 'px'); st.setProperty('--gap', best.gap + 'px');
    st.gridTemplateColumns = `repeat(${best.c}, ${best.s}px)`;
    R.cols = best.c;
  }

  function hud() {
    const done = R.cards.filter(c => c.done).length / 2;
    $('status').textContent = `${done} von ${R.pairs} Paaren, ${R.moves} ${R.moves === 1 ? 'Zug' : 'Züge'}`;
    $('pollytxt').textContent = R.polly ? `${polly()} fragen` : `${polly()} ruht sich aus`;
    $('polly').disabled = !R.polly;
    $('balltxt').textContent = aiming ? 'Wohin werfen?' : R.balls ? `Ball werfen (${R.balls})` : 'Neuer Ball nach 2 Paaren in Folge';
    $('ball').disabled = !R.balls;
  }
  function setAim(v) { aiming = v; $('ball').setAttribute('aria-pressed', v); $('board').classList.toggle('aim', v); }

  const closeMiss = () => {
    clearTimeout(timer);
    if (open.length < 2) return;
    const o = open; open = []; o.forEach(paint);
    calm = performance.now();
  };

  $('board').onclick = e => {
    const b = e.target.closest('.card');
    if (!b || busy) return;
    const i = +b.dataset.i;
    lastTap = calm = performance.now();
    $('toast').classList.remove('on');
    if (aiming) return throwBall(i);
    if (R.cards[i].done || peeking.has(i)) return;
    if (open.length === 2) closeMiss();
    if (open.includes(i)) return;
    open.push(i); paint(i); sfx.flip();
    if (open.length === 2) check();
  };

  function check() {
    const [a, b] = open, id = R.cards[a].m;
    R.moves++; S.stats.moves++;
    if (id === R.cards[b].m) {
      open = [];
      R.cards[a].done = R.cards[b].done = true;
      S.found[id] = (S.found[id] || 0) + 1;
      S.stats.pairs++; S.stats.hits++;
      if (R.night && id === 'turteltauben') S.stats.doves++;
      if (++R.streak % 2 === 0) R.balls++;
      S.stats.streak = Math.max(S.stats.streak, R.streak);
      const t = token, end = R.cards.every(c => c.done);
      setTimeout(() => {
        if (t !== token) return;
        for (const i of [a, b]) { el(i).classList.add('done'); WW.burst(el(i)); }
        sfx.pair();
      }, 330);
      if (end) finish();
    } else {
      R.streak = 0;
      timer = setTimeout(closeMiss, 1100);
    }
    save();
    hud();
  }

  // Karten kurz zeigen, ohne dass es als Zug zählt
  function peek(list, ms) {
    const t = token;
    busy = true;
    list.forEach(i => { peeking.add(i); paint(i); });
    setTimeout(() => {
      if (t !== token) return;
      busy = false; peeking.clear(); list.forEach(paint);
      calm = performance.now();
    }, ms);
  }

  /* ---------- Sturm: der Wind vertauscht zwei verdeckte Karten ---------- */
  WW.wind = { every: 8000, blow };
  function blow() {
    const pool = shuffle(R.cards.map((c, i) => i).filter(i => !isUp(i)));
    const a = pool[0], b = pool.find(i => R.cards[i].m !== R.cards[a].m);
    if (pool.length < 4 || b === undefined) return;
    const t = token, pos = [a, b].map(i => el(i).getBoundingClientRect());
    [R.cards[a], R.cards[b]] = [R.cards[b], R.cards[a]];
    save(); sfx.wind();
    busy = true;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    [[a, 0], [b, 1]].forEach(([i, k]) => {
      const e = el(i), dx = pos[1 - k].x - pos[k].x, dy = pos[1 - k].y - pos[k].y;
      e.querySelector('.f').innerHTML = '';
      e.classList.add('blown');
      if (!still) e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx / 2}px,${dy / 2}px) scale(1.12)` }, { transform: 'none' }], { duration: 1000, easing: 'ease-in-out' });
    });
    setTimeout(() => {
      if (t !== token) return;
      [a, b].forEach(i => el(i).classList.remove('blown'));
      busy = false; calm = performance.now();
    }, 1050);
  }

  // Taktgeber für Spielzeit und Wind, ruht bei verstecktem Tab und in Dialogen
  let lastTick = performance.now();
  setInterval(() => {
    const now = performance.now(), dt = Math.min(now - lastTick, 500);
    lastTick = now;
    if (!S.round || $('game').hidden || document.hidden || !lastTap || now - lastTap > 60000) return;
    R.ms = (R.ms || 0) + dt; S.stats.ms += dt;
    if (!size(R.pairs).storm || !R.moves) return;
    wind += dt;
    if (wind >= WW.wind.every && !busy && !aiming && open.length < 2 && now - calm > 700) { wind = 0; blow(); }
  }, 250);

  $('ball').onclick = () => { if (busy) return; closeMiss(); setAim(!aiming); hud(); };
  function throwBall(i) {
    const c = R.cols, x = i % c, list = [i];
    if (x > 0) list.push(i - 1);
    if (x < c - 1) list.push(i + 1);
    if (i - c >= 0) list.push(i - c);
    if (i + c < R.cards.length) list.push(i + c);
    const hidden = list.filter(k => !isUp(k));
    if (!hidden.length) return;
    R.balls--; R.helped = true; S.stats.balls++; lastTap = performance.now(); setAim(false); save(); hud();
    const r = el(i).getBoundingClientRect(), f = $('field').getBoundingClientRect(), s = document.createElement('div');
    s.className = 'splat';
    s.style.cssText = `left:${r.x - f.x + r.width / 2}px;top:${r.y - f.y + r.height / 2}px;width:${r.width * 1.7}px`;
    s.innerHTML = '<svg viewBox="0 0 100 100"><path d="M50 14C58 4 66 16 66 24C78 14 90 24 80 36C96 38 96 54 82 56C94 70 82 82 70 76C70 92 54 98 50 82C42 96 28 90 32 76C18 84 8 70 20 58C4 54 6 38 20 38C10 22 24 14 34 26C34 12 44 6 50 14Z" fill="#fff"/></svg>';
    $('field').append(s);
    setTimeout(() => s.remove(), 750);
    sfx.ball(); WW.burst(el(i), false, 24);
    peek(hidden, 1900);
  }

  $('polly').onclick = () => {
    if (busy) return;
    closeMiss(); setAim(false);
    const left = R.cards.map((c, i) => i).filter(i => !R.cards[i].done && !open.includes(i));
    if (!left.length) return;
    const a = open.length ? open[0] : left[Math.floor(Math.random() * left.length)];
    const b = left.find(i => i !== a && R.cards[i].m === R.cards[a].m);
    const list = open.length ? [b] : [a, b];
    R.polly--; R.helped = true; S.stats.polly++; lastTap = performance.now(); save(); hud(); sfx.chirp();
    list.forEach(i => { el(i).classList.add('hint'); setTimeout(() => el(i)?.classList.remove('hint'), 1100); });
    peek(list, 1700);
  };

  function finish() {
    const cfg = size(R.pairs), q = R.moves / R.pairs, stars = q <= cfg.q[0] ? 3 : q <= cfg.q[1] ? 2 : 1, first = S.day !== today(), twice = first || friday();
    const gain = (R.pairs + (stars - 1) * 2 + cfg.bonus) * (twice ? 2 : 1), before = unlocked(), pairs = R.pairs, t = token;
    const st = S.stats, by = st.by[pairs] = st.by[pairs] || { n: 0, best: 0, ms: 0 };
    const record = by.n > 0 && R.moves < by.best;
    by.n++;
    if (!by.best || R.moves < by.best) by.best = R.moves;
    if (R.ms && (!by.ms || R.ms < by.ms)) by.ms = R.ms;
    if (stars === 3) st.hearts++;
    if (first) st.days++;
    if (R.night) st.nights++;
    if (friday()) st.fridays++;
    if (pairs >= 15 && !R.helped) st.solo++;
    S.flakes += gain; S.day = today(); S.rounds++; S.round = null;
    const news = ITEMS.slice(before, unlocked()).map(i => i.name);
    save();
    const medals = award();
    busy = true;
    $('winbest').textContent = record ? `Neuer Bestwert: ${R.moves} Züge` : '';
    $('wintitle').textContent = ['Schön gemacht', call('Wunderbar'), call('Zauberhaft')][stars - 1];
    $('winstars').innerHTML = [1, 2, 3].map(n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C1 13 3 4 8 4C10 4 12 6 12 7.500C12 6 14 4 16 4C21 4 23 13 12 21Z" fill="${n <= stars ? '#d62f4b' : 'var(--eis)'}"/></svg>`).join('');
    $('winstars').setAttribute('role', 'img');
    $('winstars').setAttribute('aria-label', `${stars} von 3 Herzen`);
    $('winflakes').textContent = `${flakesText(gain)} gesammelt${twice ? ', heute doppelt' : ''}`;
    $('winnew').textContent = [news.length && `Neu im Winterwald: ${news.join(' und ')}.`, medals.length && `${medals.length > 1 ? 'Neue Abzeichen' : 'Neues Abzeichen'}: ${medals.join(', ')}.`].filter(Boolean).join(' ');
    $('look').textContent = news.length ? 'Im Winterwald ansehen' : 'Zum Winterwald';
    $('again').onclick = () => { $('win').close(); start(pairs); };
    setTimeout(() => { if (t === token) { sfx.win(); $('win').showModal(); } }, 1300);
  }
  $('look').onclick = () => $('win').close();
  $('win').addEventListener('close', () => { if (!S.round) leave(); });
  function leave() { token++; clearTimeout(timer); show('home'); }
  $('quit').onclick = leave;
  $('ballpic').innerHTML = svg('schneebaelle');

  /* ---------- Album, Abzeichen, Statistik ---------- */
  let tab = 'album';
  const TABS = { album: 'Album', badges: 'Abzeichen', stats: 'Statistik' };
  $('tabs').onclick = e => { const b = e.target.closest('button'); if (b) { tab = b.id.slice(4); renderAlbum(); document.querySelector('.albumscroll').scrollTop = 0; } };
  const clock = ms => { const s = Math.round(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min`; };
  const span = ms => { const m = Math.floor(ms / 60000); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };

  function renderBadges() {
    const list = BADGES.filter(b => b.egg ? S.badges[b.id] : S.rose || !b.secret), n = list.filter(b => S.badges[b.id]).length;
    $('badgeinfo').textContent = `${n} von ${list.length} Abzeichen verdient`;
    $('badgegrid').innerHTML = list.map(b => {
      const got = S.badges[b.id], have = Math.min(b.have(S), b.goal);
      const state = got ? `Verdient am ${got.split('-').reverse().join('.')}` : `<div class="bar"><i style="width:${have / b.goal * 100}%"></i></div>${have} von ${b.goal}`;
      return `<div class="badge${got ? ' got' : ''}"><div class="medal">${svg(b.art)}</div><div><b>${b.name}</b>${b.how}<br>${state}</div></div>`;
    }).join('');
  }

  function renderStats() {
    const t = S.stats, sum = Object.values(t.by).reduce((a, b) => a + b.n, 0);
    $('statlist').innerHTML = [
      ['Runden', S.rounds], ['Gefundene Paare', t.pairs], ['Spielzeit', span(t.ms)], ['Trefferquote', t.moves ? `${Math.round(t.hits / t.moves * 100)} %` : '–'],
      ['Längste Serie', t.streak], ['Runden mit 3 Herzen', t.hearts], ['Spieltage', t.days], ...(S.rose ? [['Mitternachtsrunden', t.nights]] : []), ['Schneebälle geworfen', t.balls], ['Papagei gefragt', t.polly]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('bests').innerHTML = SIZES.map(s => { const b = t.by[s.pairs]; return `<div><b>${s.name}</b><span>${b ? `${b.best} Züge` : 'Noch offen'}</span><span>${b && b.ms ? clock(b.ms) : ''}</span></div>`; }).join('');
    $('statnote').textContent = sum < S.rounds ? 'Bestwerte, Spielzeit und Trefferquote zählen erst seit dem Update.' : '';
  }

  function renderAlbum() {
    $('albumtitle').textContent = mine(TABS[tab]);
    $('toPlayer').textContent = S.player ? 'Deinen Namen ändern' : 'Deinen Namen eintragen';
    for (const k in TABS) { $(`tab-${k}`).setAttribute('aria-selected', k === tab); $(`page-${k}`).hidden = k !== tab; }
    renderBadges(); renderStats();
    $('albuminfo').textContent = `${S.rounds} ${S.rounds === 1 ? 'Runde' : 'Runden'} gespielt, ${flakesText(S.flakes)} gesammelt. Ab 10 Paaren wird der Rahmen golden, ab 25 ist es ein Herzensmotiv.`;
    const cell = m => {
      const n = S.found[m.id] || 0, k = RANKS.findIndex(r => n >= r[0]), parrot = m.id === 'graupapagei' && n;
      const body = `<div class="img">${n ? face(m) : ''}</div><b>${n ? m.name : 'Noch verborgen'}</b>${n ? `${RANKS[k][1]}<br>${n}-mal` : ''}`;
      return parrot ? `<button type="button" id="rename" class="motif r${3 - k}">${body}<br><u></u></button>` : `<div class="motif r${n ? 3 - k : 0}">${body}</div>`;
    };
    $('albumgrid').innerHTML = MOTIFS.map(cell).join('');
    $('nighthead').hidden = $('nightgrid').hidden = !S.rose;
    $('nightgrid').innerHTML = NIGHT.map(cell).join('');
    if ($('rename')) { $('rename').querySelector('u').textContent = S.name ? `Heißt ${S.name}` : 'Namen geben'; $('rename').onclick = askName; }
    $('itemlist').innerHTML = ITEMS.map(i => { const y = S.flakes >= i.at; return `<li class="${y ? 'yes' : 'no'}"><span>${i.name}</span><span>${y ? 'da' : `ab ${i.at}`}</span></li>`; }).join('');
  }

  addEventListener('resize', () => {
    if (!$('home').hidden) { fitScene(); panTo(homeX()); }
    fitBoard();
  });
  // Online trägt die Seite eine Version (tools/veroeffentlichen.sh). Gibt es eine neue, lädt das Startbild neu, nie mitten im Spiel.
  const version = document.documentElement.dataset.version;
  let checked = 0, latest = version;
  const idle = () => !$('home').hidden && !document.querySelector('dialog[open]');
  async function update() {
    if (!version || document.hidden || !idle()) return;
    if (latest === version && Date.now() - checked > 60000) {
      checked = Date.now();
      try {
        const r = await fetch('version.txt', { cache: 'no-store' });
        if (r.ok) latest = (await r.text()).trim() || version;
      } catch { /* offline */ }
    }
    if (latest === version || !idle()) return;
    try {
      if (sessionStorage.getItem('winterwald.reload') === latest) return; // nur ein Versuch je Version
      sessionStorage.setItem('winterwald.reload', latest);
    } catch { return; }
    location.reload();
  }
  document.addEventListener('visibilitychange', update);
  addEventListener('pageshow', update);
  setInterval(update, 300000);

  paintMode();
  show('home');
  const early = award();
  if (early.length) toast(`Schon verdient: ${early.join(', ')}`, 5000);
  if (S.player === null) askPlayer();
})();
