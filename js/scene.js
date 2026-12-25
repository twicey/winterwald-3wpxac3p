/* Die Winterlandschaft (1600 × 900) und alles, was darin freigeschaltet wird. */
(() => {
  const { art, heart } = WW;
  const put = (id, x, y, size, flip) =>
    `<g transform="translate(${x + (flip ? size : 0)} ${y}) scale(${(flip ? -1 : 1) * size / 100} ${size / 100})">${art(id)}</g>`;

  const fir = (x, y, h, c, snow = 1) => {
    const w = h * 0.3;
    const tier = (top, bot, k) => `<path d="M${x} ${y - h * top}L${x + w * k} ${y - h * bot}Q${x} ${y - h * (bot - 0.07)} ${x - w * k} ${y - h * bot}Z" fill="${c}"/>` +
      (snow ? `<path d="M${x} ${y - h * top}L${x + w * k * 0.62} ${y - h * (top - (top - bot) * 0.62)}Q${x + w * k * 0.2} ${y - h * (top - (top - bot) * 0.5)} ${x} ${y - h * (top - (top - bot) * 0.66)}Q${x - w * k * 0.2} ${y - h * (top - (top - bot) * 0.45)} ${x - w * k * 0.5} ${y - h * (top - (top - bot) * 0.5)}Z" fill="#fff" opacity=".88"/>` : '');
    return `<rect x="${x - h * 0.025}" y="${y - h * 0.12}" width="${h * 0.05}" height="${h * 0.13}" fill="#4a3540"/>` + tier(0.62, 0.08, 1) + tier(0.82, 0.34, 0.78) + tier(1, 0.6, 0.54);
  };

  // at = Flocken-Schwelle, x = Position zum Hinscrollen, where = Ebene
  const ITEMS = [
    { at: 8, x: 690, where: 'far', name: 'Herzchenrauch aus dem Kamin', svg: () => [[694, 470, 1.6], [712, 436, 1.25], [700, 404, 0.95]].map(([x, y, s], i) => `<g class="puff" style="animation-delay:${i * 0.7}s">${heart(x, y, s, '#fff')}</g>`).join('') },
    { at: 22, x: 270, where: 'near', name: 'Rotkehlchen auf dem Zaun', svg: () => put('rotkehlchen', 236, 652, 74) },
    { at: 40, x: 770, where: 'near', name: 'Schneeballvorrat', svg: () => put('schneebaelle', 745, 752, 96) },
    { at: 62, x: 420, where: 'near', name: 'Vogelhäuschen', svg: () => `<rect x="414" y="640" width="12" height="150" fill="#6b4630"/><rect x="364" y="630" width="112" height="12" rx="4" fill="#8d5238"/><rect x="376" y="584" width="8" height="48" fill="#8d5238"/><rect x="456" y="584" width="8" height="48" fill="#8d5238"/><path d="M420 532L488 588H352Z" fill="#a8563d"/><path d="M420 524L494 586C474 594 458 582 440 588C420 594 404 582 386 588C370 592 358 590 346 586Z" fill="#fff"/><ellipse cx="420" cy="630" rx="30" ry="6" fill="#dca548"/>` },
    { at: 90, x: 504, where: 'near', name: 'Laterne am Weg', svg: () => `<circle cx="504" cy="690" r="90" fill="url(#glow)"/><rect x="500" y="700" width="8" height="100" fill="#2a2d3d"/>${put('laterne', 472, 640, 64)}` },
    { at: 125, x: 1010, where: 'near', name: 'Schneemann', svg: () => put('schneemann', 940, 690, 150) },
    { at: 165, x: 420, where: 'near', name: 'Blaumeise am Futterplatz', svg: () => put('blaumeise', 392, 576, 56) },
    { at: 210, x: 660, where: 'far', name: 'Lichterkette am Dach', svg: () => ['#ffd27a', '#e2465a', '#8fd0e8', '#ffd27a', '#fff', '#e2465a', '#8fd0e8', '#ffd27a', '#e2465a'].map((c, i) => `<circle class="bulb" style="animation-delay:${i * 0.23}s" cx="${536 + i * 31}" cy="${[634, 611, 588, 566, 546, 566, 588, 611, 634][i] + 6}" r="6.500" fill="${c}"/>`).join('') },
    { at: 260, x: 860, where: 'far', name: 'Geschmückter Christbaum', svg: () => `<circle cx="870" cy="610" r="190" fill="url(#glow)"/>${put('tannenbaum', 745, 478, 250)}` },
    { at: 320, x: 1420, where: 'near', name: 'Dompfaff-Pärchen', svg: () => put('dompfaff', 1330, 497, 70) + put('dompfaff', 1400, 485, 70, true) },
    { at: 390, x: 480, where: 'near', name: 'Schlitten voller Geschenke', svg: () => put('schlitten', 575, 768, 118) },
    { at: 470, x: 120, where: 'near', name: 'Schneeeule in der Tanne', svg: () => put('schneeeule', 74, 486, 92) },
    { at: 560, x: 1200, where: 'far', name: 'Zwei auf dem Eis', svg: () => `<g class="skate"><ellipse cx="1200" cy="708" rx="52" ry="6" fill="#6f8fc0" opacity=".5"/>
        <path d="M1184 672L1176 704M1190 672L1198 704M1218 672L1210 704M1224 672L1234 704" stroke="#2a2d3d" stroke-width="7" stroke-linecap="round"/>
        <path d="M1172 640C1172 624 1200 624 1200 640L1204 678H1170Z" fill="#c3203a"/><path d="M1206 638C1206 620 1234 620 1234 638V676H1206Z" fill="#285f73"/>
        <path d="M1196 646L1208 654L1212 644" stroke="#f7cdb4" stroke-width="6" stroke-linecap="round" fill="none"/>
        <circle cx="1187" cy="616" r="12" fill="#f7cdb4"/><circle cx="1219" cy="610" r="12" fill="#f7cdb4"/><path d="M1174 616C1174 596 1200 596 1200 612Z" fill="#fff"/><path d="M1206 608C1206 590 1232 590 1232 606Z" fill="#c3203a"/>
        ${heart(1203, 578, 1.1, '#e2465a')}</g>` },
    { at: 660, x: 1290, where: 'far', name: 'Reh am Waldrand', svg: () => `<g transform="translate(-180 -50)"><g fill="#9a6644"><path d="M1440 610C1450 596 1500 598 1512 606L1516 638H1444Z"/><path d="M1444 628V676H1452L1458 630ZM1462 630V674H1470L1474 630ZM1494 630L1498 676H1506L1508 630ZM1506 626L1514 674H1522L1518 622Z"/><path d="M1446 616L1424 570L1442 566L1466 606Z"/><path d="M1448 560C1444 548 1424 548 1418 562L1402 572C1404 582 1424 584 1436 580Z"/><path d="M1442 556L1458 544L1454 562Z"/></g><circle cx="1424" cy="565" r="3" fill="#1d1b26"/><circle cx="1404" cy="573" r="3" fill="#1d1b26"/><path d="M1512 606L1526 612L1516 622Z" fill="#fff"/><circle cx="1474" cy="608" r="3" fill="#e6c4a0"/><circle cx="1486" cy="614" r="3" fill="#e6c4a0"/><circle cx="1464" cy="617" r="3" fill="#e6c4a0"/></g>` },
    { at: 780, x: 1000, where: 'sky', name: 'Weihnachtsmann am Himmel', svg: () => `<g class="fly"><path d="M930 330C980 318 1020 322 1064 312" stroke="#6b452e" stroke-width="3" fill="none"/>
        <path d="M850 330H926C930 350 920 362 900 362H872C856 362 850 350 850 330Z" fill="#c3203a"/><path d="M846 374H930C944 374 946 360 938 356" stroke="#ffd27a" stroke-width="5" fill="none" stroke-linecap="round"/>${put('weihnachtsmann', 862, 282, 54)}
        ${[1000, 1070].map(x => `<g fill="#8a5a3c"><ellipse cx="${x}" cy="318" rx="24" ry="11"/><path d="M${x + 14} 314L${x + 28} 292L${x + 40} 298L${x + 24} 322Z"/><path d="M${x - 16} 324L${x - 32} 344M${x - 8} 326L${x - 16} 346M${x + 12} 326L${x + 28} 342M${x + 18} 322L${x + 38} 332M${x + 30} 292L${x + 24} 274M${x + 32} 292L${x + 40} 274" stroke="#8a5a3c" stroke-width="4.500" stroke-linecap="round"/></g>`).join('')}<circle cx="1111" cy="299" r="5" fill="#ff5a5a"/></g>` },
    { at: 920, x: 740, where: 'sky', name: 'Sternbild Herz', svg: () => {
      const p = [[740, 372], [684, 322], [670, 272], [700, 238], [740, 266], [780, 238], [810, 272], [796, 322]];
      return `<path d="M${p.map(a => a.join(' ')).join('L')}Z" stroke="#ffe9b8" stroke-width="2" fill="#ffd27a" fill-opacity=".1"/>` + p.map(([x, y]) => `<path d="M${x} ${y - 11}L${x + 3} ${y - 3}L${x + 11} ${y}L${x + 3} ${y + 3}L${x} ${y + 11}L${x - 3} ${y + 3}L${x - 11} ${y}L${x - 3} ${y - 3}Z" fill="#fff3cf"/>`).join('');
    } }
  ];

  const base = {
    sky: () => `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3261"/><stop offset=".45" stop-color="#5470a6"/><stop offset=".72" stop-color="#f2b5a7"/><stop offset="1" stop-color="#ffdcb8"/></linearGradient>
      <radialGradient id="glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
      <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9eef8"/><stop offset="1" stop-color="#8fb4dc"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#sky)"/>
      ${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 367 + 90) % 1600}" cy="${(i * 97) % 330 + 20}" r="${1 + (i % 3) * 0.7}" fill="#fff" opacity="${0.4 + (i % 4) * 0.15}"/>`).join('')}
      ${WW.night ? '' : '<g class="moon"><circle cx="1250" cy="300" r="82" fill="#ffeccb" opacity=".2"/><circle cx="1250" cy="300" r="52" fill="#fff3da"/><circle cx="1234" cy="288" r="9" fill="#f3dcb8"/><circle cx="1266" cy="314" r="13" fill="#f3dcb8"/></g>'}`,
    back: () => `<path d="M0 500L150 390L260 470L420 350L580 480L720 400L880 490L1050 370L1200 480L1370 390L1600 510V900H0Z" fill="#8d9bc8"/>
      <path d="M420 350L484 402L450 398L424 420L398 396L362 402ZM1050 370L1110 414L1072 408L1046 430L1022 404L990 412ZM150 390L196 424L160 418L136 434L112 418ZM1370 390L1430 422L1384 416L1356 432L1324 416Z" fill="#eef1fb"/>
      <path d="M0 560C220 480 420 540 640 520C900 490 1180 560 1600 490V900H0Z" fill="#b9c5e6"/>
      ${[[40, 580, 130], [190, 556, 110], [250, 566, 150], [330, 560, 100], [480, 566, 130], [980, 566, 120], [1050, 572, 160], [1110, 566, 110], [1320, 560, 140], [1540, 556, 150], [1590, 570, 120]].map(a => fir(...a, '#4d6b93', 0)).join('')}
      <path d="M0 640C260 560 500 620 800 610C1100 590 1360 640 1600 580V900H0Z" fill="#dde4f6"/>
      ${[[170, 690, 230], [330, 676, 180], [1060, 648, 170], [1130, 640, 130], [1360, 650, 190]].map(a => fir(...a, '#2c5f68')).join('')}
      <ellipse cx="1200" cy="704" rx="262" ry="46" fill="#fff"/><ellipse cx="1200" cy="706" rx="246" ry="38" fill="url(#ice)"/><path d="M1040 700L1130 690M1250 722L1360 708M1110 724L1170 718" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`,
    house: () => `<ellipse cx="660" cy="742" rx="190" ry="20" fill="#a9b7de" opacity=".7"/>
      <rect x="680" y="492" width="34" height="90" fill="#7b4a3a"/><rect x="674" y="484" width="46" height="14" rx="7" fill="#fff"/>
      <rect x="552" y="610" width="216" height="130" fill="#8d5238"/><path d="M660 536L768 622H552Z" fill="#9d6044"/><path d="M552 640H768M552 664H768M552 688H768M552 712H768" stroke="#713f2b" stroke-width="3"/>
      <path d="M660 508L806 624C800 640 786 640 776 632L660 546L544 632C534 640 520 640 514 624Z" fill="#fff"/><path d="M544 632L660 546L776 632" stroke="#c4cfec" stroke-width="4" fill="none"/>
      <path d="M696 740V682C696 660 744 660 744 682V740Z" fill="#285f56"/><circle cx="720" cy="692" r="11" fill="none" stroke="#e2465a" stroke-width="6"/><circle cx="737" cy="712" r="3" fill="#ffd27a"/>
      <g class="polly" role="button" tabindex="0" aria-label="Papagei im Fenster"><rect x="566" y="634" width="112" height="98" fill="#fff" opacity="0"/><rect x="574" y="640" width="96" height="84" rx="6" fill="#ffd27a"/><g class="pollybird">${put('graupapagei', 584, 642, 78)}</g><rect x="574" y="640" width="96" height="84" rx="6" fill="none" stroke="#fff" stroke-width="7"/><rect x="566" y="722" width="112" height="10" rx="5" fill="#fff"/></g>`,
    front: () => `<path d="M0 760C200 700 420 760 640 744C860 730 940 790 1160 768C1340 750 1480 700 1600 720V900H0Z" fill="#f5f6fd"/><path d="M0 830C260 790 420 850 720 822C1020 800 1260 860 1600 800V900H0Z" fill="#fffffe"/>
      ${fir(110, 830, 430, '#1f4a52')}<path d="M110 580L176 572" stroke="#4a3540" stroke-width="9" stroke-linecap="round"/>
      ${[190, 250, 310].map(x => `<rect x="${x}" y="716" width="16" height="84" rx="4" fill="#8d5238"/><rect x="${x - 4}" y="710" width="24" height="12" rx="6" fill="#fff"/>`).join('')}<path d="M176 744H342M176 774H342" stroke="#8d5238" stroke-width="10" stroke-linecap="round"/><path d="M180 738H338" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      <path d="M1600 900H1520C1548 760 1530 640 1600 470Z" fill="#5a4048"/><path d="M1575 580C1500 540 1420 572 1320 562M1440 565L1390 530M1556 640C1510 630 1490 640 1450 625" stroke="#5a4048" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M1540 555C1480 545 1420 562 1330 554" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`
  };

  WW.ITEMS = ITEMS;
  WW.scene = flakes => {
    const layer = w => ITEMS.map((it, i) => it.where === w && flakes >= it.at ? `<g class="item" data-item="${i}">${it.svg()}</g>` : '').join('');
    const n = WW.night ? WW.nightScene : null, t = n ? WW.tint : x => x;
    return t(base.sky()) + (n ? n.moon() : '') + layer('sky') + t(base.back()) + (n ? n.back() : '') + t(base.house()) + layer('far') + (n ? n.fog() : '') + t(base.front()) + (n ? n.front() : WW.secretRose(WW.found)) + layer('near');
  };
})();
