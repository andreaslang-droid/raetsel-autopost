# Rätselvideo automatisch posten

- `video.mjs` holt den heutigen Fall und erzeugt je ein Video auf Deutsch und Englisch
- `posten.mjs` plant die Videos über Buffer ein
- `config.json` enthält Uhrzeiten (deutsche Zeit) und Kanal-IDs
- `texte.mjs` enthält Einstiege, Beschriftungen, Beschreibungen und Hashtags (wechseln täglich)
- `vorlage.html` enthält Farben und Aufbau des Videos
- `gepostet.json` merkt sich, was schon eingeplant ist (nicht löschen)

Lokal testen: `npm ci`, `npx playwright install chromium`, dann `node video.mjs` (braucht ffmpeg).
