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
