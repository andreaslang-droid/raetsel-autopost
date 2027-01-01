# Rätselvideo automatisch posten

- `video.mjs` holt den heutigen Fall und den heutigen Tresor (Einsteiger, `?zaehlen=nein`, damit der Abruf nicht als „geöffnet“ zählt) und erzeugt je ein Video auf Deutsch und Englisch
  - Ablauf: Logic Kiosk mit beiden Heften, (Schauplatz), Verdächtige, Fall, heiße Spur, Tresor mit drei Hinweiszeilen, Aufruf für beide Rätsel (31 Sekunden, mit Schauplatzbild 35)
  - Ist der Tresor nicht erreichbar, entsteht das Video wie früher nur mit dem Fall (Texte `ctaOhne`, `linkOhne`)
- `posten.mjs` plant die Videos über Buffer ein
- `config.json` enthält Uhrzeiten (deutsche Zeit) und Kanal-IDs
- `texte.mjs` enthält Einstiege, Beschriftungen, Beschreibungen und Hashtags (wechseln täglich)
- `vorlage.html` enthält Farben und Aufbau des Videos
- `erklaer.mjs` und `erklaer.html` erzeugen das Erklärvideo zum Spiel, Texte dazu stehen unten in `texte.mjs` (`ERKLAER`)
  - Ansehen: Workflow im Modus `erklaervideo` starten, Posten (sofort): Modus `erklaervideo-posten`
  - Jede Version wird nur einmal gepostet; für ein neues Erklärvideo `version` in `texte.mjs` hochzählen
  - Nicht zwischen 5 und 7 Uhr posten: Das ersetzt die Videos auf GitHub Pages, die Buffer um 6 und 7 Uhr abholt
- `loesung.mjs` und `loesung.html` erzeugen das Lösungsvideo mit Sprecher (Lernbeispiel aus `beispiel/lernbeispiel.json`, Skript in `texte.mjs` unter `LOESUNG`)
  - Nur lokal erzeugbar (Stimme: Piper mit „Thorsten“, CC0): `PIPER=<python mit piper-tts> PIPER_STIMME=<de_DE-thorsten-high.onnx> node loesung.mjs`
  - Das fertige Video liegt in `fertig/` und wird committet; Posten (sofort): Workflow-Modus `loesungsvideo-posten`
  - YouTube erlaubt diesem Kanal derzeit nur 1 Post pro Tag: Sondervideos verdrängen dort das Fallvideo
  - YouTube wird **von Hand** hochgeladen: Buffer postet im Free-Plan seit dem 29.12.2026 nicht mehr automatisch auf YouTube. Der Nachtlauf legt das Video und Titel/Beschreibung auf GitHub Pages: `https://andreaslang-droid.github.io/raetsel-autopost/<Tag>-de.mp4` und `<Tag>-de-youtube.txt`. Buffer plant nur noch TikTok ein.
  - Eröffnungsbilder je Schauplatz liegen in `szenen/<name>.svg`, die Zuordnung (an den Orten des Falls) in `szenen.mjs`. Ohne Bild beginnt das Video wie früher direkt mit den Verdächtigen.
- `lang.mjs` und `lang.html` erzeugen das lange Erklärvideo für YouTube (Querformat 1920×1080, wird **manuell** hochgeladen, nicht über Buffer). Skript in `texte.mjs` unter `LANGVIDEO`
  - Stimme: Google Cloud Text-to-Speech `de-DE-Chirp3-HD-Leda`. API-Schlüssel im macOS-Schlüsselbund (`security add-generic-password -a "$USER" -s google-tts -w`) oder in `GOOGLE_TTS_KEY`, nie in einer Datei
  - `node lang.mjs` erzeugt `fertig/lang-<version>-de.mp4`, ein Vorschaubild (`.png`) und Titel, Beschreibung und Kapitel für YouTube (`.txt`)
  - Schneller prüfen: `node lang.mjs --nur-stimme` (nur Sprachspur) oder `node lang.mjs --bild 3,95,300` (Standbilder in `ausgabe/lang/`)
  - Gesprochene Sätze liegen in `stimme-cache/` (nicht im Repo); nur geänderte Sätze kosten erneut
- `tresor-lang.mjs` und `tresor-lang.html` erzeugen das lange Erklärvideo zum Tresor in zwei Fassungen: quer für YouTube, hochkant für TikTok (beide **manuell** hochladen). Skript, Hotelsafe-Beispiel und Beschreibungen in `texte-tresor.mjs`
  - `node tresor-lang.mjs` erzeugt `fertig/tresor-lang-<version>-de.mp4`, `…-hoch.mp4`, Vorschaubild (`.png`) und Texte für YouTube (mit Kapiteln) und TikTok (`.txt`)
  - Schneller prüfen: `--nur-stimme`, `--bild 20,150` (Standbilder beider Formate in `ausgabe/tresor-lang/`), `--nur-quer` / `--nur-hoch`
- `stimme.mjs`: Sprecherin für beide langen Videos (Google TTS, Schlüssel und `stimme-cache/` wie oben)
- `werkzeug.mjs` enthält Schriften, Ton und das Zusammensetzen der Videos
- `gepostet.json` merkt sich, was schon eingeplant ist (nicht löschen)
- Täglicher Lauf: startet um 02:17, 03:17 und 03:47 UTC und zusätzlich vom Cloudflare-Worker des Spiels angestoßen (03:17 UTC, Secret `AUTOPOST_TOKEN` dort). `erledigt.mjs` sorgt dafür, dass nur der erste Lauf etwas tut

Lokal testen: `npm ci`, `npx playwright install chromium`, dann `node video.mjs --beispiel` oder `node erklaer.mjs` (braucht ffmpeg).
