/* Persönliche Überraschungen: hängen am eingetragenen Namen, der hier nur als Prüfzahl steht. */
(() => {
  const { ART, KIT, BADGES } = WW;
  const { eye, heart } = KIT;

  Object.assign(ART, {
    // Hängt kopfüber, Aufhängung oben in der Mitte
    schlafmaus: `
      <path d="M44 4V16M56 4V16" stroke="#241639" stroke-width="4" stroke-linecap="round"/>
      <path d="M50 12C70 12 76 34 70 58C66 70 58 74 50 74C42 74 34 70 30 58C24 34 30 12 50 12Z" fill="#3a2759"/>
      <path d="M36 80L30 98L46 88ZM64 80L70 98L54 88Z" fill="#4c3570"/><circle cx="50" cy="73" r="18" fill="#6b4f98"/>
      <path d="M39 73Q43 69 47 73M53 73Q57 69 61 73M46 64Q50 60 54 64" stroke="#1d1b26" stroke-width="2.400" fill="none" stroke-linecap="round"/>
      <path d="M48 14C26 14 20 40 34 62C46 52 50 34 48 14ZM52 14C74 14 80 40 66 62C54 52 50 34 52 14Z" fill="#241639"/>`,
    wachmaus: `
      <path d="M44 4V20M56 4V20" stroke="#241639" stroke-width="4" stroke-linecap="round"/>
      <path d="M42 28C28 14 12 16 -4 30C6 32 8 40 6 50C16 44 24 48 26 58C32 50 38 48 44 52ZM58 28C72 14 88 16 104 30C94 32 92 40 94 50C84 44 76 48 74 58C68 50 62 48 56 52Z" fill="#241639"/>
      <ellipse cx="50" cy="38" rx="14" ry="24" fill="#4c3570"/>${heart(50, 36, 0.55, '#d62f4b')}
      <path d="M36 80L30 98L46 88ZM64 80L70 98L54 88Z" fill="#4c3570"/><circle cx="50" cy="73" r="18" fill="#6b4f98"/>
      ${eye(43, 74, 4.6)}${eye(57, 74, 4.6)}<path d="M44 64Q50 59 56 64" stroke="#1d1b26" stroke-width="2.200" fill="none" stroke-linecap="round"/><circle cx="37" cy="67" r="3" fill="#c77fc4"/><circle cx="63" cy="67" r="3" fill="#c77fc4"/>`,
    gitarre: `
      <g transform="rotate(14 50 50)"><path d="M46 8H54V58H46Z" fill="#4b3350"/><path d="M44 -8L58 -4L55 10H45Z" fill="#17101f"/><path d="M43 -4H39M43 2H39M57 0H61M56 6H60" stroke="#cfc8e2" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 58C44 50 34 42 24 44C30 52 28 58 24 66C16 80 30 98 50 96C70 98 84 80 76 66C72 58 70 52 76 44C66 42 56 50 50 58Z" fill="#17101f"/>
      <path d="M50 63C45 56 38 50 31 49C35 57 33 62 29 69C23 80 34 92 50 91" stroke="#a06ad8" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      <path d="M42 68H58M42 76H58" stroke="#cfc8e2" stroke-width="4" stroke-linecap="round"/><path d="M41 86H59" stroke="#2a949f" stroke-width="4" stroke-linecap="round"/>
      <path d="M48 0V86M50 0V86M52 0V86" stroke="#efeaf9" stroke-width=".8"/><path d="M46 18H54M46 28H54M46 38H54M46 48H54" stroke="#cfc8e2" stroke-width="1.400"/></g>`,
    ente: `
      <path d="M12 62C16 58 22 60 28 62C38 56 52 58 60 56C52 50 48 42 50 32C53 18 72 14 82 24C90 33 87 46 80 52C92 64 88 90 62 92H38C18 92 8 78 12 62Z" fill="#fff" stroke="#b9c5e6" stroke-width="2.500" stroke-linejoin="round"/>
      <path d="M30 70C38 80 52 80 60 70" stroke="#b9c5e6" stroke-width="3.500" fill="none" stroke-linecap="round"/>
      <path d="M85 36C92 36 99 39 99 43C97 47 90 47 84 45Z" fill="#f29a2e"/>
      <path d="M58 30H88L86 39C84 43 77 43 75 38L73 34L70 38C68 43 60 43 59 38Z" fill="#17101f"/><path d="M62 33L66 33M78 33L82 33" stroke="#a87be0" stroke-width="2" stroke-linecap="round"/>
      <path d="M52 34C50 10 80 6 84 24" stroke="#6b3fa0" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="46" y="28" width="11" height="18" rx="5.500" fill="#2a949f"/>`
  });

  // Zwei schnäbelnde Papageien, um Mitternacht beide mit Kajal
  const pair = () => `<g transform="translate(-.5 32) scale(.58)">${WW.art('graupapagei')}</g><g transform="translate(100.5 32) scale(-.58 .58)">${WW.art('graupapagei')}</g>${heart(50, 20, 0.8, '#d62f4b')}`;
  ART.papageienpaar = pair();
  WW.eggPair = () => `<g class="pair" transform="translate(576 634) scale(.92)">${pair()}</g>`;

  // x, y, s: Lage und Größe in der Landschaft, hint: Hinweis vom Papagei vor dem Fund, says: danach
  // pair: zieht nach dem Fund zum Papagei ans Fenster
  const EGGS = [
    { id: 'partner', keys: [2328681685, 2395792161, 3979109686, 3625943609], x: 62, y: 612, s: 88, art: 'graupapagei', open: 'papageienpaar', sound: 'chirp', pair: true, nightSnow: '#c9b8ee', snow: 'M58 706C62 672 84 662 106 664C130 662 150 676 156 706C130 714 84 714 58 706Z',
      badge: ['Zwei Schnäbel, ein Herz', 'Den zweiten Papagei in der Tanne finden'], found: 'Liebe auf den ersten Pfiff! Der zweite Papagei zieht gleich mit ein.',
      hint: 'Links in der Tanne sitzt jemand mit rotem Schwanz. Stellst du uns vor?',
      says: ['Lecker Vogel …', 'Mhhhh … lecker', 'Wo wird …'] },
    { id: 'maus', keys: [3025502592, 602317728, 870759632, 3237960019, 66677174], x: 1470, y: 556, s: 84, art: 'schlafmaus', open: 'wachmaus', sound: 'solo',
      badge: ['Kopfüber', 'Die schlafende Fledermaus wecken'], found: 'Du hast die Fledermaus geweckt. Sie mag dich trotzdem.',
      hint: 'Ganz rechts im Baum hängt jemand kopfüber. Von mir weißt du das nicht.',
      says: ['Ich bin nicht grau. Ich bin ausgewaschenes Schwarz.', 'Kajal sitzt, Federn sitzen, Weltschmerz sitzt auch.', 'Schwarz ist keine Farbe. Schwarz ist eine Umarmung.'] },
    { id: 'gitarre', keys: [1458018720, 1148311888, 909507598, 2428341936, 3767042949], x: 1190, y: 748, s: 112, art: 'gitarre', open: 'gitarre', sound: 'riff', snow: 'M1168 872C1176 826 1204 806 1238 808C1276 808 1302 834 1310 872Z',
      badge: ['Drei Akkorde in Moll', 'Die Gitarre im Schnee finden'], found: 'Du hast die Gitarre ausgegraben. Verstimmt ist sie nicht, nur melancholisch.',
      hint: 'Rechts vom See steckt etwas im Schnee. Es hat Saiten und schlechte Laune.',
      says: ['Ich kann drei Akkorde. Alle in Moll.', 'Mein Lieblingswetter? Nebelmaschine.', 'So tanzt man: zwei Schritte vor, zwei zurück, ernst gucken.'] },
    { id: 'ente', keys: [1138725320, 3103155312, 3237376264], x: 400, y: 786, s: 84, art: 'ente', open: 'ente', sound: 'quack', snow: 'M376 884C380 842 402 830 424 831C450 826 492 836 498 884Z',
      badge: ['Main Character', 'Die coolste Ente im Schnee finden'], found: 'Du hast die Schnee-Ente gefunden. Sie wusste, dass du kommst.',
      hint: 'Links vorne im Schnee sitzt wer mit Sonnenbrille. Lowkey verdächtig.',
      says: ['Slay! Sagt man das noch? Ich frage für einen Papagei.', 'No cap: Ich trage wirklich nie eine Mütze.', 'Ich hab Aura. Und Federn. Aber vor allem Aura.'] }
  ];

  const hash = s => { let h = 0x811c9dc5; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0; return h; };
  WW.eggFor = name => {
    const word = (name || '').toLowerCase().trim().split(/[^a-zäöüß]+/)[0];
    return word ? EGGS.find(e => e.keys.includes(hash(word))) : undefined;
  };
  // Vor dem Fund halb zugeschneit oder schlafend
  WW.eggArt = (e, found) => found && e.pair ? '' : `<g class="egg${found ? ' found' : ''}" data-egg="${e.id}"><circle cx="${e.x + e.s / 2}" cy="${e.y + e.s / 2}" r="72" fill="#fff" opacity="0"/>
    <g class="eggpic"><g transform="translate(${e.x} ${e.y}) scale(${e.s / 100})">${WW.art(found ? e.open : e.art)}</g></g>${e.snow && !found ? `<path d="${e.snow}" fill="${WW.night ? e.nightSnow || '#3a2860' : '#fff'}"/>` : ''}</g>`;

  // Diese Abzeichen erscheinen erst, wenn sie verdient sind
  EGGS.forEach(e => BADGES.push({ id: e.id, art: e.open, name: e.badge[0], how: e.badge[1], goal: 1, have: s => s.eggs[e.id] ? 1 : 0, egg: true }));
})();
