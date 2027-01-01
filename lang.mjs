// Langes Erklärvideo für YouTube (Querformat 1920×1080, wird manuell hochgeladen, nicht über Buffer).
// Erklärt Regeln, Punkte und Tipps und löst das Lernbeispiel mit Sprecherin.
//   node lang.mjs                Video erzeugen
//   node lang.mjs --nur-stimme   nur die Sprachspur erzeugen (zum Probehören, schnell)
//   node lang.mjs --bild 95      nur ein Standbild bei Sekunde 95 (zum Prüfen des Layouts)
// Stimme: siehe stimme.mjs (Google Cloud Text-to-Speech, de-DE-Chirp3-HD-Leda, Sätze im stimme-cache/).
// Ergebnis: fertig/lang-<version>-de.mp4, dazu Vorschaubild (.png) und YouTube-Beschreibung mit Kapiteln (.txt)
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { LANGVIDEO } from './texte.mjs';
import { seite, rendern, browserOptionen } from './werkzeug.mjs';
import { sprachspur, zeit } from './stimme.mjs';

const L = LANGVIDEO.de, fall = JSON.parse(readFileSync('beispiel/lernbeispiel.json', 'utf8'));
const cfg = JSON.parse(readFileSync('config.json', 'utf8'));
const GROESSE = { width: 1920, height: 1080 };
const name = `lang-${L.version}-de`, TMP = 'ausgabe/lang';
const arg = process.argv;

mkdirSync(TMP, { recursive: true });
mkdirSync('fertig', { recursive: true });

// 1. und 2. Jeden Satz einzeln sprechen und zur Sprachspur zusammensetzen (stimme.mjs)
const stimme = `${TMP}/stimme.wav`;
const { szenen, ende: ENDE } = await sprachspur(L.szenen, stimme);

// 3. Kapitel und Beschreibung für YouTube (erstes Kapitel muss bei 0:00 beginnen)
const kapitel = szenen.filter(s => s.kapitel).map((s, i) => `${zeit(i ? s.start : 0)} ${s.kapitel}`).join('\n');
writeFileSync(`fertig/${name}.txt`, `Titel:\n${L.titel}\n\nBeschreibung:\n${L.beschreibung(cfg.seite, kapitel)}\n`);
console.log(`Länge ${zeit(ENDE)}\n${kapitel}`);
if (arg.includes('--nur-stimme')) { execFileSync('cp', [stimme, `fertig/${name}-stimme.wav`]); process.exit(0); }

// 4. Bilder erzeugen und mit Stimme und leisem Hintergrundton zusammensetzen
const browser = await chromium.launch(browserOptionen());
const page = await seite(browser, 'lang.html', GROESSE);
await page.evaluate(d => window.aufbauen(d), { fall, szenen, ende: ENDE, t: L.t });
const bild = arg.indexOf('--bild');
if (bild > 0) {
  for (const s of arg[bild + 1].split(',')) { await page.evaluate(x => window.zeige(x), Number(s)); await page.screenshot({ path: `${TMP}/bild-${s}.png` }); }
  console.log(`Standbilder in ${TMP}/`);
} else {
  // Vorschaubild: Titelszene, wenn alles eingeblendet ist
  await page.evaluate(() => window.zeige(2.5));
  await page.screenshot({ path: `fertig/${name}.png` });
  await rendern(page, ENDE, szenen.filter(s => s.kapitel).map(s => s.start), `fertig/${name}.mp4`, { stimme, hintergrund: 0.12 });
  console.log(`Fertig: fertig/${name}.mp4 (${zeit(ENDE)})`);
}
await browser.close();
if (bild < 0) rmSync(TMP, { recursive: true, force: true });
