/* Alle Motive als SVG-Fragmente (100 × 100). Bewusst ohne clipPath/IDs,
   damit dieselbe Zeichnung beliebig oft im Dokument stehen kann. */
(() => {
  const eye = (x, y, r = 3.4) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1b26"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.33}" fill="#fff"/>`;
  const heart = (x, y, s, c) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 9C-14 -1 -9 -11 -4 -11C-1.500 -11 0 -9 0 -7C0 -9 1.500 -11 4 -11C9 -11 14 -1 0 9Z" fill="${c}"/>`;

  const BODY = 'M22 62C22 40 40 26 58 26C74 26 82 38 80 52C78 74 62 84 46 84C32 84 22 76 22 62Z';
  const BELLY = 'M80 52C78 74 62 84 46 84C40 84 35 82 32 79C46 76 54 66 58 53C64 46 73 46 80 52Z';
  const WING = 'M24 58C32 45 50 46 57 59C52 74 36 77 24 58Z';
  const TAIL = 'M29 60L7 72L11 81L35 74Z';

  // Rundlicher Wintervogel, schaut nach rechts
  const bird = o => `
    <path d="M45 82V92M55 81V92M41 92H50M51 92H60" stroke="${o.leg || '#5b4636'}" stroke-width="2.400" stroke-linecap="round" fill="none"/>
    <path d="${o.tailPath || TAIL}" fill="${o.tail || o.wing}"/>${o.under || ''}
    <path d="${BODY}" fill="${o.body}"/>
    <path d="${BELLY}" fill="${o.belly}"/>
    ${o.marks || ''}
    <path d="${WING}" fill="${o.wing}"/>
    <path d="M30 61C38 66 46 66 53 61" stroke="${o.bar || '#ffffff66'}" stroke-width="2.600" fill="none" stroke-linecap="round"/>
    <path d="${o.beakPath || 'M79 40L92 45L79 49Z'}" fill="${o.beak || '#3a3440'}"/>
    ${eye(68, 41)}`;

  const ART = {
    graupapagei: `
      <path d="M36 66L22 97H40L50 74Z" fill="#c4182c"/><path d="M40 70L32 97H40L50 74Z" fill="#94101f"/>
      <path d="M10 86H92" stroke="#6b4a35" stroke-width="6" stroke-linecap="round"/>
      <path d="M30 56C28 34 40 12 58 12C75 12 81 25 78 38C76 48 73 56 71 64C67 80 55 87 45 84C34 80 31 68 30 56Z" fill="#979daa"/>
      <path d="M56 50q4 4 8 0M52 59q4 4 8 0M61 59q4 4 8 0M56 68q4 4 8 0M50 76q4 4 8 0" stroke="#c9ced8" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M44 21q4 3 7 0M40 29q4 3 7 0M38 37q4 3 7 0" stroke="#c0c5cf" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M30 54C35 41 50 42 54 56C56 69 48 80 37 87C32 78 29 66 30 54Z" fill="#6b717e"/>
      <path d="M36 60C40 66 42 72 41 80M44 56C48 62 49 68 47 75" stroke="#565b67" stroke-width="2.200" fill="none" stroke-linecap="round"/>
      <ellipse cx="65" cy="29" rx="12" ry="11" fill="#f2f3f6"/>
      <path d="M74 21C88 21 92 35 83 46C81 40 77 38 72 38C69 31 70 24 74 21Z" fill="#26272e"/>
      <circle cx="65" cy="28" r="5" fill="#f5cf4f"/><circle cx="65.500" cy="28" r="2.700" fill="#1d1b26"/><circle cx="66.500" cy="27" r=".9" fill="#fff"/>
      <path d="M50 84v6M59 83v7" stroke="#4d5059" stroke-width="4" stroke-linecap="round"/>`,

    rotkehlchen: bird({ body: '#8b6d56', belly: '#f6ead9', wing: '#6d523f', bar: '#a88a70',
      marks: '<path d="M77 34C84 46 80 60 72 65C62 70 53 62 54 50C55 40 62 32 70 31C73 31 75 32 77 34Z" fill="#e8632c"/>' }),

    blaumeise: bird({ body: '#6fa06d', belly: '#ffd84d', wing: '#2f6fbd', tail: '#2f6fbd', bar: '#fff',
      marks: `<path d="M50 38C52 28 62 26 70 29C78 32 82 42 80 50C72 56 56 54 50 38Z" fill="#fff"/>
        <path d="M47 35C50 22 70 20 77 33C68 31 56 31 47 35Z" fill="#2f7fd6"/>
        <path d="M49 42L80 42" stroke="#1f3560" stroke-width="3.400"/><path d="M68 53C74 54 78 52 80 49" stroke="#1f3560" stroke-width="4" fill="none"/>` }),

    kohlmeise: bird({ body: '#7f9a4a', belly: '#f7e04a', wing: '#5d7690', tail: '#48596e', bar: '#fff',
      marks: `<path d="M46 40C46 28 56 23 64 25C77 27 83 42 79 56C72 60 52 56 46 40Z" fill="#1e2029"/>
        <path d="M52 44C54 38 64 40 68 46C68 53 57 55 52 44Z" fill="#fff"/><path d="M74 55C72 68 62 78 52 84" stroke="#1e2029" stroke-width="6" fill="none"/>
        <circle cx="68" cy="41" r="4.600" fill="#5a5d6b"/>` }),

    dompfaff: bird({ body: '#8d97a8', belly: '#e2465a', wing: '#262a36', tail: '#1d202a', bar: '#e6e9ef',
      beakPath: 'M78 38C87 38 90 44 86 49L77 50Z', beak: '#15161c',
      marks: `<path d="M79 54C76 74 62 84 46 84C40 84 35 82 32 79C46 74 50 60 55 48C62 44 74 46 79 54Z" fill="#e2465a"/>
        <path d="M52 35C54 25 68 22 76 31C81 37 82 44 80 51C74 48 70 47 66 46C60 44 54 42 52 35Z" fill="#1b1d26"/><circle cx="68" cy="41" r="4.800" fill="#626778"/>` }),

    zaunkoenig: bird({ body: '#a86a3c', belly: '#e9c79d', wing: '#7c4823', bar: '#d59a63', tail: '#7c4823',
      tailPath: 'M27 64L12 30L24 26L42 50Z', under: '<path d="M16 38l11-4M19 46l12-5" stroke="#4f2c14" stroke-width="2.400"/>',
      beakPath: 'M79 40L95 42L79 47Z',
      marks: '<path d="M54 36C62 31 71 32 77 36" stroke="#f7dfbd" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M60 62l7 2M56 69l7 2M64 71l6 1M50 76l7 1" stroke="#b27a4b" stroke-width="2.200" stroke-linecap="round"/>' }),

    seidenschwanz: bird({ body: '#c99a86', belly: '#e3c0ae', wing: '#6f6470', tail: '#6f6470', bar: '#ffd23d',
      under: '<path d="M7 72L11 81L17 79L13 69Z" fill="#ffd23d"/><path d="M62 28C52 20 44 12 32 12C36 22 42 32 52 38Z" fill="#c48770"/>',
      marks: `<path d="M56 40C62 34 74 34 80 42L79 47C72 47 62 47 56 40Z" fill="#1f1b22"/><path d="M70 49C75 56 79 54 80 50L79 47Z" fill="#1f1b22"/><circle cx="68" cy="41" r="4.600" fill="#8c6c66"/><circle cx="41" cy="70" r="2.200" fill="#d8293a"/>` }),

    schneeeule: `
      <path d="M50 10C74 10 82 28 80 54C79 78 68 90 50 90C32 90 21 78 20 54C18 28 26 10 50 10Z" fill="#fdfdff"/>
      <path d="M20 52C14 66 18 82 30 86C32 72 28 60 20 52ZM80 52C86 66 82 82 70 86C68 72 72 60 80 52Z" fill="#dcdfee"/>
      <path d="M40 58l4 3 4-3M52 58l4 3 4-3M34 67l4 3 4-3M46 67l4 3 4-3M58 67l4 3 4-3M40 76l4 3 4-3M52 76l4 3 4-3M42 17l3 2 3-2M52 17l3 2 3-2" stroke="#8a8fa8" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="38" cy="36" rx="14" ry="15" fill="#eceef8"/><ellipse cx="62" cy="36" rx="14" ry="15" fill="#eceef8"/>
      <circle cx="39" cy="36" r="8" fill="#ffc52e"/><circle cx="61" cy="36" r="8" fill="#ffc52e"/>${eye(39, 36, 4.6)}${eye(61, 36, 4.6)}
      <path d="M50 40L55 45L50 54L45 45Z" fill="#2c2a35"/><path d="M38 90v4M44 90v4M56 90v4M62 90v4" stroke="#e0a42a" stroke-width="4" stroke-linecap="round"/>`,

    buntspecht: `
      <path d="M66 0H100V100H70C64 70 72 40 66 0Z" fill="#7b563f"/><path d="M80 8V34M90 24V60M78 58V92M91 74V98" stroke="#5a3c2b" stroke-width="3" stroke-linecap="round"/>
      <path d="M40 72L52 98L60 95L56 70Z" fill="#1d1e27"/>
      <path d="M30 50C26 30 32 16 46 15C58 15 62 26 61 36C64 50 64 64 56 78C42 78 32 66 30 50Z" fill="#1d1e27"/>
      <path d="M60 34C64 50 64 64 56 78C48 74 48 58 50 44Z" fill="#f4eadb"/><path d="M58 68C58 73 57 76 54 82L44 74C48 70 54 68 58 68Z" fill="#d8293a"/>
      <path d="M44 26C50 22 60 26 60 32C58 38 48 38 44 26Z" fill="#fff"/><path d="M33 27C36 18 44 15 50 16L46 23C41 23 37 24 33 27Z" fill="#d8293a"/>
      <path d="M34 50C38 44 44 46 44 54C44 62 40 64 38 62Z" fill="#fff"/><path d="M38 68l9 4M42 75l7 3" stroke="#fff" stroke-width="2.400"/>
      <path d="M59 25L78 28L60 33Z" fill="#4a4b57"/>${eye(53, 27, 3)}<path d="M58 56l10-2M57 66l12 0" stroke="#4a4b57" stroke-width="2.600" stroke-linecap="round"/>`,

    turteltauben: `
      ${heart(50, 21, 1.15, '#d62f4b')}
      <path d="M4 82H96" stroke="#6b4a35" stroke-width="5" stroke-linecap="round"/>
      ${[1, -1].map(d => `<g transform="${d < 0 ? 'translate(100 0) scale(-1 1)' : ''}">
        <path d="M14 64L2 90L13 90L25 74Z" fill="#cfd3e6"/>
        <path d="M12 66C12 52 24 50 29 42C30 33 43 31 45 42C48 58 44 80 28 80C18 80 12 74 12 66Z" fill="${d < 0 ? '#f0e4ea' : '#fff'}"/>
        <path d="M13 64C20 54 32 58 34 68C28 76 18 76 13 64Z" fill="${d < 0 ? '#d3bfcb' : '#d9dcec'}"/>
        <path d="M44 40L50 43L44 46Z" fill="#e39a3c"/>${eye(39, 41, 2.4)}</g>`).join('')}`,

    weihnachtsmann: `
      <path d="M12 100C12 78 28 72 50 72C72 72 88 78 88 100Z" fill="#c3203a"/>
      <circle cx="50" cy="48" r="23" fill="#f7cdb4"/>
      <path d="M25 50C22 78 36 92 50 94C64 92 78 78 75 50C70 58 62 60 50 58C38 60 30 58 25 50Z" fill="#fff"/>
      <path d="M50 60C44 54 34 58 32 64C40 68 47 67 50 63C53 67 60 68 68 64C66 58 56 54 50 60Z" fill="#e9ebf5"/>
      <path d="M45 69Q50 74 55 69" stroke="#b5434d" stroke-width="2.600" fill="none" stroke-linecap="round"/>
      <path d="M26 36C28 14 46 4 64 8C80 12 88 26 86 42C80 36 76 28 72 24C76 30 75 34 74 36Z" fill="#c3203a"/><path d="M72 24C78 28 82 34 86 42" stroke="#971428" stroke-width="2.500" fill="none"/>
      <rect x="21" y="31" width="58" height="12" rx="6" fill="#fff"/><circle cx="86" cy="46" r="7.500" fill="#fff"/>
      <circle cx="50" cy="54" r="4.800" fill="#e98b78"/><circle cx="35" cy="55" r="4" fill="#f0a591"/><circle cx="65" cy="55" r="4" fill="#f0a591"/>${eye(41, 49, 2.8)}${eye(59, 49, 2.8)}`,

    schneemann: `
      <path d="M26 58L8 44M12 47l-6 1M74 58L92 44M88 47l7 0" stroke="#5e4030" stroke-width="3.400" stroke-linecap="round"/>
      <circle cx="50" cy="70" r="26" fill="#fff"/><path d="M72 56A26 26 0 0 1 36 92C58 92 72 78 72 56Z" fill="#d9def0"/>
      <circle cx="50" cy="36" r="18" fill="#fff"/>
      <path d="M33 47C42 54 58 54 67 47L69 54C58 61 42 61 31 54Z" fill="#c3203a"/><path d="M60 55L68 76L59 78L53 57Z" fill="#a0162c"/>
      <rect x="28" y="19" width="44" height="6" rx="3" fill="#272a3a"/><path d="M36 2H64L62 21H38Z" fill="#272a3a"/><path d="M37.500 14H62.500L62 20H38Z" fill="#c3203a"/>
      <path d="M50 35L72 40L50 42Z" fill="#ee8432"/>${eye(43, 33, 2.7)}${eye(57, 33, 2.7)}
      <circle cx="46" cy="68" r="2.600" fill="#272a3a"/><circle cx="46" cy="79" r="2.600" fill="#272a3a"/>`,

    tannenbaum: `
      <rect x="44" y="82" width="12" height="13" fill="#6b4630"/>
      <path d="M50 44L86 86C74 90 62 84 50 88C38 84 26 90 14 86Z" fill="#1f5a4c"/><path d="M50 27L78 64C68 67 60 62 50 66C40 62 32 67 22 64Z" fill="#28705c"/><path d="M50 12L70 43C62 46 57 42 50 45C43 42 38 46 30 43Z" fill="#338670"/>
      <path d="M33 41Q50 50 66 37M26 61Q52 72 74 57M19 82Q54 92 81 78" stroke="#ffdf8a" stroke-width="2.200" fill="none"/>
      <path d="M50 1L53 9L61 9L55 14L57 22L50 17L43 22L45 14L39 9L47 9Z" fill="#ffc93d"/>
      ${[[42, 36, '#e2465a'], [57, 38, '#fff'], [36, 57, '#ffc93d'], [52, 60, '#e2465a'], [66, 54, '#8fc5ea'], [30, 78, '#e2465a'], [47, 80, '#8fc5ea'], [64, 77, '#ffc93d'], [74, 83, '#fff']].map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="4.200" fill="${b[2]}"/>`).join('')}`,

    schneekugel: `
      <circle cx="50" cy="42" r="37" fill="#b9dbf0"/><path d="M15 54C30 46 70 46 85 54C80 70 66 79 50 79C34 79 20 70 15 54Z" fill="#fff"/>
      <path d="M37 22L51 52H23Z" fill="#28705c"/><path d="M37 32L54 60H20Z" fill="#1f5a4c"/>
      <path d="M54 44L67 33L80 44V60H54Z" fill="#a8563d"/><path d="M50 45L67 30L84 45L80 47L67 36L54 47Z" fill="#fff"/><rect x="62" y="47" width="10" height="13" fill="#ffd36b"/>
      ${[[24, 30], [50, 15], [62, 22], [44, 24], [76, 26], [57, 30], [30, 16], [20, 44]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#fff"/>`).join('')}
      <path d="M22 24C27 15 34 11 41 9" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M22 74H78L85 95H15Z" fill="#8e2036"/><path d="M20 82H80" stroke="#ffc93d" stroke-width="3"/>`,

    huette: `
      <path d="M0 80C30 72 70 72 100 80V100H0Z" fill="#fff"/>
      <rect x="66" y="16" width="10" height="24" fill="#7b4a3a"/><rect x="64" y="13" width="14" height="6" rx="3" fill="#fff"/>
      <path d="M20 46H80V84H20Z" fill="#8d5238"/><path d="M20 56H80M20 66H80M20 76H80" stroke="#6e3c28" stroke-width="2"/>
      <path d="M50 14L92 50L84 56L50 27L16 56L8 50Z" fill="#fff"/><path d="M50 27L80 52.500V54H20V52.500Z" fill="#9d6044"/>
      <rect x="27" y="58" width="16" height="15" rx="2" fill="#ffd36b"/><path d="M35 58V73M27 65H43" stroke="#6e3c28" stroke-width="2"/>
      <path d="M56 84V64C56 56 72 56 72 64V84Z" fill="#2b6a5b"/><circle cx="64" cy="66" r="4.500" fill="none" stroke="#e2465a" stroke-width="2.600"/><circle cx="50" cy="42" r="5" fill="#ffd36b"/>`,

    lebkuchenherz: `
      <path d="M32 14C38 2 62 2 68 14" stroke="#d62f4b" stroke-width="4" fill="none"/>
      <path d="M50 94C8 64 4 40 14 24C24 10 44 12 50 28C56 12 76 10 86 24C96 40 92 64 50 94Z" fill="#9a5729"/>
      <path d="M50 84C18 60 14 42 21 30C29 20 43 24 50 40C57 24 71 20 79 30C86 42 82 60 50 84Z" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1 7" stroke-linecap="round"/>
      ${heart(50, 54, 1.35, '#e2465a')}<path d="M26 40q5-6 9 0M65 40q5-6 9 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,

    laterne: `
      <circle cx="50" cy="56" r="42" fill="#ffd98a" opacity=".45"/><path d="M38 14C38 2 62 2 62 14" stroke="#2a2d3d" stroke-width="4" fill="none"/>
      <path d="M50 10L78 30H22Z" fill="#2a2d3d"/><path d="M50 8L70 23C62 20 56 25 50 22C44 25 38 20 30 23Z" fill="#fff"/>
      <rect x="27" y="30" width="46" height="54" fill="#ffc65c"/><rect x="42" y="56" width="16" height="28" fill="#fff6e6"/>
      <path d="M50 34C58 44 57 54 50 55C43 54 42 44 50 34Z" fill="#f4702b"/><path d="M50 42C54 48 53 53 50 54C47 53 46 48 50 42Z" fill="#fff1a8"/>
      <path d="M29 30V84M71 30V84" stroke="#2a2d3d" stroke-width="5"/><rect x="20" y="82" width="60" height="10" rx="3" fill="#2a2d3d"/>`,

    handschuhe: `
      <path d="M32 20C46 2 58 34 72 12" stroke="#fff" stroke-width="3" fill="none"/>
      ${[1, -1].map(d => `<g transform="${d < 0 ? 'translate(100 0) scale(-1 1)' : ''} rotate(8 28 50)">
        <path d="M14 38V68C14 88 42 88 42 68V60C52 62 54 48 46 46C44 46 42 47 42 48V38Z" fill="#2f7f9e"/>
        <rect x="11" y="22" width="34" height="18" rx="6" fill="#fff"/><path d="M18 26v10M25 26v10M32 26v10M39 26v10" stroke="#cfd6e8" stroke-width="2.400" stroke-linecap="round"/>
        ${heart(28, 62, 1, '#fff')}</g>`).join('')}`,

    schneebaelle: `
      <ellipse cx="50" cy="90" rx="46" ry="7" fill="#8fa3cf" opacity=".5"/>
      ${[[27, 72, 20], [71, 72, 20], [49, 73, 19], [38, 46, 18], [62, 47, 17], [50, 22, 16]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><path d="M${x + r} ${y}A${r} ${r} 0 0 1 ${x - r * 0.5} ${y + r * 0.866}C${x + r * 0.3} ${y + r * 0.8} ${x + r * 0.8} ${y + r * 0.4} ${x + r} ${y}Z" fill="#c4cfec"/>`).join('')}`,

    schlitten: `
      <path d="M8 82H78C94 82 96 62 84 60" stroke="#c3203a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 58V82M62 58V82" stroke="#8d5238" stroke-width="5"/>
      <rect x="10" y="51" width="72" height="8" rx="4" fill="#b97845"/>
      <rect x="18" y="24" width="28" height="27" rx="2" fill="#2b7a68"/><path d="M32 24V51M18 37H46" stroke="#ffd36b" stroke-width="4"/><path d="M32 24C22 10 18 22 32 24C46 22 42 10 32 24Z" fill="#ffd36b"/>
      <rect x="50" y="32" width="24" height="19" rx="2" fill="#e8a2ae"/><path d="M62 32V51" stroke="#c3203a" stroke-width="4"/><path d="M62 32C54 22 50 31 62 32C74 31 70 22 62 32Z" fill="#c3203a"/>`,

    kakao: `
      <path d="M32 18C26 12 38 8 32 1M50 16C44 10 56 6 50 0M68 18C62 12 74 8 68 1" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round" opacity=".85"/>
      <path d="M76 44C98 40 98 74 74 72" stroke="#c3203a" stroke-width="8" fill="none"/><path d="M18 34H80L75 82C74 90 68 92 62 92H36C30 92 24 90 23 82Z" fill="#c3203a"/>
      <ellipse cx="49" cy="34" rx="31" ry="9" fill="#5b3121"/><rect x="30" y="24" width="15" height="12" rx="4" fill="#fff"/><rect x="48" y="27" width="14" height="11" rx="4" fill="#ffe3e8" transform="rotate(12 55 32)"/>
      ${heart(49, 66, 1.4, '#fff')}`,

    schlittschuhe: `
      ${[[0, 0, '#fff', '#dbe0f1'], [26, 8, '#fbe3e8', '#ecc3cd']].map(([x, y, a, b]) => `<g transform="translate(${x} ${y})">
        <path d="M6 78H60C68 78 68 70 66 70" stroke="#7f8aa6" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M18 68V78M50 68V78" stroke="#7f8aa6" stroke-width="4"/>
        <path d="M12 14H38L40 44C52 48 62 52 62 66H12Z" fill="${a}"/><path d="M10 62H62V68H10Z" fill="#8d5238"/><path d="M10 10H40V19H10Z" fill="${b}"/>
        <path d="M30 26H40M31 34H41M34 42L42 40" stroke="#c3203a" stroke-width="3" stroke-linecap="round"/></g>`).join('')}`,

    rentier: `
      <path d="M36 32C28 28 22 20 22 6M24 18L12 12M28 25L14 26M64 32C72 28 78 20 78 6M76 18L88 12M72 25L86 26" stroke="#6b452e" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M32 40L10 36C12 48 22 52 32 48ZM68 40L90 36C88 48 78 52 68 48Z" fill="#8a5a3c"/>
      <path d="M50 26C66 26 72 38 70 52C68 62 68 74 64 82C60 92 40 92 36 82C32 74 32 62 30 52C28 38 34 26 50 26Z" fill="#a9714a"/>
      <ellipse cx="50" cy="75" rx="17" ry="15" fill="#e6c4a0"/><circle cx="50" cy="69" r="8.500" fill="#d8293a"/><circle cx="47" cy="66" r="2.400" fill="#ffb4b4"/>
      <path d="M43 82Q50 88 57 82" stroke="#6b452e" stroke-width="2.600" fill="none" stroke-linecap="round"/>${eye(40, 50, 4.2)}${eye(60, 50, 4.2)}`,

    mistelzweig: `
      <path d="M50 4V34M50 30C40 44 28 50 18 66M50 30C60 44 72 50 82 66M50 32V70" stroke="#7d8b3f" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${[[22, 46, 50], [14, 78, 15], [35, 66, -10], [78, 46, -50], [86, 78, -15], [65, 66, 10], [42, 84, 14], [58, 84, -14]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="17" fill="#5f9150" transform="rotate(${r} ${x} ${y})"/>`).join('')}
      ${[[50, 56], [42, 50], [58, 50], [24, 62], [76, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff"/><circle cx="${x + 2}" cy="${y + 2}" r="2" fill="#cfd8c4"/>`).join('')}
      <path d="M50 18C28 2 26 32 50 20C74 32 72 2 50 18Z" fill="#d62f4b"/><path d="M48 20L38 40L46 37L50 24L54 37L62 40L52 20Z" fill="#a8182f"/>`
  };

  const MOTIFS = [
    ['graupapagei', 'Graupapagei', '#f3b562'], ['rotkehlchen', 'Rotkehlchen', '#a9cfe6'], ['blaumeise', 'Blaumeise', '#f2b8bd'],
    ['kohlmeise', 'Kohlmeise', '#cfc2ea'], ['dompfaff', 'Dompfaff', '#bfe0d2'], ['schneeeule', 'Schneeeule', '#2f3f73'],
    ['buntspecht', 'Buntspecht', '#b5d3a4'], ['zaunkoenig', 'Zaunkönig', '#f6e3a6'], ['seidenschwanz', 'Seidenschwanz', '#7fa9b8'],
    ['turteltauben', 'Turteltauben', '#86a8dc'], ['weihnachtsmann', 'Weihnachtsmann', '#8cc0ae'], ['schneemann', 'Schneemann', '#6d9bd1'],
    ['tannenbaum', 'Tannenbaum', '#f0a29a'], ['schneekugel', 'Schneekugel', '#f7d489'], ['huette', 'Winterhütte', '#5b6aa8'],
    ['lebkuchenherz', 'Lebkuchenherz', '#f8d3cf'], ['laterne', 'Laterne', '#8a4a63'], ['handschuhe', 'Handschuhe', '#e58c7f'],
    ['schneebaelle', 'Schneebälle', '#4f86b5'], ['schlitten', 'Schlitten', '#d9e4f7'], ['kakao', 'Heißer Kakao', '#d5a06d'],
    ['schlittschuhe', 'Schlittschuhe', '#3f7c86'], ['rentier', 'Rentier', '#dcebc9'], ['mistelzweig', 'Mistelzweig', '#f5c6a5']
  ].map(([id, name, bg]) => ({ id, name, bg }));

  // Strickmuster für die Kartenrückseite: jede Masche ist ein kleines V
  const KNIT = [
    '.x.x.x.x.x.x.', 'x.x.x.x.x.x.x', '.............', '...xx...xx...', '..xxxx.xxxx..', '..xxxxxxxxx..', '..xxxxxxxxx..',
    '...xxxxxxx...', '....xxxxx....', '.....xxx.....', '......x......', '.............', 'x.x.x.x.x.x.x', '.x.x.x.x.x.x.'
  ];
  const knit = (base, dark, light, rows = KNIT, extra = light) => {
    const w = 10, h = 9.3;
    let s = '';
    rows.forEach((row, y) => [...row].forEach((c, x) => {
      const X = x * w, Y = y * h;
      s += `<path d="M${X + 0.6} ${Y}L${X + 5} ${Y + 5}L${X + 9.4} ${Y}V${Y + 5.6}L${X + 5} ${Y + 10.4}L${X + 0.6} ${Y + 5.6}Z" fill="${c === 'x' ? light : c === 't' ? extra : base}"/>`;
    }));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 130"><rect width="130" height="130" fill="${dark}"/>${s}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  };

  // Um Mitternacht trägt der Papagei Kajal
  const art = id => ART[WW.night && id === 'graupapagei' ? 'nachtpapagei' : id];
  const face = m => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${m.bg}"/><path d="M0 88C30 80 66 92 100 84V100H0Z" fill="#fff" opacity=".75"/><g transform="translate(9 8) scale(.82)">${art(m.id)}</g></svg>`;

  globalThis.WW = { ART, MOTIFS, knit, face, heart, art, night: false, KIT: { bird, eye, heart } };
})();
