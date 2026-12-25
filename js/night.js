/* Mitternacht: die romantische Gothic-Seite. Motive, Zeichen, Farbtausch und Kulisse. */
(() => {
  const { ART, KIT } = WW;
  const { bird, eye, heart } = KIT;

  // Hauszeichen: Herz, oben ein Tannenzweig, unten eine Dornenranke (100 × 130)
  const HEART = 'M50 98C12 70 8 48 18 36C28 25 44 30 50 46C56 30 72 25 82 36C92 48 88 70 50 98Z';
  WW.sign = (line, twig = line, thorn = line, fill = 'none') => `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="${HEART}" fill="${fill}" stroke="${line}" stroke-width="6"/>
    <path d="M50 46V5M50 16L40 8M50 16L60 8M50 26L36 16M50 26L64 16M50 36L38 28M50 36L62 28" stroke="${twig}" stroke-width="4.500"/>
    <path d="M50 98C50 108 40 110 42 118C44 126 56 126 58 118M49 106L58 104M43 113L34 111M50 124L50 130" stroke="${thorn}" stroke-width="4.500"/></g>`;

  const chapel = `
    <path d="M44 6V24M38 12H50" stroke="#c9b8ee" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 18L60 48H28Z" fill="#23364f"/><path d="M44 18L52 33C47 31 43 36 36 33Z" fill="#d9ccf5"/>
    <rect x="31" y="47" width="26" height="44" fill="#5d4a80"/><path d="M57 58H86V91H57Z" fill="#4c3b6d"/><path d="M57 46H78L91 62H57Z" fill="#d9ccf5"/>
    <circle cx="44" cy="58" r="8" fill="#ffd27a"/><path d="M44 50V66M36 58H52M38.500 52.500L49.500 63.500M49.500 52.500L38.500 63.500" stroke="#7d2f6b" stroke-width="1.800"/><circle cx="44" cy="58" r="2.500" fill="#d62f4b"/>
    <path d="M38 91V79C38 70 50 70 50 79V91Z" fill="#1b1028"/><path d="M63 84V73Q66.500 66 70 73V84ZM75 84V73Q78.500 66 82 73V84Z" fill="#ffd27a"/>
    <path d="M22 92C40 86 70 86 96 92Z" fill="#d9ccf5"/>`;

  Object.assign(ART, {
    // Kajal verwischt, Haare hoch: der Papagei um Mitternacht
    nachtpapagei: ART.graupapagei
      .replace('<circle cx="65" cy="28" r="5"', '<path d="M55 27C57 18 73 18 75 27C76 34 72 36 71 43C68 38 65 40 63 45C61 38 55 35 55 27Z" fill="#17101f"/><circle cx="65" cy="28" r="5"')
      + '<path d="M40 28C28 30 24 24 18 22C26 20 26 16 22 9C31 14 33 10 33 2C39 10 43 8 47 -2C50 7 54 7 61 -1C61 7 65 8 73 4C71 10 74 13 81 14C75 17 74 20 72 21C62 14 48 16 40 28Z" fill="#17101f"/><path d="M34 15C38 18 40 20 41 23M47 9C48 13 49 15 50 17M60 8C60 12 60 14 60 16" stroke="#6b3fa0" stroke-width="2.200" fill="none" stroke-linecap="round"/>',

    rabe: bird({ body: '#282336', belly: '#352e49', wing: '#15111f', tail: '#15111f', bar: '#7f62c4', leg: '#15111f',
      tailPath: 'M29 58L0 72L6 84L36 76Z', beakPath: 'M77 34C90 33 98 42 96 52C90 48 84 50 77 50Z', beak: '#57506b',
      marks: '<circle cx="68" cy="41" r="5.200" fill="#b7a5e6"/><path d="M66 62L52 54V72ZM66 62L80 54V72Z" fill="#d62f4b"/><circle cx="66" cy="62" r="4" fill="#971428"/>' }),

    schwarzerose: `
      <path d="M50 50C54 66 46 78 50 96" stroke="#14616c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 64L60 60M49 78L41 74M49 88L57 85" stroke="#14616c" stroke-width="3.400" stroke-linecap="round"/>
      <path d="M51 74C60 60 76 62 82 70C74 80 60 82 51 74ZM49 84C38 72 26 76 20 84C30 92 42 92 49 84Z" fill="#1c7f8b"/>
      <path d="M50 58C28 58 18 44 22 28C28 30 30 24 32 14C40 18 44 14 50 8C56 14 60 18 68 14C70 24 72 30 78 28C82 44 72 58 50 58Z" fill="#1c1326"/>
      <path d="M22 28C30 42 40 48 50 58C60 48 70 42 78 28C74 48 64 58 50 58C36 58 26 48 22 28Z" fill="#33203f"/>
      <path d="M34 27C34 40 44 46 50 47C58 46 66 40 66 27C62 18 38 18 34 27Z" fill="#432855"/>
      <path d="M40 30C42 40 58 40 59 30C58 22 46 22 45 29C46 34 54 34 54 29" stroke="#a87be0" stroke-width="2.600" fill="none" stroke-linecap="round"/>`,

    kerzenleuchter: `
      <circle cx="50" cy="22" r="26" fill="#ffd27a" opacity=".25"/>
      <path d="M50 44V84M18 50C18 72 50 66 50 74C50 66 82 72 82 50" stroke="#cfc8e2" stroke-width="5" fill="none"/><path d="M32 94C34 84 66 84 68 94Z" fill="#cfc8e2"/><circle cx="50" cy="70" r="6" fill="#efeaf9"/>
      ${[[18, 50], [50, 42], [82, 50]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 24}" width="10" height="24" fill="#a31c3a"/><path d="M${x - 5} ${y - 24}h10v7q-2.500 4-5 0t-5 2Z" fill="#c93a55"/><rect x="${x - 10}" y="${y - 2}" width="20" height="5" rx="2.500" fill="#efeaf9"/><path d="M${x} ${y - 42}C${x + 7} ${y - 33} ${x + 5} ${y - 26} ${x} ${y - 26}C${x - 5} ${y - 26} ${x - 7} ${y - 33} ${x} ${y - 42}Z" fill="#ffc65c"/><path d="M${x} ${y - 35}C${x + 3} ${y - 31} ${x + 2} ${y - 27} ${x} ${y - 27}C${x - 2} ${y - 27} ${x - 3} ${y - 31} ${x} ${y - 35}Z" fill="#fff6d8"/>`).join('')}`,

    fledermaus: `
      <path d="M42 56C32 40 16 34 0 40C8 46 8 54 6 64C14 58 20 60 23 70C28 62 36 62 42 70ZM58 56C68 40 84 34 100 40C92 46 92 54 94 64C86 58 80 60 77 70C72 62 64 62 58 70Z" fill="#241639"/>
      <path d="M41 58L23 68M41 56L8 60M59 58L77 68M59 56L92 60" stroke="#6b4a96" stroke-width="2"/>
      <path d="M32 42L30 24L44 34ZM68 42L70 24L56 34Z" fill="#4c3570"/>
      <ellipse cx="50" cy="70" rx="14" ry="18" fill="#4c3570"/><circle cx="50" cy="48" r="19" fill="#5f4589"/>
      ${eye(43, 48, 4.6)}${eye(57, 48, 4.6)}<path d="M43 58Q50 63 57 58" stroke="#241639" stroke-width="2.200" fill="none"/><path d="M45 59.500L47 65L49 60.500ZM51 60.500L53 65L55 59.500Z" fill="#fff"/>
      <circle cx="38" cy="55" r="3" fill="#c77fc4"/><circle cx="62" cy="55" r="3" fill="#c77fc4"/>
      <path d="M35 32C38 12 54 4 72 12C64 14 64 22 65 32Z" fill="#c3203a"/><rect x="31" y="28" width="38" height="8" rx="4" fill="#fff"/><circle cx="74" cy="13" r="5.500" fill="#fff"/>`,

    dornenherz: `
      <path d="M50 90C8 62 6 40 16 26C26 13 44 16 50 32C56 16 74 13 84 26C94 40 92 62 50 90Z" fill="#8f1531"/>
      <path d="M50 90C92 62 94 40 84 26C88 48 74 68 40 82Z" fill="#640c21"/><path d="M22 36C24 28 30 25 36 27" stroke="#d9637c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M4 52C22 40 34 62 52 50C68 40 78 58 96 44M14 74C30 62 48 82 62 68C72 60 80 68 88 64" stroke="#125a65" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M18 47L16 37M31 52L36 43M44 54L46 64M61 46L58 36M76 50L80 41M88 49L92 58M26 69L25 59M42 74L38 84M58 71L60 61M76 64L78 74" stroke="#125a65" stroke-width="3.600" stroke-linecap="round"/>
      ${heart(50, 98, 0.45, '#d62f4b')}`,

    kapelle: `<circle cx="72" cy="28" r="20" fill="#efe4ff"/><circle cx="66" cy="23" r="4" fill="#d3bff0"/><circle cx="79" cy="33" r="5" fill="#d3bff0"/>${chapel}`
  });

  WW.NIGHT = [
    ['rabe', 'Rabe', '#b79ae0'], ['schwarzerose', 'Schwarze Rose', '#a5cfd3'], ['kerzenleuchter', 'Kerzenleuchter', '#4a2878'],
    ['fledermaus', 'Fledermaus', '#2f929d'], ['dornenherz', 'Dornenherz', '#d5c3f0'], ['kapelle', 'Kapelle', '#17424e']
  ].map(([id, name, bg]) => ({ id, name, bg, night: true }));

  // Farbtausch für die Landschaft: Lila und Petrol statt Abendrot
  const TINT = {
    '#1d3261': '#0d0718', '#5470a6': '#4a2878', '#f2b5a7': '#2a8a96', '#ffdcb8': '#2a8a96', '#8d9bc8': '#38265c', '#eef1fb': '#a995d6',
    '#b9c5e6': '#24505f', '#4d6b93': '#152337', '#dde4f6': '#5b4a8a', '#2c5f68': '#0f3a44', '#d9eef8': '#3c97a0', '#8fb4dc': '#1b5560',
    '#a9b7de': '#3d2f66', '#f5f6fd': '#59468a', '#fffffe': '#3a2860', '#1f4a52': '#0b2b33', '#8d5238': '#4b3350', '#9d6044': '#5a3d63',
    '#713f2b': '#2f1f38', '#7b4a3a': '#3d2a45', '#5a4048': '#1a1026', '#4a3540': '#140c1e', '#285f56': '#0f4c56', '#c4cfec': '#8f7cc0', '#fff': '#c9b8ee'
  };
  WW.tint = s => s.replace(/#[0-9a-f]{6}\b|#fff\b/g, c => TINT[c] || c);

  const at = (id, x, y, s, flip) => `<g transform="translate(${x + (flip ? s : 0)} ${y}) scale(${(flip ? -1 : 1) * s / 100} ${s / 100})">${ART[id]}</g>`;
  const bat = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 4C-3 -2 -5 -4 -5 -9L-1 -6H1L5 -9C5 -4 3 -2 0 4M-3 -3C-12 -12 -22 -10 -30 -4C-22 -4 -20 0 -18 5C-14 1 -8 1 -2 8H2C8 1 14 1 18 5C20 0 22 -4 30 -4C22 -10 12 -12 3 -3Z" fill="#0d0718"/>`;

  WW.nightScene = {
    moon: () => `<g class="moon"><circle cx="1230" cy="320" r="150" fill="#9a5fe0" opacity=".16"/><circle cx="1230" cy="320" r="122" fill="#c79bff" opacity=".2"/><circle cx="1230" cy="320" r="96" fill="#f1e8ff"/><circle cx="1180" cy="290" r="10" fill="#ddcdf5"/><circle cx="1280" cy="360" r="14" fill="#ddcdf5"/>
      <g transform="translate(1182 255)" opacity=".75"><g transform="scale(.96)">${WW.sign('#a987d8')}</g></g></g>
      <g class="bats">${bat(1090, 262, 0.9)}${bat(1330, 250, 1.1)}${bat(1130, 400, 0.65)}</g>`,
    back: () => `<g transform="translate(968 420) scale(2.200)">${chapel}</g>`,
    fog: () => `<g class="fog" fill="#b9a6e2"><ellipse cx="380" cy="640" rx="420" ry="20" opacity=".16"/><ellipse cx="1150" cy="652" rx="480" ry="22" opacity=".18"/><ellipse cx="800" cy="600" rx="360" ry="14" opacity=".12"/></g>${at('rabe', 612, 448, 66)}`,
    front: () => {
      const bars = Array.from({ length: 11 }, (_, i) => { const x = 1130 + i * 30; return `<path d="M${x} 850V770" stroke="#0d0718" stroke-width="5"/><path d="M${x} 752L${x + 6} 768L${x} 776L${x - 6} 768Z" fill="#0d0718"/>`; }).join('');
      return `${bars}<path d="M1120 786H1440M1120 836H1440" stroke="#0d0718" stroke-width="5" stroke-linecap="round"/>${at('rabe', 1345, 695, 66, true)}
        ${at('schwarzerose', 856, 776, 74)}${at('schwarzerose', 900, 796, 58, true)}${at('schwarzerose', 330, 806, 60)}`;
    }
  };

  // Versteckter Eingang am Abend: eine fast zugeschneite Rose, nach dem Fund blüht sie sichtbar
  WW.secretRose = found => `<g class="secret${found ? ' found' : ''}"><circle cx="893" cy="828" r="48" fill="#fff" opacity="0"/>
    <g class="petal">${found ? at('schwarzerose', 856, 776, 74) : `<g transform="translate(856 776) scale(.74)" fill="none" stroke="#b9a9dc" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round">
      <path d="M50 58C28 58 18 44 22 28C28 30 30 24 32 14C40 18 44 14 50 8C56 14 60 18 68 14C70 24 72 30 78 28C82 44 72 58 50 58Z" fill="#e4dcf5"/><path d="M40 30C42 40 58 40 59 30C58 22 46 22 45 29C46 34 54 34 54 29M50 58V80M50 72L62 66"/></g>`}</g>
    <path d="M850 850C868 832 884 838 896 834C912 830 926 840 938 850Z" fill="#fff"/></g>`;

  // Karten: schwarzer Strick, lila Herz, petrolfarbene Dornen
  WW.NIGHT_KNIT = [
    '..t...t...t..', 'ttt.ttt.ttt.t', '...t...t...t.', '...xx...xx...', '..xxxx.xxxx..', 't.xxxxxxxxx.t', '..xxxxxxxxx..',
    't..xxxxxxx..t', '....xxxxx....', '.....xxx.....', '......x......', '.t...t...t...', 't.ttt.ttt.ttt', '..t...t...t..'
  ];
})();
