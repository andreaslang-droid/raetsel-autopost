// Alle Texte an einer Stelle. Einstiege, Teaser und Hashtags wechseln täglich nach Fallnummer.
export const TEXTE = {
  de: {
    // Kurze Frage über dem Falltitel im ersten Bild
    hooks: ['Wer war es?', 'Wer lügt hier?', 'Wer steckt dahinter?', '4 Verdächtige. 1 Lüge.', 'Löst du diesen Fall?'],
    fall: 'Fall', spur: 'Heiße Spur', band: 'TATORT · NICHT BETRETEN ·', frage: 'Wer dort war, hat es getan.',
    hinweis: 'Hinweis 1 von 6', tatortZeile: 'Tatort', warnung: 'Aber: Genau einer der sechs Hinweise ist gelogen.',
    cta: 'Wen verdächtigst du?', cta2: 'Und wie lautet der Code? Schreib beides in die Kommentare.', link: 'Alle drei Rätsel gratis:\nLink im Profil',
    // Kiosk-Einstieg und Tresor (nur wenn der Tresor geladen werden konnte; sonst gelten ctaOhne/linkOhne)
    kiosk: 'Logic Kiosk', kioskZeile: 'Drei Rätsel. Jeden Tag neu.', kioskUnten: 'Gratis auf logickiosk.com', preis: '0,00 €',
    fallName: 'Der 5\u2011Minuten\u2011Fall', tresorName: 'Der Tresor', phantomName: 'Das Phantombild', ytTresor: 'Tresor-Code – Löst du beide?',
    tresorTitel: (n) => `Knacke den ${n}-stelligen Code.`, tresorText: 'Jede Ziffer kommt nur einmal vor. Diese Versuche gab es schon:',
    tresorMehr: (n) => `${n} weitere Hinweise warten im Spiel.`, tresorFrage: 'Wie lautet der Code?',
    ctaOhne: 'Schreib es in die Kommentare.', linkOhne: 'Hinweise 2–6 + Auflösung:\nLink im Profil',
    // Beschreibung unter dem Video
    teaser: [
      'Vier Verdächtige, sechs Hinweise, einer davon ist gelogen. Wen verdächtigst du?',
      'Einer der vier war es. Aber Vorsicht: Ein Hinweis lügt. Wer ist dein Verdacht?',
      'Sechs Hinweise, eine Lüge, ein Täter. Hast du ihn schon entlarvt?',
      'Wer war am Tatort? Schreib deinen Tipp in die Kommentare.',
      'Nur einer sagt nicht die Wahrheit. Findest du heraus, wer es war?'
    ],
    schluss: 'Hinweise 2 bis 6 und die Auflösung: Link im Profil.',
    // Beschreibung, wenn auch der Tresor im Video ist
    einstieg: 'Drei Rätsel aus dem Logic Kiosk, jeden Tag neu. Zwei davon stecken in diesem Video:',
    tresorPost: (n, z) => `🔐 Der Tresor #${n}: Knacke den ${z}-stelligen Code. Drei Versuche anderer Leute siehst du im Video. Welcher Code öffnet den Tresor?`,
    schlussBeide: 'Schreib deinen Verdacht und den Code in die Kommentare. Alle Hinweise, beide Rätsel und dazu das Phantombild, ein tägliches Malrätsel, gratis: Link im Profil (logickiosk.com).',
    // Wörter, die vor dem eigentlichen Ort stehen und nicht in den Hashtag gehören
    fuellwoerter: ['an', 'am', 'im', 'in', 'auf', 'bei', 'beim', 'vor', 'hinter', 'unter', 'über', 'neben', 'zwischen', 'der', 'die', 'das', 'dem', 'den', 'des', 'einer', 'einem', 'einen', 'eine', 'ein', 'zum', 'zur'],
    tags: {
      fest: ['#rätsel', '#krimi'],
      tresor: ['#zahlenrätsel', '#logickiosk'],
      wechsel: ['#logikrätsel', '#knobeln', '#detektiv', '#krimirätsel', '#denksport', '#rätselspaß', '#gehirnjogging', '#whodunit', '#mystery', '#rätselzeit'],
      // Passend zum Fall: Suchmuster im Titel, Text oder Tatort
      ort: [
        [/flughafen|gepäck|sicherheitskontrolle|zoll|flug/i, '#flughafen'],
        [/museum|ausstellung|gemälde/i, '#museum'],
        [/hotel|rezeption/i, '#hotel'],
        [/zug|bahnhof|gleis/i, '#bahnhof'],
        [/schule|klasse|lehrer/i, '#schule'],
        [/küche|restaurant|koch/i, '#restaurant'],
        [/weihnacht|advent|schnee/i, '#weihnachten'],
        [/schiff|hafen|kreuzfahrt/i, '#hafen']
      ]
    }
  },
  en: {
    hooks: ['Who did it?', 'Who is lying?', 'Who is behind it?', '4 suspects. 1 lie.', 'Can you solve this case?'],
    fall: 'Case', spur: 'Hot lead', band: 'CRIME SCENE · DO NOT CROSS ·', frage: 'Whoever was there did it.',
    hinweis: 'Clue 1 of 6', tatortZeile: 'Crime scene', warnung: 'But: exactly one of the six clues is a lie.',
    cta: 'Who do you suspect?', cta2: 'And what is the code? Tell us both in the comments.', link: 'All three puzzles free:\nlink in bio',
    kiosk: 'Logic Kiosk', kioskZeile: 'Three puzzles. New every day.', kioskUnten: 'Free at logickiosk.com', preis: '€0.00',
    fallName: 'The 5\u2011Minute Case', tresorName: 'The Safe', phantomName: 'The Sketch', ytTresor: 'the safe code – can you solve both?',
    tresorTitel: (n) => `Crack the ${n}-digit code.`, tresorText: 'Each digit appears only once. These attempts were made:',
    tresorMehr: (n) => `${n} more clues are waiting in the game.`, tresorFrage: 'What is the code?',
    ctaOhne: 'Tell us in the comments.', linkOhne: 'Clues 2–6 + solution:\nlink in bio',
    teaser: [
      'Four suspects, six clues, and one of them is a lie. Who do you suspect?',
      'One of these four did it. But careful: one clue is lying. Who is your suspect?',
      'Six clues, one lie, one culprit. Have you caught them yet?',
      'Who was at the scene? Drop your guess in the comments.',
      'Only one of them is not telling the truth. Can you work out who did it?'
    ],
    schluss: 'Clues 2 to 6 and the solution: link in bio.',
    einstieg: 'Three puzzles from the Logic Kiosk, new every day. Two of them are in this video:',
    tresorPost: (n, z) => `🔐 The Safe #${n}: Crack the ${z}-digit code. The video shows three attempts by other people. Which code opens the safe?`,
    schlussBeide: 'Drop your suspect and the code in the comments. All clues, both puzzles and The Sketch, a daily picture logic puzzle, for free: link in bio (logickiosk.com).',
    fuellwoerter: ['at', 'in', 'on', 'by', 'near', 'behind', 'under', 'inside', 'outside', 'next', 'to', 'the', 'a', 'an', 'of'],
    tags: {
      fest: ['#mystery', '#puzzle'],
      tresor: ['#codebreaker', '#logickiosk'],
      wechsel: ['#logicpuzzle', '#detective', '#whodunit', '#brainteaser', '#riddle', '#puzzletime', '#crimepuzzle', '#braingames', '#mysterygame', '#thinkfast'],
      ort: [
        [/airport|luggage|security|customs|flight/i, '#airport'],
        [/museum|exhibit|painting/i, '#museum'],
        [/hotel|reception/i, '#hotel'],
        [/train|station|platform/i, '#trainstation'],
        [/school|class|teacher/i, '#school'],
        [/kitchen|restaurant|chef/i, '#restaurant'],
        [/christmas|advent|snow/i, '#christmas'],
        [/ship|harbou?r|cruise/i, '#cruise']
      ]
    }
  }
};

// Hashtag aus dem Tatort: "an der Sicherheitskontrolle" -> #sicherheitskontrolle, "at the security check" -> #securitycheck
export function tatortTag(sprache, tatort) {
  const T = TEXTE[sprache];
  const woerter = tatort.split(/\s+/).filter(w => w && !T.fuellwoerter.includes(w.toLowerCase()));
  // Deutsch: erstes großgeschriebenes Wort ist der Ort ("in der alten Bibliothek" -> Bibliothek)
  const ort = sprache === 'de' ? (woerter.find(w => /^\p{Lu}/u.test(w)) ?? woerter.at(-1)) : woerter.slice(0, 3).join('');
  const tag = (ort ?? '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  return tag.length > 2 ? '#' + tag : null;
}

export const grossAnfang = s => s[0].toUpperCase() + s.slice(1);

// Hashtags: feste, Tatort, passende Oberbegriffe zum Ort, dazu wechselnde
export function hashtags(sprache, f, mitTresor = false) {
  const T = TEXTE[sprache], inhalt = `${f.titel} ${f.text} ${f.tatort}`;
  const ort = T.tags.ort.filter(([muster]) => muster.test(inhalt)).map(([, tag]) => tag).slice(0, 2);
  const w = T.tags.wechsel, wechsel = [0, 1, 2].map(i => w[(f.nr * 3 + i) % w.length]);
  const tresor = mitTresor ? T.tags.tresor : [];
  return [...new Set([...T.tags.fest, ...tresor, tatortTag(sprache, f.tatort), ...ort, ...wechsel].filter(Boolean))].slice(0, mitTresor ? 10 : 8);
}

// Beschreibung für den Post
// Mit Tresor (tr = { nr, ziffern }): Kiosk-Einstieg, Fall, Tresor, gemeinsamer Schluss
export function postText(sprache, f, tr) {
  const T = TEXTE[sprache];
  const teaser = T.teaser[f.nr % T.teaser.length];
  if (!tr) return `${f.titel} 🔍\n\n${f.text}\n📍 ${T.tatortZeile}: ${grossAnfang(f.tatort)}\n\n${teaser}\n\n${T.schluss}\n\n${hashtags(sprache, f).join(' ')}`;
  return `${T.einstieg}\n\n🔍 ${T.fallName.replace(/\u2011/g, '-')} #${f.nr}: ${f.titel}\n${f.text}\n📍 ${T.tatortZeile}: ${grossAnfang(f.tatort)}\n${teaser}\n\n${T.tresorPost(tr.nr, tr.ziffern)}\n\n${T.schlussBeide}\n\n${hashtags(sprache, f, true).join(' ')}`;
}

// YouTube-Titel (höchstens 100 Zeichen)
export function ytTitel(sprache, f, tr) {
  const T = TEXTE[sprache];
  const t = tr ? `${f.titel} + ${T.ytTresor} #shorts` : `${f.titel} – ${T.hooks[0]} #shorts`;
  return t.slice(0, 100);
}

// Erklärvideo: wie das Spiel funktioniert
export const ERKLAER = {
  de: {
    version: 'v1', // hochzählen, wenn ein neues Erklärvideo noch einmal gepostet werden soll
    titel: 'So funktioniert der 5-Minuten-Fall',
    t: {
      s0marke: 'So geht’s', s0titel: 'Der 5-Minuten-Fall', s0text: 'Jeden Tag ein neuer Krimi zum Mitraten. In 30 Sekunden erklärt.',
      s1marke: '1 · Etwas ist passiert', s1titel: '4 Verdächtige.\n4 Orte.\n4 Gegenstände.', s1text: 'Jede Person war zur Tatzeit an einem anderen Ort und hatte etwas anderes dabei.',
      s2marke: '2 · Heiße Spur', s2titel: 'Wer am Tatort war, hat es getan.', s2spur: 'Heiße Spur: an der Sicherheitskontrolle', s2text: 'Du musst also herausfinden, wer dort war.',
      s3marke: '3 · Hinweise', s3titel: '6 Hinweise. Genau einer lügt.', verdeckt: 'Noch verdeckt', s3text: 'Je weniger Hinweise du aufdeckst, desto mehr Punkte.',
      s4marke: '4 · Kombinieren', s4titel: 'Notiere, wer wo war.', s4text: 'Tipp: Such zwei Hinweise, die sich widersprechen. Einer davon ist die Lüge.',
      s5marke: '5 · Anklagen', s5titel: 'Tippe auf deinen Verdacht.', s5text: 'Du hast zwei Versuche. Mit nur einem Hinweis gibt es 100 Punkte.',
      s6titel: 'Schaffst du den heutigen Fall?', s6text: 'Jeden Tag um Mitternacht ein neuer Fall. Kostenlos und ohne Anmeldung.', s6link: 'Zum Fall:\nLink im Profil'
    },
    post: seite => `So funktioniert der 5-Minuten-Fall 🔍\n\nJeden Tag ein neuer Krimi: 4 Verdächtige, 4 Orte, 4 Gegenstände und 6 Hinweise. Genau einer davon ist gelogen. Wer am Ort der heißen Spur war, hat es getan.\n\nJe weniger Hinweise du brauchst, desto mehr Punkte. Schaffst du es mit nur einem?\n\nKostenlos und ohne Anmeldung: Link im Profil (${seite}).\n\n#rätsel #krimi #logikrätsel #krimirätsel #detektiv #knobeln #denksport #rätselspaß`
  }
};

// Lösungsvideo mit Sprecher (Lernbeispiel). text = Untertitel, sprache = abweichende Aussprache für die Stimme.
// Ereignisse im Bild hängen an der Nummer des Satzes (satz: 0 = erster Satz der Szene).
const ja = (p, art, i, satz) => ({ p, [art]: i, satz });
export const LOESUNG = {
  de: {
    version: 'v2', // v1 = Männerstimme (Thorsten), v2 = Frauenstimme (Kerstin); diese Version wird gepostet
    titel: 'Ein Hinweis lügt – so findest du ihn 🔍 Krimirätsel gelöst',
    t: { verdeckt: 'Noch verdeckt', luege: 'LÜGE', taeter: 'Täter', link: 'Zum Fall:\nLink im Profil', adresse: 'mystery.logickiosk.com', orte: 'Orte', dinge: 'Gegenstände' },
    szenen: [
      { art: 'titel', marke: 'Lösungsweg', titel: 'So knackst du jeden Fall', saetze: [
        { text: 'Ein Hinweis lügt. Aber welcher?' },
        { text: 'Ich zeige dir Schritt für Schritt, wie du jeden Fall knackst.' }] },
      { art: 'fall', marke: 'Lernbeispiel', spurAb: 1, saetze: [
        { text: 'Der Fall: Beim Weinabend in der Villa ist der Korkenzieher verschwunden.' },
        { text: 'Die heiße Spur führt in den Weinkeller.' },
        { text: 'Wer dort war, hat es getan.' }] },
      { art: 'personen', titel: '4 Verdächtige', listenAb: 1, saetze: [
        { text: 'Vier Verdächtige: Frau Adler, Herr Sommer, Frau Nowak und Herr Falk.' },
        { text: 'Jede Person war an einem anderen Ort und hatte einen anderen Gegenstand dabei.' }] },
      { art: 'hinweise', marke: 'Die 6 Hinweise', titel: 'Genau einer lügt.', aufdecken: true, saetze: [
        { text: 'Das sind die sechs Hinweise. Genau einer davon ist gelogen.' },
        { text: 'Findest du die Lüge selbst? Halte kurz an!' }] },
      { art: 'hinweise', marke: 'Schritt 1', titel: 'Such den Widerspruch.', fokus: [[2, 1], [0, 2], [3, 3]], saetze: [
        { text: 'Schritt eins: Such den Widerspruch.' },
        { text: 'Hinweis 3 sagt: Frau Adler war in der Bibliothek.', sprache: 'Hinweis drei sagt: Frau Adler war in der Bibliothek.' },
        { text: 'Aber laut Hinweis 1 war sie im Wintergarten.', sprache: 'Aber laut Hinweis eins war sie im Wintergarten.' },
        { text: 'Und laut Hinweis 4 war Frau Nowak in der Bibliothek.', sprache: 'Und laut Hinweis vier war Frau Nowak in der Bibliothek.' }] },
      { art: 'hinweise', marke: 'Schritt 1', titel: 'Wer widerspricht zweimal?', fokus: [[2, 0], [0, 0], [3, 0]], luegeAb: 2, saetze: [
        { text: 'Hinweis 3 widerspricht also gleich zwei anderen.', sprache: 'Hinweis drei widerspricht also gleich zwei anderen.' },
        { text: 'Wäre Hinweis 1 gelogen, würden sich 3 und 4 immer noch widersprechen. Das wären zwei Lügen.', sprache: 'Wäre Hinweis eins gelogen, würden sich drei und vier immer noch widersprechen. Das wären zwei Lügen.' },
        { text: 'Also ist Hinweis 3 die Lüge.', sprache: 'Also ist Hinweis drei die Lüge.' },
        { text: 'Alle anderen Hinweise stimmen.' }] },
      { art: 'raster', marke: 'Schritt 2', titel: 'Sammle, was sicher ist.', haken: [ja(0, 'ort', 0, 1), ja(2, 'ort', 2, 2), ja(2, 'ding', 2, 2), ja(1, 'ding', 1, 3)], saetze: [
        { text: 'Schritt zwei: Sammle, was sicher ist.' },
        { text: 'Frau Adler war im Wintergarten.' },
        { text: 'Frau Nowak war in der Bibliothek und hatte das Opernglas.' },
        { text: 'Herr Sommer hatte die Taschenlampe.' }] },
      { art: 'raster', marke: 'Schritt 3', titel: 'Denk weiter.', haken: [ja(0, 'ort', 0, -1), ja(2, 'ort', 2, -1), ja(2, 'ding', 2, -1), ja(1, 'ding', 1, -1), ja(3, 'ding', 3, 3), ja(3, 'ort', 3, 3), ja(0, 'ding', 0, 4)], saetze: [
        { text: 'Schritt drei: Übrig sind Regenschirm und Koffer, für Frau Adler und Herrn Falk.' },
        { text: 'Hinweis 5: Wer den Koffer hatte, war auf der Terrasse.', sprache: 'Hinweis fünf: Wer den Koffer hatte, war auf der Terrasse.' },
        { text: 'Frau Adler war aber im Wintergarten.' },
        { text: 'Also hatte Herr Falk den Koffer und war auf der Terrasse.' },
        { text: 'Und Frau Adler hatte den Regenschirm.' }] },
      { art: 'raster', marke: 'Schritt 4', titel: 'Wer war im Weinkeller?', haken: [ja(0, 'ort', 0, -1), ja(2, 'ort', 2, -1), ja(2, 'ding', 2, -1), ja(1, 'ding', 1, -1), ja(3, 'ding', 3, -1), ja(3, 'ort', 3, -1), ja(0, 'ding', 0, -1), ja(1, 'ort', 1, 1)], saetze: [
        { text: 'Schritt vier: Nur der Weinkeller ist noch frei.' },
        { text: 'Und nur Herr Sommer hat noch keinen Ort.' }] },
      { art: 'loesung', titel: 'Herr Sommer war es!', saetze: [
        { text: 'Herr Sommer war im Weinkeller, also an der heißen Spur.' },
        { text: 'Er war es!' }] },
      { art: 'titel', marke: 'Merke', titel: 'Widerspricht ein Hinweis zwei anderen, ist er die Lüge.', klein: true, saetze: [
        { text: 'Merke: Widerspricht ein Hinweis zwei anderen, ist er die Lüge.' },
        { text: 'Danach kannst du allen anderen Hinweisen vertrauen.' }] },
      { art: 'ende', titel: 'Jetzt bist du dran!', saetze: [
        { text: 'Jetzt bist du dran: Jeden Tag gibt es einen neuen Fall.' },
        { text: 'Den Link findest du im Profil.' },
        { text: 'Schreib in die Kommentare, wie viele Hinweise du gebraucht hast!' }] }
    ],
    post: `Ein Hinweis lügt – aber welcher? 🔍\n\nSo löst du den 5-Minuten-Fall Schritt für Schritt: Widerspruch finden, Lüge entlarven, Täter überführen. Am Beispiel „Der verschwundene Korkenzieher“.\n\nMerke: Widerspricht ein Hinweis zwei anderen, ist er die Lüge.\n\nJeden Tag ein neuer Fall, kostenlos und ohne Anmeldung: Link im Profil. Wie viele Hinweise brauchst du? Schreib es in die Kommentare!\n\n#rätsel #krimi #logikrätsel #krimirätsel #lösungsweg #detektiv #knobeln #denksport`
  }
};

// Langes Erklärvideo für YouTube (Querformat, manuell hochladen). Stimme: Google Cloud TTS de-DE-Chirp3-HD-Leda.
// text = Untertitel, sprache = abweichende Aussprache. zeilen: [Text, ab Satz Nr., Zeichen davor].
// kapitel = Kapitelmarke für die YouTube-Beschreibung.
const sicher = [ja(0, 'ort', 0, -1), ja(2, 'ort', 2, -1), ja(2, 'ding', 2, -1), ja(1, 'ding', 1, -1)];
export const LANGVIDEO = {
  de: {
    version: 'v1',
    titel: 'Ein Hinweis lügt – wer war’s? So funktioniert der 5-Minuten-Fall (Krimi-Logikrätsel erklärt)',
    t: { luege: 'LÜGE', taeter: 'Täter', orte: 'Orte', dinge: 'Gegenstände', adresse: 'mystery.logickiosk.com',
      ende1: 'Jeden Tag ein neuer Fall. Kostenlos und ohne Anmeldung.', ende2: 'Link in der Videobeschreibung' },
    szenen: [
      { kapitel: 'Einleitung', art: 'titel', marke: 'Krimi-Logikrätsel', titel: 'Einer lügt.\nWer war’s?', text: 'Der 5-Minuten-Fall: das tägliche Krimirätsel zum Mitraten', saetze: [
        { text: 'Vier Verdächtige, sechs Hinweise – und einer davon ist gelogen.' },
        { text: 'Kannst du trotzdem herausfinden, wer es war?' },
        { text: 'Willkommen beim 5-Minuten-Fall, dem täglichen Krimirätsel zum Mitraten.', sprache: 'Willkommen beim Fünf-Minuten-Fall, dem täglichen Krimirätsel zum Mitraten.' },
        { text: 'In diesem Video erkläre ich dir die Regeln, wir lösen zusammen einen Fall, und am Ende bekommst du die besten Tipps, um möglichst viele Punkte zu sammeln.' }] },
      { kapitel: 'Was ist der 5-Minuten-Fall?', art: 'punkte', marke: 'Was ist das?', titel: 'Jeden Tag ein neuer Fall', figuren: false,
        zeilen: [['Jeden Tag um Mitternacht ein neuer Fall', 1, '1'], ['Kostenlos und ohne Anmeldung', 2, '2'], ['Im Browser, auf Handy und Computer', 2, '3'], ['In wenigen Minuten gelöst', 3, '4']], saetze: [
        { text: 'Der 5-Minuten-Fall ist ein Logikrätsel im Krimi-Gewand.', sprache: 'Der Fünf-Minuten-Fall ist ein Logikrätsel im Krimi-Gewand.' },
        { text: 'Jeden Tag um Mitternacht wartet ein neuer Fall auf dich.' },
        { text: 'Du spielst kostenlos und ohne Anmeldung, direkt im Browser, auf dem Handy oder am Computer.' },
        { text: 'Und wie der Name schon sagt: Für einen Fall brauchst du meist nur ein paar Minuten.' },
        { text: 'Perfekt für die Kaffeepause oder den Weg zur Arbeit.' }] },
      { kapitel: 'Die Regeln', art: 'punkte', marke: 'Die Regeln', titel: '4 Verdächtige.\n4 Orte. 4 Gegenstände.',
        zeilen: [['Vier Verdächtige', 1], ['Jede Person an einem anderen Ort', 2], ['Jede mit einem anderen Gegenstand', 3]], saetze: [
        { text: 'Jeder Fall beginnt gleich: Etwas ist passiert.' },
        { text: 'Es gibt vier Verdächtige.' },
        { text: 'Zur Tatzeit war jede Person an einem anderen Ort,' },
        { text: 'und jede hatte einen anderen Gegenstand dabei.' },
        { text: 'Kein Ort und kein Gegenstand kommt doppelt vor.' }] },
      { art: 'punkte', marke: 'Die heiße Spur', titel: 'Wer am Tatort war,\nhat es getan.', spur: 'Heiße Spur: im Weinkeller', spurAb: 0, saetze: [
        { text: 'Oben im Fall steht immer die heiße Spur, zum Beispiel: im Weinkeller.' },
        { text: 'Die wichtigste Regel lautet: Wer an diesem Ort war, hat es getan.' },
        { text: 'Du musst also nicht nach Motiven suchen, sondern nur herausfinden, wer an diesem einen Ort war.' }] },
      { art: 'punkte', marke: 'Die Hinweise', titel: '6 Hinweise.\nGenau einer lügt.', figuren: false,
        zeilen: [['Ein Hinweis ist sofort sichtbar', 1, '1'], ['Bis zu fünf weitere kannst du aufdecken', 1, '+5'], ['Genau einer der sechs ist gelogen', 2, '!']], saetze: [
        { text: 'Um das herauszufinden, bekommst du Hinweise.' },
        { text: 'Einen Hinweis siehst du sofort, bis zu fünf weitere kannst du nacheinander aufdecken.' },
        { text: 'Aber Vorsicht: Genau einer der sechs Hinweise ist gelogen.' },
        { text: 'Das ist der Kniff an diesem Rätsel. Du darfst nicht jedem Hinweis blind vertrauen.' }] },
      { art: 'punkte', marke: 'Notieren und anklagen', titel: 'Zwei Versuche.',
        zeilen: [['Notizraster: × für nein, ✓ für ja', 0, '✓'], ['Person antippen, dann „Anklagen“', 2, '›'], ['Du hast zwei Versuche', 3, '2']], saetze: [
        { text: 'Damit du den Überblick behältst, gibt es ein Notizraster.' },
        { text: 'Ein Tipp auf ein Feld setzt ein Kreuz für Nein, zwei Tipps setzen einen Haken für Ja.' },
        { text: 'Wenn du dir sicher bist, tippst du auf eine Person und dann auf Anklagen.' },
        { text: 'Dafür hast du zwei Versuche.' }] },
      { kapitel: 'Punkte sammeln', art: 'punkte', marke: 'Punkte', titel: 'Je weniger Hinweise,\ndesto mehr Punkte.', figuren: false,
        zeilen: [['Mit 1 Hinweis gelöst: 100 Punkte', 1, '100'], ['Jeder weitere Hinweis: minus 12', 2, '−12'], ['Zweiter Versuch: minus 25', 3, '−25'], ['Alle 6 Hinweise, erster Versuch: 40 Punkte', 4, '40']], saetze: [
        { text: 'Und jetzt wird es spannend: Es geht um Punkte.' },
        { text: 'Wer den Fall mit nur einem einzigen Hinweis löst, bekommt 100 Punkte.', sprache: 'Wer den Fall mit nur einem einzigen Hinweis löst, bekommt hundert Punkte.' },
        { text: 'Jeder weitere Hinweis, den du aufdeckst, kostet 12 Punkte.', sprache: 'Jeder weitere Hinweis, den du aufdeckst, kostet zwölf Punkte.' },
        { text: 'Brauchst du den zweiten Versuch, kostet das noch einmal 25 Punkte.', sprache: 'Brauchst du den zweiten Versuch, kostet das noch einmal fünfundzwanzig Punkte.' },
        { text: 'Deckst du alle sechs Hinweise auf und liegst gleich richtig, bleiben also 40 Punkte.', sprache: 'Deckst du alle sechs Hinweise auf und liegst gleich richtig, bleiben also vierzig Punkte.' },
        { text: 'Die große Frage ist jeden Tag: Wie früh traust du dich anzuklagen?' }] },
      { kapitel: 'Beispiel: Der verschwundene Korkenzieher', art: 'fall', marke: 'Beispiel', spurAb: 2, saetze: [
        { text: 'Genug Theorie. Lösen wir zusammen einen Fall.' },
        { text: 'Der verschwundene Korkenzieher: Beim Weinabend in der Villa ist der Korkenzieher verschwunden. Ohne ihn bleibt jede Flasche zu.' },
        { text: 'Die heiße Spur führt in den Weinkeller.' },
        { text: 'Wer im Weinkeller war, hat es getan.' }] },
      { art: 'personen', marke: 'Beispiel', titel: '4 Verdächtige', listenAb: [1, 2], saetze: [
        { text: 'Verdächtig sind Frau Adler, Herr Sommer, Frau Nowak und Herr Falk.' },
        { text: 'Die Orte sind der Wintergarten, der Weinkeller, die Bibliothek und die Terrasse.' },
        { text: 'Und die Gegenstände: ein Regenschirm, eine Taschenlampe, ein Opernglas und ein Koffer.' }] },
      { art: 'hinweise', marke: 'Die 6 Hinweise', titel: 'Genau einer lügt.', aufdecken: true, saetze: [
        { text: 'Im Spiel deckst du die Hinweise nach und nach auf. Für das Beispiel schauen wir uns gleich alle sechs an.' },
        { text: 'Lies sie in Ruhe durch.' },
        { text: 'Wenn du magst, halte das Video jetzt kurz an und versuch es selbst. Welcher Hinweis ist gelogen?' }] },
      { kapitel: 'Lösungsweg', art: 'hinweise', marke: 'Schritt 1', titel: 'Such den Widerspruch.', fokus: [[2, 1], [0, 2], [3, 3]], saetze: [
        { text: 'Schritt eins: Such nach Hinweisen, die nicht zusammenpassen.' },
        { text: 'Hinweis 3 sagt: Frau Adler war in der Bibliothek.', sprache: 'Hinweis drei sagt: Frau Adler war in der Bibliothek.' },
        { text: 'Hinweis 1 sagt aber: Frau Adler war im Wintergarten. Beides kann nicht stimmen.', sprache: 'Hinweis eins sagt aber: Frau Adler war im Wintergarten. Beides kann nicht stimmen.' },
        { text: 'Und es kommt noch besser: Laut Hinweis 4 war Frau Nowak in der Bibliothek. Dort kann aber nur eine Person gewesen sein.', sprache: 'Und es kommt noch besser: Laut Hinweis vier war Frau Nowak in der Bibliothek. Dort kann aber nur eine Person gewesen sein.' }] },
      { art: 'hinweise', marke: 'Schritt 1', titel: 'Wer widerspricht zweimal?', fokus: [[2, 0], [0, 0], [3, 0]], luegeAb: 3, saetze: [
        { text: 'Hinweis 3 widerspricht also gleich zwei anderen Hinweisen.', sprache: 'Hinweis drei widerspricht also gleich zwei anderen Hinweisen.' },
        { text: 'Überleg mal: Wäre Hinweis 1 die Lüge, dann würden sich Hinweis 3 und 4 immer noch widersprechen.', sprache: 'Überleg mal: Wäre Hinweis eins die Lüge, dann würden sich Hinweis drei und vier immer noch widersprechen.' },
        { text: 'Dann gäbe es zwei Lügen, und das ist nicht erlaubt.' },
        { text: 'Also muss Hinweis 3 die Lüge sein.', sprache: 'Also muss Hinweis drei die Lüge sein.' },
        { text: 'Das Schöne daran: Ab jetzt wissen wir, dass alle anderen Hinweise stimmen.' }] },
      { art: 'raster', marke: 'Schritt 2', titel: 'Trag ein, was sicher ist.', haken: [ja(0, 'ort', 0, 1), ja(2, 'ort', 2, 3), ja(2, 'ding', 2, 3), ja(1, 'ding', 1, 4)], saetze: [
        { text: 'Schritt zwei: Trag alles ins Raster ein, was sicher ist.' },
        { text: 'Frau Adler war im Wintergarten. Das gibt einen Haken.' },
        { text: 'Damit scheiden für sie alle anderen Orte aus, und für alle anderen der Wintergarten. Das sind die Kreuze.' },
        { text: 'Frau Nowak war in der Bibliothek und hatte das Opernglas dabei.' },
        { text: 'Und Herr Sommer hatte die Taschenlampe.' }] },
      { art: 'raster', marke: 'Schritt 3', titel: 'Schau, was übrig bleibt.', haken: [...sicher, ja(3, 'ding', 3, 4), ja(3, 'ort', 3, 4), ja(0, 'ding', 0, 5)], saetze: [
        { text: 'Schritt drei: Schau, was übrig bleibt.' },
        { text: 'Regenschirm und Koffer sind noch frei, und nur Frau Adler und Herr Falk haben noch keinen Gegenstand.' },
        { text: 'Hinweis 5 sagt: Wer den Koffer dabeihatte, war auf der Terrasse.', sprache: 'Hinweis fünf sagt: Wer den Koffer dabeihatte, war auf der Terrasse.' },
        { text: 'Frau Adler war aber im Wintergarten. Sie kann den Koffer also nicht gehabt haben.' },
        { text: 'Damit hatte Herr Falk den Koffer, und er war auf der Terrasse.' },
        { text: 'Für Frau Adler bleibt der Regenschirm.' }] },
      { art: 'raster', marke: 'Schritt 4', titel: 'Wer war im Weinkeller?', hell: 1, hellAb: 0, haken: [...sicher, ja(3, 'ding', 3, -1), ja(3, 'ort', 3, -1), ja(0, 'ding', 0, -1), ja(1, 'ort', 1, 2)], saetze: [
        { text: 'Schritt vier: die heiße Spur.' },
        { text: 'Wintergarten, Bibliothek und Terrasse sind vergeben. Frei ist nur noch der Weinkeller.' },
        { text: 'Und die einzige Person ohne Ort ist Herr Sommer.' }] },
      { art: 'loesung', titel: 'Herr Sommer\nwar es!', saetze: [
        { text: 'Herr Sommer war im Weinkeller, also genau an der heißen Spur.' },
        { text: 'Er hat den Korkenzieher genommen. Fall gelöst!' }] },
      { art: 'punkte', marke: 'Rückblick', titel: 'Wie viele Hinweise\nbraucht man?', figuren: false,
        zeilen: [['Hinweis 6 war gar nicht nötig', 0, '6'], ['5 Hinweise: eindeutig, 52 Punkte', 1, '52'], ['4 Hinweise: Sommer oder Falk?', 2, '?'], ['Mutig geraten: 64 Punkte – oder 39', 3, '64']], saetze: [
        { text: 'Kleiner Rückblick: Hinweis 6 hätten wir gar nicht gebraucht.', sprache: 'Kleiner Rückblick: Hinweis sechs hätten wir gar nicht gebraucht.' },
        { text: 'Mit fünf Hinweisen war der Fall schon eindeutig. Das hätte 52 Punkte gebracht.', sprache: 'Mit fünf Hinweisen war der Fall schon eindeutig. Das hätte zweiundfünfzig Punkte gebracht.' },
        { text: 'Nach vier Hinweisen wäre nur noch offen gewesen: Herr Sommer oder Herr Falk?' },
        { text: 'Wer da mutig rät und richtig liegt, bekommt 64 Punkte. Wer danebenliegt, braucht den zweiten Versuch und hat noch 39.', sprache: 'Wer da mutig rät und richtig liegt, bekommt vierundsechzig Punkte. Wer danebenliegt, braucht den zweiten Versuch und hat noch neununddreißig.' }] },
      { kapitel: 'Tipps', art: 'punkte', marke: 'Tipps', titel: 'So wirst du besser.', figuren: false,
        zeilen: [['Such zuerst nach Widersprüchen', 1, '1'], ['Kein Widerspruch? Nimm probeweise eine Lüge an', 2, '2'], ['Nutze das Notizraster', 3, '3'], ['Nur die heiße Spur zählt', 4, '4']], saetze: [
        { text: 'Hier noch die wichtigsten Tipps auf einen Blick.' },
        { text: 'Erstens: Such zuerst nach Widersprüchen. Zwei Hinweise, die nicht zusammenpassen, verraten dir, wo die Lüge steckt.' },
        { text: 'Zweitens: Findest du keinen Widerspruch, nimm probeweise an, ein bestimmter Hinweis sei gelogen, und prüf, ob der Rest zusammenpasst.' },
        { text: 'Drittens: Nutze das Notizraster. Jedes Kreuz grenzt die Möglichkeiten weiter ein.' },
        { text: 'Und viertens: Denk an die heiße Spur. Du musst nicht alles wissen, nur wer an diesem einen Ort war.' }] },
      { kapitel: 'Hilfe, wenn du nicht weiterkommst', art: 'punkte', marke: 'Hilfe', titel: 'Kommst du nicht weiter?', figuren: false,
        zeilen: [['„Lüge eingrenzen“: minus 10 Punkte', 1, '−10'], ['„Lüge verraten“: minus 20 Punkte', 2, '−20'], ['Aufgeben: 0 Punkte, dafür der ganze Lösungsweg', 3, '0']], saetze: [
        { text: 'Und wenn du mal gar nicht weiterkommst? Dann gibt es Hilfe.' },
        { text: 'Lüge eingrenzen nennt dir für zehn Punkte zwei Hinweise, von denen einer gelogen ist.' },
        { text: 'Lüge verraten zeigt dir direkt die Lüge, für insgesamt zwanzig Punkte.' },
        { text: 'Und wenn gar nichts mehr geht, kannst du aufgeben. Dann gibt es keine Punkte, aber du siehst Schritt für Schritt, wie man auf die Lösung gekommen wäre, genau wie in diesem Video.' }] },
      { kapitel: 'Jeden Tag ein neuer Fall', art: 'punkte', marke: 'Jeden Tag', titel: 'Sammle Punkte.\nJeden Tag.', figuren: false,
        zeilen: [['Neuer Fall um Mitternacht', 0, '1'], ['Serie: Tag für Tag dranbleiben', 1, '2'], ['Vergleich: Wie schneidest du ab?', 2, '3'], ['Die letzten 7 Tage nachspielen', 3, '4'], ['Ergebnis mit Freunden teilen', 4, '5']], saetze: [
        { text: 'Das Beste zum Schluss: Jeden Tag um Mitternacht gibt es einen neuen Fall.' },
        { text: 'Löst du jeden Tag einen Fall, wächst deine Serie. Wie viele Tage schaffst du am Stück?' },
        { text: 'Nach jedem Fall siehst du, wie viele heute schon mitgerätselt haben und wie du im Vergleich zu den anderen abschneidest.' },
        { text: 'Einen Tag verpasst? Die Fälle der letzten sieben Tage kannst du nachspielen.' },
        { text: 'Und dein Ergebnis kannst du mit Freunden teilen, ohne die Lösung zu verraten.' }] },
      { kapitel: 'Jetzt mitspielen', art: 'ende', titel: 'Jetzt bist du dran!', linkAb: 1, saetze: [
        { text: 'Jetzt bist du dran!' },
        { text: 'Den heutigen Fall findest du auf mystery.logickiosk.com. Den Link findest du auch in der Videobeschreibung.', sprache: 'Den heutigen Fall findest du auf mystery punkt logic kiosk punkt com. Den Link findest du auch in der Videobeschreibung.' },
        { text: 'Schreib mir in die Kommentare, mit wie vielen Hinweisen du das Beispiel gelöst hättest.' },
        { text: 'Und wenn dir das Video gefallen hat, abonniere den Kanal. Viel Spaß beim Ermitteln!' }] }
    ],
    beschreibung: (seite, kapitel) => `Ein Hinweis lügt – aber welcher? 🔍 In diesem Video erkläre ich dir den 5-Minuten-Fall, das tägliche Krimi-Logikrätsel: die Regeln, ein komplettes Beispiel mit Lösungsweg und die besten Tipps für möglichst viele Punkte.

▶ Jetzt mitspielen, kostenlos und ohne Anmeldung: ${seite}

Jeden Tag um Mitternacht ein neuer Fall: 4 Verdächtige, 4 Orte, 4 Gegenstände und 6 Hinweise – genau einer davon ist gelogen. Wer am Ort der heißen Spur war, hat es getan. Je weniger Hinweise du brauchst, desto mehr Punkte bekommst du.

Kapitel:
${kapitel}

Mit wie vielen Hinweisen hättest du das Beispiel gelöst? Schreib es in die Kommentare!

#rätsel #krimi #logikrätsel #krimirätsel #denksport #knobeln #detektiv`
  }
};
