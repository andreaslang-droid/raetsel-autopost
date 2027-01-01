// Langes Erklärvideo zum Tresor (tresor-lang.mjs): Skript, Beispiel, Titel und Beschreibungen.
// Jede Szene: art (Aufbau des Bildes), saetze (text = Untertitel, sprache = abweichende Aussprache).
// Ereignisse im Bild hängen an der Nummer des Satzes in der Szene (0 = erster Satz).
//   fokus: Hinweise (Index ab 0), die ab Satz n hervorgehoben sind: [[hinweis, satz], …]
//   block: Einträge im Notizblock: [satz, zeile ('c' = kommt vor, 0–2 = Stelle), ziffer, 'ja' | 'nein']
//   codes: mögliche Codes: [code, erscheint ab Satz, gestrichen ab Satz (oder -1)]

// Das Lernbeispiel: ein vergessener Hotelsafe. Genau ein Code passt (geprüft): 5 8 2.
export const HOTELSAFE = {
  code: [5, 8, 2],
  hinweise: [
    { tipp: [4, 6, 9], text: 'Nichts stimmt.' },
    { tipp: [2, 5, 0], text: 'Zwei Ziffern stimmen, stehen aber falsch.' },
    { tipp: [5, 1, 7], text: 'Eine Ziffer stimmt und steht richtig.' },
    { tipp: [3, 8, 0], text: 'Eine Ziffer stimmt und steht richtig.' },
    { tipp: [7, 3, 2], text: 'Eine Ziffer stimmt und steht richtig.' },
  ],
};

// Einträge im Notizblock, die sich über mehrere Szenen aufbauen
const B1 = [[-1, 'c', 4, 'nein'], [-1, 'c', 6, 'nein'], [-1, 'c', 9, 'nein']];
const B2 = [...B1, [-1, 0, 2, 'nein'], [-1, 1, 5, 'nein'], [-1, 2, 0, 'nein']];
const B3 = [...B2, [-1, 'c', 0, 'nein'], [-1, 'c', 2, 'ja'], [-1, 'c', 5, 'ja']];

export const TRESORVIDEO = {
  version: 'v1',
  titel: 'Knackst du den Hotelsafe? So funktioniert der Tresor (Zahlenschloss-Logikrätsel erklärt)',
  t: {
    adresse: 'tresor.logickiosk.com', ende1: 'Jeden Tag ein neuer Tresor. Kostenlos und ohne Anmeldung.', ende2: 'Link in der Beschreibung',
    block: 'Notizblock', imCode: 'im Code', stellen: ['1. Stelle', '2. Stelle', '3. Stelle'], geheim: 'Geheimer Code', versuch: 'Versuch',
    notiz: 'Hotel Paradiso · Notizen', offen: 'OFFEN',
  },
  szenen: [
    { kapitel: 'Die Geschichte', art: 'story', marke: 'Letzter Urlaubstag', titel: 'Der Code\nist weg.',
      anzeige: [[0, '12:47'], [1, '- - -'], [2, 'FALSCH'], [3, '2 ✓ 1 ↔'], [4, 'NOCH 3']], saetze: [
      { text: 'Letzter Urlaubstag. In drei Stunden geht dein Flug nach Hause.' },
      { text: 'Pass und Flugticket liegen sicher im Hotelsafe. Nur der Code … ist weg.', sprache: 'Pass und Flugticket liegen sicher im Hotelsafe. Nur der Code ... ist weg.' },
      { text: 'Fünfmal hast du schon getippt. Jedes Mal falsch.' },
      { text: 'Aber der Safe ist gesprächig: Nach jedem Versuch verrät er, wie viele Ziffern stimmen und ob sie an der richtigen Stelle stehen.' },
      { text: 'Noch drei Versuche, dann sperrt er sich bis morgen.' }] },
    { art: 'hinweise', papier: true, marke: 'Deine Notizen', titel: 'Fünf Versuche.\nFünf Antworten.', aufdecken: true, saetze: [
      { text: 'Zum Glück hast du alles auf dem Hotelblock notiert:' },
      { text: 'Fünf Versuche, und zu jedem, was der Safe angezeigt hat.' },
      { text: 'Reicht das, um den Code zu knacken? Ja. Mit ein bisschen Logik.' }] },
    { kapitel: 'Was ist der Tresor?', art: 'titel', marke: 'Logic Kiosk', titel: 'Der Tresor', text: 'Das tägliche Zahlenschloss-Rätsel', saetze: [
      { text: 'Genau so funktioniert der Tresor, das tägliche Zahlenschloss-Rätsel von Logic Kiosk.', sprache: 'Genau so funktioniert der Tresor, das tägliche Zahlenschloss-Rätsel von Logic Kiosk.' },
      { text: 'In diesem Video erkläre ich dir die Regeln. Dann knacken wir zusammen den Hotelsafe, und am Ende gibt es Tipps für die Profi-Stufe.' }] },
    { art: 'punkte', marke: 'Was ist das?', titel: 'Jeden Tag ein\nneuer Tresor.',
      zeilen: [['Jeden Tag um Mitternacht ein neuer Code', 0, '1'], ['Kostenlos und ohne Anmeldung', 1, '2'], ['Einsteiger: 3 Ziffern, Profi: 5 Ziffern', 2, '3'], ['In wenigen Minuten geknackt', 3, '4']], saetze: [
      { text: 'Jeden Tag um Mitternacht wartet ein neuer Tresor auf dich.' },
      { text: 'Du spielst kostenlos und ohne Anmeldung, direkt im Browser, auf dem Handy oder am Computer.' },
      { text: 'Es gibt zwei Stufen: Einsteiger mit drei Ziffern und Profi mit fünf.' },
      { text: 'Und für einen Tresor brauchst du meist nur ein paar Minuten.' }] },
    { kapitel: 'Die Regeln', art: 'demo', marke: 'Die Hinweise', titel: 'Was die Zeilen\nverraten.',
      code: [1, 2, 3], tipp: [1, 3, 9], codeAb: 1, marken: [[0, 'richtig', 2], [1, 'falsch', 3], [2, 'fehlt', 4]], textAb: 5,
      zeilenText: 'Eine Ziffer stimmt und steht richtig, eine stimmt, steht aber falsch.', saetze: [
      { text: 'Du bekommst Hinweise. Jede Hinweiszeile ist ein Versuch, den schon jemand ausprobiert hat, und dazu steht, wie gut er war.' },
      { text: 'Stell dir vor, der geheime Code wäre 1 2 3. Jemand probiert 1 3 9.', sprache: 'Stell dir vor, der geheime Code wäre eins, zwei, drei. Jemand probiert eins, drei, neun.' },
      { text: 'Die 1 stimmt und steht an der richtigen Stelle. Das heißt: „steht richtig“.', sprache: 'Die Eins stimmt und steht an der richtigen Stelle. Das heißt: steht richtig.' },
      { text: 'Die 3 kommt im Code vor, aber an einer anderen Stelle. Das heißt: „steht aber falsch“.', sprache: 'Die Drei kommt im Code vor, aber an einer anderen Stelle. Das heißt: steht aber falsch.' },
      { text: 'Und die 9 kommt gar nicht vor.', sprache: 'Und die Neun kommt gar nicht vor.' },
      { text: 'Die Zeile lautet also: Eine Ziffer stimmt und steht richtig, eine stimmt, steht aber falsch.' },
      { text: 'Wichtig: Welche Ziffer gemeint ist, verrät die Zeile nicht. Das musst du selbst herausfinden.' },
      { text: 'Und steht da „Nichts stimmt“, kommt keine dieser Ziffern im Code vor.', sprache: 'Und steht da: Nichts stimmt, kommt keine dieser Ziffern im Code vor.' }] },
    { art: 'punkte', marke: 'Die Regeln', titel: 'Drei Versuche.',
      zeilen: [['Jede Ziffer kommt höchstens einmal vor', 0, '1×'], ['Code eintippen, dann „Öffnen“', 1, '›'], ['Falsch? Dein Versuch wird zur neuen Zeile', 2, '+'], ['Nach drei falschen Codes: Alarm', 3, '3']], saetze: [
      { text: 'Noch zwei Regeln: Jede Ziffer kommt im Code höchstens einmal vor.' },
      { text: 'Und du hast drei Versuche. Tipp deinen Code ein und drück auf Öffnen.' },
      { text: 'Ist er falsch, bekommst du zu deinem Versuch eine neue Hinweiszeile dazu.' },
      { text: 'Nach drei falschen Codes geht der Alarm los, und der Tresor bleibt zu.' }] },
    { art: 'block', marke: 'Notizblock', titel: 'Behalte den\nÜberblick.',
      block: [[1, 'c', 4, 'nein'], [1, 'c', 7, 'ja'], [2, 0, 3, 'nein'], [2, 1, 7, 'ja']], saetze: [
      { text: 'Damit du den Überblick behältst, gibt es einen Notizblock.' },
      { text: 'In der oberen Zeile markierst du, ob eine Ziffer im Code vorkommt: einmal tippen heißt nein, zweimal heißt ja.' },
      { text: 'Darunter hat jede Stelle eine eigene Zeile: einmal tippen heißt, die Ziffer steht hier nicht, zweimal heißt, sie steht sicher hier.' }] },
    { kapitel: 'Punkte', art: 'punkte', marke: 'Punkte', titel: 'Je schneller,\ndesto mehr Punkte.',
      zeilen: [['1. Versuch: 100 Punkte', 1, '100'], ['2. Versuch: 75 Punkte', 2, '75'], ['3. Versuch: 50 Punkte', 2, '50'], ['Alarm: 0 Punkte, aber der Lösungsweg', 3, '0']], saetze: [
      { text: 'Und jetzt zu den Punkten.' },
      { text: 'Knackst du den Tresor im ersten Versuch, bekommst du 100 Punkte.', sprache: 'Knackst du den Tresor im ersten Versuch, bekommst du hundert Punkte.' },
      { text: 'Im zweiten Versuch sind es 75, im dritten 50.', sprache: 'Im zweiten Versuch sind es fünfundsiebzig, im dritten fünfzig.' },
      { text: 'Geht der Alarm los, gibt es keine Punkte. Aber du siehst den richtigen Code und Schritt für Schritt, wie man darauf gekommen wäre.' },
      { text: 'Die Kunst ist also: erst denken, dann tippen.' }] },
    { kapitel: 'Beispiel: Der Hotelsafe', art: 'hinweise', marke: 'Beispiel', titel: 'Zurück zum\nHotelsafe.', aufdecken: true, saetze: [
      { text: 'Genug Theorie. Zurück zum Hotelsafe.' },
      { text: 'Das sind deine fünf Versuche und was der Safe jeweils angezeigt hat.' },
      { text: 'Drei Ziffern, jede nur einmal. Wenn du magst, halte das Video jetzt an und versuch es selbst.' }] },
    { kapitel: 'Lösungsweg', art: 'hinweise', marke: 'Schritt 1', titel: 'Fang mit „Nichts\nstimmt“ an.', mitBlock: true,
      fokus: [[0, 1]], block: [[2, 'c', 4, 'nein'], [2, 'c', 6, 'nein'], [2, 'c', 9, 'nein']], saetze: [
      { text: 'Schritt eins: Fang mit der einfachsten Zeile an.' },
      { text: 'Bei 4 6 9 stimmt nichts.', sprache: 'Bei vier, sechs, neun stimmt nichts.' },
      { text: 'Also kommen die 4, die 6 und die 9 im Code nicht vor. Die streichen wir im Notizblock.', sprache: 'Also kommen die Vier, die Sechs und die Neun im Code nicht vor. Die streichen wir im Notizblock.' }] },
    { art: 'hinweise', marke: 'Schritt 2', titel: 'Zwei von drei.', mitBlock: true,
      fokus: [[1, 0]], block: [...B1, [2, 0, 2, 'nein'], [2, 1, 5, 'nein'], [2, 2, 0, 'nein']], saetze: [
      { text: 'Schritt zwei: Bei 2 5 0 stimmen zwei Ziffern, stehen aber falsch.', sprache: 'Schritt zwei: Bei zwei, fünf, null stimmen zwei Ziffern, stehen aber falsch.' },
      { text: 'Von diesen drei Ziffern sind also genau zwei im Code. Aber keine steht dort, wo sie hier steht.' },
      { text: 'Die 2 steht nicht vorne, die 5 nicht in der Mitte und die 0 nicht hinten.', sprache: 'Die Zwei steht nicht vorne, die Fünf nicht in der Mitte und die Null nicht hinten.' }] },
    { art: 'hinweise', marke: 'Schritt 3', titel: 'Der Trick\nmit der Null.', mitBlock: true,
      fokus: [[3, 0], [1, 2]], block: [...B2, [3, 'c', 0, 'nein'], [3, 'c', 2, 'ja'], [3, 'c', 5, 'ja']], saetze: [
      { text: 'Schritt drei ist der Trick. Schau dir 3 8 0 an: Eine Ziffer stimmt und steht richtig.', sprache: 'Schritt drei ist der Trick. Schau dir drei, acht, null an: Eine Ziffer stimmt und steht richtig.' },
      { text: 'Angenommen, die 0 wäre im Code. Dann müsste sie laut dieser Zeile hinten stehen.', sprache: 'Angenommen, die Null wäre im Code. Dann müsste sie laut dieser Zeile hinten stehen.' },
      { text: 'Aber gerade eben haben wir gesehen: Hinten steht die 0 sicher nicht.', sprache: 'Aber gerade eben haben wir gesehen: Hinten steht die Null sicher nicht.' },
      { text: 'Also ist die 0 gar nicht im Code. Und damit sind von 2 5 0 die 2 und die 5 drin.', sprache: 'Also ist die Null gar nicht im Code. Und damit sind von zwei, fünf, null die Zwei und die Fünf drin.' }] },
    { art: 'hinweise', marke: 'Schritt 4', titel: 'Nur noch zwei\nMöglichkeiten.', mitCodes: true,
      fokus: [[3, 0]], codes: [[[3, 2, 5], 1, -1], [[5, 8, 2], 2, -1]], saetze: [
      { text: 'Bei 3 8 0 stimmt also entweder die 3 vorne oder die 8 in der Mitte.', sprache: 'Bei drei, acht, null stimmt also entweder die Drei vorne oder die Acht in der Mitte.' },
      { text: 'Mit der 3 vorne muss die 5 hinten stehen, denn in der Mitte darf sie nicht. Das ergibt 3 2 5.', sprache: 'Mit der Drei vorne muss die Fünf hinten stehen, denn in der Mitte darf sie nicht. Das ergibt drei, zwei, fünf.' },
      { text: 'Mit der 8 in der Mitte darf die 2 nicht vorne stehen, also steht sie hinten. Das ergibt 5 8 2.', sprache: 'Mit der Acht in der Mitte darf die Zwei nicht vorne stehen, also steht sie hinten. Das ergibt fünf, acht, zwei.' },
      { text: 'Nur noch zwei Codes sind möglich.' }] },
    { art: 'hinweise', marke: 'Schritt 5', titel: 'Die Entscheidung.', mitCodes: true,
      fokus: [[2, 0]], codes: [[[3, 2, 5], -1, 2], [[5, 8, 2], -1, -1]], saetze: [
      { text: 'Jetzt entscheidet 5 1 7: Eine Ziffer stimmt und steht richtig.', sprache: 'Jetzt entscheidet fünf, eins, sieben: Eine Ziffer stimmt und steht richtig.' },
      { text: 'Die 1 und die 7 sind in keinem der beiden Codes. Also muss es die 5 sein, und zwar vorne.', sprache: 'Die Eins und die Sieben sind in keinem der beiden Codes. Also muss es die Fünf sein, und zwar vorne.' },
      { text: 'Bei 3 2 5 steht die 5 aber hinten. Der fällt weg.', sprache: 'Bei drei, zwei, fünf steht die Fünf aber hinten. Der fällt weg.' }] },
    { art: 'loesung', titel: 'Der Code ist\n5 8 2!', saetze: [
      { text: 'Der Code ist 5 8 2.', sprache: 'Der Code ist fünf, acht, zwei.' },
      { text: 'Die Tür springt auf, Pass und Ticket sind gerettet, und du erwischst deinen Flug.' },
      { text: 'Geknackt im ersten Versuch: 100 Punkte.', sprache: 'Geknackt im ersten Versuch: hundert Punkte.' }] },
    { art: 'hinweise', marke: 'Rückblick', titel: 'Die Probe.', fokus: [[4, 0]], probe: 1, saetze: [
      { text: 'Kleiner Rückblick: Den fünften Versuch, 7 3 2, haben wir gar nicht gebraucht.', sprache: 'Kleiner Rückblick: Den fünften Versuch, sieben, drei, zwei, haben wir gar nicht gebraucht.' },
      { text: 'Er eignet sich aber perfekt zur Probe: Bei 5 8 2 steht die 2 hinten richtig, und sonst stimmt nichts. Passt!', sprache: 'Er eignet sich aber perfekt zur Probe: Bei fünf, acht, zwei steht die Zwei hinten richtig, und sonst stimmt nichts. Passt!' },
      { text: 'Mach diese Probe immer, bevor du tippst. Sie kostet nichts und rettet Punkte.' }] },
    { kapitel: 'Profi-Stufe', art: 'punkte', marke: 'Profi', titel: 'Fünf Ziffern.\nEine Lüge.',
      zeilen: [['5 Ziffern, 8 Hinweise', 0, '5'], ['Dazu Aussagen wie „Die Quersumme ist 17“', 1, 'Σ'], ['Genau ein Hinweis ist gelogen', 2, '!'], ['Such zwei Hinweise, die sich widersprechen', 3, '↯'], ['Lüge eingrenzen −10, verraten −20', 4, '−10']], saetze: [
      { text: 'Wenn dir drei Ziffern zu leicht sind: In der Profi-Stufe hat der Code fünf Ziffern, und es gibt acht Hinweise.' },
      { text: 'Neben den Zeilen gibt es Aussagen, zum Beispiel: Die Quersumme ist 17. Oder: Genau zwei Ziffern sind gerade.', sprache: 'Neben den Zeilen gibt es Aussagen, zum Beispiel: Die Quersumme ist siebzehn. Oder: Genau zwei Ziffern sind gerade.' },
      { text: 'Und der Kniff: Genau einer der acht Hinweise ist gelogen.' },
      { text: 'Such nach Hinweisen, die nicht zusammenpassen. Einer davon ist die Lüge.' },
      { text: 'Kommst du nicht drauf, hilft „Lüge eingrenzen“ für 10 Punkte oder „Lüge verraten“ für 20.', sprache: 'Kommst du nicht drauf, hilft: Lüge eingrenzen, für zehn Punkte, oder: Lüge verraten, für zwanzig.' }] },
    { kapitel: 'Hilfe', art: 'punkte', marke: 'Hilfe', titel: 'Kommst du\nnicht weiter?',
      zeilen: [['Tipp 1: der erste Denkschritt', 1, '−15'], ['Tipp 2: eine Ziffer an ihrer Stelle', 1, '−15'], ['Aufgeben: 0 Punkte, dafür der Lösungsweg', 2, '0']], saetze: [
      { text: 'Und wenn du gar nicht weiterkommst, gibt es Tipps.' },
      { text: 'Der erste Tipp zeigt dir den ersten Denkschritt, der zweite verrät eine Ziffer an ihrer Stelle. Jeder Tipp kostet 15 Punkte.', sprache: 'Der erste Tipp zeigt dir den ersten Denkschritt, der zweite verrät eine Ziffer an ihrer Stelle. Jeder Tipp kostet fünfzehn Punkte.' },
      { text: 'Und wenn gar nichts mehr geht, kannst du aufgeben. Dann gibt es keine Punkte, aber du siehst den ganzen Lösungsweg, so wie in diesem Video.' }] },
    { kapitel: 'Jeden Tag ein neuer Tresor', art: 'punkte', marke: 'Jeden Tag', titel: 'Jeden Tag\nein neuer Code.',
      zeilen: [['Neuer Tresor um Mitternacht', 0, '1'], ['Die letzten 7 Tage nachspielen', 1, '7'], ['Dein Platz im Tagesvergleich', 2, '#'], ['Ergebnis teilen, ohne den Code zu verraten', 3, '↗']], saetze: [
      { text: 'Jeden Tag um Mitternacht gibt es einen neuen Tresor.' },
      { text: 'Einen Tag verpasst? Die Tresore der letzten sieben Tage kannst du nachspielen.' },
      { text: 'Nach jedem Tresor siehst du, welchen Platz du an diesem Tag erreicht hast.' },
      { text: 'Und dein Ergebnis kannst du mit Freunden teilen, ohne den Code zu verraten.' }] },
    { kapitel: 'Jetzt mitspielen', art: 'ende', titel: 'Jetzt bist\ndu dran!', linkAb: 1, saetze: [
      { text: 'Jetzt bist du dran!' },
      { text: 'Den heutigen Tresor findest du auf tresor.logickiosk.com. Den Link findest du auch in der Beschreibung.', sprache: 'Den heutigen Tresor findest du auf tresor punkt logic kiosk punkt com. Den Link findest du auch in der Beschreibung.' },
      { text: 'Und wenn du Lust auf einen Krimi hast: Auf logickiosk.com wartet auch der 5-Minuten-Fall.', sprache: 'Und wenn du Lust auf einen Krimi hast: Auf logic kiosk punkt com wartet auch der Fünf-Minuten-Fall.' },
      { text: 'Schreib mir in die Kommentare, wie schnell du den Hotelsafe geknackt hättest. Viel Spaß beim Knacken!' }] },
  ],
  // YouTube: mit Kapiteln
  beschreibung: (seite, kapitel) => `Pass und Flugticket im Hotelsafe, der Code vergessen, nur noch drei Versuche. 🔐 Knackst du ihn mit Logik? In diesem Video erkläre ich dir den Tresor, das tägliche Zahlenschloss-Rätsel von Logic Kiosk: die Regeln, ein komplettes Beispiel mit Lösungsweg und Tipps für die Profi-Stufe.

▶ Jetzt mitspielen, kostenlos und ohne Anmeldung: ${seite}
🔍 Auch von Logic Kiosk: der 5-Minuten-Fall, ein tägliches Krimirätsel: https://logickiosk.com

Jeden Tag um Mitternacht ein neuer Tresor: Hinweiszeilen zeigen Versuche anderer Leute und wie viele Ziffern stimmen. Einsteiger mit 3 Ziffern, Profi mit 5 Ziffern und einem gelogenen Hinweis. Je weniger Versuche du brauchst, desto mehr Punkte.

Kapitel:
${kapitel}

Wie schnell hättest du den Hotelsafe geknackt? Schreib es in die Kommentare!

#rätsel #logikrätsel #zahlenrätsel #tresor #knobeln #denksport #codeknacken #logickiosk`,
  // TikTok: kurz, Link steht im Profil
  tiktok: `Pass und Flugticket im Hotelsafe, der Code vergessen, nur noch 3 Versuche 🔐 So knackst du ihn mit Logik – und so funktioniert der Tresor, das tägliche Zahlenschloss-Rätsel.

Jeden Tag ein neuer Code, kostenlos und ohne Anmeldung: Link im Profil (tresor.logickiosk.com).

Wie schnell hättest du den Hotelsafe geknackt? 👇

#rätsel #logikrätsel #zahlenrätsel #tresor #knobeln #denksport #codeknacken #logickiosk`,
};
