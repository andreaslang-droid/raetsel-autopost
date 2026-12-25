// Alle Texte an einer Stelle. Einstiege, Teaser und Hashtags wechseln täglich nach Fallnummer.
export const TEXTE = {
  de: {
    hooks: ['4 Verdächtige. 1 Lüge.', 'Wer von ihnen war es?', 'Einer dieser Hinweise lügt.', 'Löst du diesen Fall in 5 Minuten?'],
    fall: 'Fall', spur: 'Heiße Spur', frage: 'Wer dort war, hat es getan.',
    hinweis: 'Hinweis 1 von 6', warnung: 'Aber: Genau einer der sechs Hinweise ist gelogen.',
    cta: 'Wen verdächtigst du?', cta2: 'Schreib es in die Kommentare.', link: 'Alle Hinweise: Link im Profil', gratis: 'Jeden Tag ein neuer Fall',
    // Beschreibung unter dem Video
    teaser: [
      'Vier Verdächtige, sechs Hinweise, einer davon ist gelogen. Wen verdächtigst du?',
      'Einer der vier war es. Aber Vorsicht: Ein Hinweis lügt. Wer ist dein Verdacht?',
      'Sechs Hinweise, eine Lüge, ein Täter. Hast du ihn schon entlarvt?',
      'Wer war am Tatort? Schreib deinen Tipp in die Kommentare.',
      'Nur einer sagt nicht die Wahrheit. Findest du heraus, wer es war?'
    ],
    schluss: 'Alle Hinweise und die Lösung: Link im Profil.',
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
    hooks: ['4 suspects. 1 lie.', 'Which one of them did it?', 'One of these clues is a lie.', 'Can you crack this in 5 minutes?'],
    fall: 'Case', spur: 'Hot lead', frage: 'Whoever was there did it.',
    hinweis: 'Clue 1 of 6', warnung: 'But: exactly one of the six clues is a lie.',
    cta: 'Who do you suspect?', cta2: 'Tell us in the comments.', link: 'All clues: link in bio', gratis: 'A new case every day',
    teaser: [
      'Four suspects, six clues, and one of them is a lie. Who do you suspect?',
      'One of these four did it. But careful: one clue is lying. Who is your suspect?',
      'Six clues, one lie, one culprit. Have you caught them yet?',
      'Who was at the scene? Drop your guess in the comments.',
      'Only one of them is not telling the truth. Can you work out who did it?'
    ],
    schluss: 'All clues and the solution: link in bio.',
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

// Hashtags ohne KI: feste, dazu passende zum Ort und drei wechselnde
export function autoTags(T, f) {
  const inhalt = `${f.titel} ${f.text} ${f.tatort}`;
  const ort = T.tags.ort.filter(([muster]) => muster.test(inhalt)).map(([, tag]) => tag).slice(0, 2);
  const w = T.tags.wechsel, wechsel = [0, 1, 2].map(i => w[(f.nr * 3 + i) % w.length]);
  return [...ort, ...wechsel];
}

// Beschreibung für den Post
export function postText(sprache, f) {
  const T = TEXTE[sprache];
  const teaser = T.teaser[f.nr % T.teaser.length];
  const tags = [...new Set([...T.tags.fest, ...autoTags(T, f)])].slice(0, 8);
  return `${f.titel} 🔍\n\n${f.text}\n\n${teaser}\n\n${T.schluss}\n\n${tags.join(' ')}`;
}
