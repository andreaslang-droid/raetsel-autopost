// Alle Texte an einer Stelle. Einstiege, Teaser und Hashtags wechseln täglich nach Fallnummer.
export const TEXTE = {
  de: {
    // Kurze Frage über dem Falltitel im ersten Bild
    hooks: ['Wer war es?', 'Wer lügt hier?', 'Wer steckt dahinter?', '4 Verdächtige. 1 Lüge.', 'Löst du diesen Fall?'],
    fall: 'Fall', spur: 'Heiße Spur', frage: 'Wer dort war, hat es getan.',
    hinweis: 'Hinweis 1 von 6', tatortZeile: 'Tatort', warnung: 'Aber: Genau einer der sechs Hinweise ist gelogen.',
    cta: 'Wen verdächtigst du?', cta2: 'Schreib es in die Kommentare.', link: 'Hinweise 2–6 + Auflösung:\nLink im Profil', gratis: 'Jeden Tag ein neuer Fall',
    // Beschreibung unter dem Video
    teaser: [
      'Vier Verdächtige, sechs Hinweise, einer davon ist gelogen. Wen verdächtigst du?',
      'Einer der vier war es. Aber Vorsicht: Ein Hinweis lügt. Wer ist dein Verdacht?',
      'Sechs Hinweise, eine Lüge, ein Täter. Hast du ihn schon entlarvt?',
      'Wer war am Tatort? Schreib deinen Tipp in die Kommentare.',
      'Nur einer sagt nicht die Wahrheit. Findest du heraus, wer es war?'
    ],
    schluss: 'Hinweise 2 bis 6 und die Auflösung: Link im Profil.',
    // Wörter, die vor dem eigentlichen Ort stehen und nicht in den Hashtag gehören
    fuellwoerter: ['an', 'am', 'im', 'in', 'auf', 'bei', 'beim', 'vor', 'hinter', 'unter', 'über', 'neben', 'zwischen', 'der', 'die', 'das', 'dem', 'den', 'des', 'einer', 'einem', 'einen', 'eine', 'ein', 'zum', 'zur'],
    tags: {
      fest: ['#rätsel', '#krimi'],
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
    fall: 'Case', spur: 'Hot lead', frage: 'Whoever was there did it.',
    hinweis: 'Clue 1 of 6', tatortZeile: 'Crime scene', warnung: 'But: exactly one of the six clues is a lie.',
    cta: 'Who do you suspect?', cta2: 'Tell us in the comments.', link: 'Clues 2–6 + solution:\nlink in bio', gratis: 'A new case every day',
    teaser: [
      'Four suspects, six clues, and one of them is a lie. Who do you suspect?',
      'One of these four did it. But careful: one clue is lying. Who is your suspect?',
      'Six clues, one lie, one culprit. Have you caught them yet?',
      'Who was at the scene? Drop your guess in the comments.',
      'Only one of them is not telling the truth. Can you work out who did it?'
    ],
    schluss: 'Clues 2 to 6 and the solution: link in bio.',
    fuellwoerter: ['at', 'in', 'on', 'by', 'near', 'behind', 'under', 'inside', 'outside', 'next', 'to', 'the', 'a', 'an', 'of'],
    tags: {
      fest: ['#mystery', '#puzzle'],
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
export function hashtags(sprache, f) {
  const T = TEXTE[sprache], inhalt = `${f.titel} ${f.text} ${f.tatort}`;
  const ort = T.tags.ort.filter(([muster]) => muster.test(inhalt)).map(([, tag]) => tag).slice(0, 2);
  const w = T.tags.wechsel, wechsel = [0, 1, 2].map(i => w[(f.nr * 3 + i) % w.length]);
  return [...new Set([...T.tags.fest, tatortTag(sprache, f.tatort), ...ort, ...wechsel].filter(Boolean))].slice(0, 8);
}

// Beschreibung für den Post
export function postText(sprache, f) {
  const T = TEXTE[sprache];
  const teaser = T.teaser[f.nr % T.teaser.length];
  return `${f.titel} 🔍\n\n${f.text}\n📍 ${T.tatortZeile}: ${grossAnfang(f.tatort)}\n\n${teaser}\n\n${T.schluss}\n\n${hashtags(sprache, f).join(' ')}`;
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
