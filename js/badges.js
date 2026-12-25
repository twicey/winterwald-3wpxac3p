/* Abzeichen: have() liefert den aktuellen Wert, goal das Ziel */
(() => {
  const BIRDS = ['graupapagei', 'rotkehlchen', 'blaumeise', 'kohlmeise', 'dompfaff', 'schneeeule', 'buntspecht', 'zaunkoenig', 'seidenschwanz', 'turteltauben'];
  const storms = s => s.stats.by[18]?.n || 0;
  WW.BADGES = [
    ['spuren', 'schlittschuhe', 'Erste Spuren im Schnee', 'Eine Runde spielen', 1, s => s.rounds],
    ['stammgast', 'huette', 'Stammgast im Winterwald', '25 Runden spielen', 25, s => s.rounds],
    ['koenigin', 'schneekugel', 'Winterkönigin', '100 Runden spielen', 100, s => s.rounds],
    ['paare100', 'handschuhe', 'Hundert Paare', '100 Paare finden', 100, s => s.stats.pairs],
    ['paare1000', 'mistelzweig', 'Tausend Paare', '1000 Paare finden', 1000, s => s.stats.pairs],
    ['herzen', 'lebkuchenherz', 'Volles Herz', 'Eine Runde mit 3 Herzen schaffen', 1, s => s.stats.hearts],
    ['herzen20', 'turteltauben', 'Herzenssache', '20 Runden mit 3 Herzen schaffen', 20, s => s.stats.hearts],
    ['serie4', 'rentier', 'Gute Nase', '4 Paare in Folge finden', 4, s => s.stats.streak],
    ['serie7', 'schneeeule', 'Eulenblick', '7 Paare in Folge finden', 7, s => s.stats.streak],
    ['baelle', 'schneebaelle', 'Schneeballschlacht', '20 Schneebälle werfen', 20, s => s.stats.balls],
    ['papagei', 'graupapagei', 'Papageienflüsterin', '20-mal den Papagei fragen', 20, s => s.stats.polly],
    ['allein', 'laterne', 'Eigenes Licht', 'Groß oder Sturm ohne Hilfe schaffen', 1, s => s.stats.solo],
    ['voegel', 'rotkehlchen', 'Vogelfreundin', 'Alle 10 Vogelmotive finden', 10, s => BIRDS.filter(b => s.found[b]).length],
    ['album', 'weihnachtsmann', 'Album komplett', 'Alle 24 Motive finden', 24, s => WW.MOTIFS.filter(m => s.found[m.id]).length],
    ['sturm', 'schneemann', 'Sturmerprobt', 'Einen Sturm schaffen', 1, storms],
    ['sturm10', 'kakao', 'Ruhe im Sturm', '10 Stürme schaffen', 10, storms],
    ['tage7', 'zaunkoenig', 'Sieben Wintertage', 'An 7 Tagen spielen', 7, s => s.stats.days],
    ['tage24', 'tannenbaum', 'Adventskalender', 'An 24 Tagen spielen', 24, s => s.stats.days],
    ['nacht', 'rabe', 'Schwarz Nr. 1', 'Eine Runde um Mitternacht spielen', 1, s => s.stats.nights],
    ['nachtalbum', 'fledermaus', 'Kind der Nacht', 'Alle 6 Mitternachtsmotive finden', 6, s => WW.NIGHT.filter(m => s.found[m.id]).length],
    ['komm', 'dornenherz', 'Komm zu mir', 'Die Turteltauben um Mitternacht finden', 1, s => s.stats.doves],
    ['freitag', 'schwarzerose', 'Freitags verliebt', 'An einem Freitag spielen', 1, s => s.stats.fridays]
  ].map(([id, art, name, how, goal, have]) => ({ id, art, name, how, goal, have, secret: ['nacht', 'nachtalbum', 'komm'].includes(id) }));
})();
