// Alle Texte an einer Stelle. Die Einstiege wechseln täglich nach Fallnummer.
export const TEXTE = {
  de: {
    hooks: ['4 Verdächtige. 1 Lüge.', 'Wer von ihnen war es?', 'Einer dieser Hinweise lügt.', 'Löst du diesen Fall in 5 Minuten?'],
    fall: 'Fall', spur: 'Heiße Spur', frage: 'Wer dort war, hat es getan.',
    hinweis: 'Hinweis 1 von 6', warnung: 'Aber: Genau einer der sechs Hinweise ist gelogen.',
    cta: 'Wen verdächtigst du?', cta2: 'Schreib es in die Kommentare.', link: 'Alle Hinweise: Link im Profil', gratis: 'Jeden Tag ein neuer Fall',
    post: f => `${f.titel} 🔍\n\n${f.text}\n\nVier Verdächtige, sechs Hinweise, einer davon ist gelogen. Wen verdächtigst du?\n\nAlle Hinweise und die Lösung: Link im Profil.\n\n#rätsel #logikrätsel #krimi #knobeln #detektiv`
  },
  en: {
    hooks: ['4 suspects. 1 lie.', 'Which one of them did it?', 'One of these clues is a lie.', 'Can you crack this in 5 minutes?'],
    fall: 'Case', spur: 'Hot lead', frage: 'Whoever was there did it.',
    hinweis: 'Clue 1 of 6', warnung: 'But: exactly one of the six clues is a lie.',
    cta: 'Who do you suspect?', cta2: 'Tell us in the comments.', link: 'All clues: link in bio', gratis: 'A new case every day',
    post: f => `${f.titel} 🔍\n\n${f.text}\n\nFour suspects, six clues, and one of them is a lie. Who do you suspect?\n\nAll clues and the solution: link in bio.\n\n#logicpuzzle #puzzle #mystery #detective #whodunit`
  }
};
