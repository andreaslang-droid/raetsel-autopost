# Rätselvideo automatisch posten

- `video.mjs` holt den heutigen Fall und erzeugt je ein Video auf Deutsch und Englisch
- `posten.mjs` plant die Videos über Buffer ein
- `config.json` enthält Uhrzeiten (deutsche Zeit) und Kanal-IDs
- `texte.mjs` enthält Einstiege, Beschriftungen, Beschreibungen und Hashtags (wechseln täglich)
- `vorlage.html` enthält Farben und Aufbau des Videos
- `erklaer.mjs` und `erklaer.html` erzeugen das Erklärvideo zum Spiel, Texte dazu stehen unten in `texte.mjs` (`ERKLAER`)
  - Ansehen: Workflow im Modus `erklaervideo` starten, Posten (sofort): Modus `erklaervideo-posten`
  - Jede Version wird nur einmal gepostet; für ein neues Erklärvideo `version` in `texte.mjs` hochzählen
  - Nicht zwischen 5 und 7 Uhr posten: Das ersetzt die Videos auf GitHub Pages, die Buffer um 6 und 7 Uhr abholt
- `werkzeug.mjs` enthält Schriften, Ton und das Zusammensetzen der Videos
- `gepostet.json` merkt sich, was schon eingeplant ist (nicht löschen)

Lokal testen: `npm ci`, `npx playwright install chromium`, dann `node video.mjs --beispiel` oder `node erklaer.mjs` (braucht ffmpeg).
