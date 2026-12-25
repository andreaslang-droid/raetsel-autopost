// Erzeugt das Erklärvideo ausgabe/erklaer-<version>-de.mp4 und ausgabe/erklaer.json (Text zum Posten)
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { ERKLAER } from './texte.mjs';
import { seite, rendern, browserOptionen } from './werkzeug.mjs';

const cfg = JSON.parse(readFileSync('config.json', 'utf8'));
rmSync('ausgabe', { recursive: true, force: true });
mkdirSync('ausgabe');

const browser = await chromium.launch(browserOptionen());
const ausgabe = {};
for (const sprache of Object.keys(ERKLAER)) {
  const E = ERKLAER[sprache];
  // Anschauungsfall: Figuren, Orte und erster Hinweis aus dem Beispiel
  const f = JSON.parse(readFileSync(`beispiel/${sprache}.json`, 'utf8'));
  const page = await seite(browser, 'erklaer.html');
  const dauer = await page.evaluate(d => window.aufbauen(d), {
    personen: f.personen, orte: f.orte, hinweis: f.hinweis,
    // Aus Hinweis 1 („Frau Brandt war am Gepäckband oder in der Wartehalle“): Brandt war nicht an Ort 3 und 4
    marken: [{ person: 2, ort: 2, ja: false, ab: 1.4 }, { person: 2, ort: 3, ja: false, ab: 1.9 }],
    t: { ...E.t, adresse: new URL(cfg.seite).host }
  });
  const datei = `erklaer-${E.version}-${sprache}.mp4`;
  await rendern(page, dauer, await page.evaluate(() => START), `ausgabe/${datei}`);
  await page.close();
  ausgabe[sprache] = { tag: `erklaer-${E.version}`, titel: E.titel, datei, post: E.post(new URL(cfg.seite).host), sofort: true };
  console.log('Fertig:', datei);
}
await browser.close();
writeFileSync('ausgabe/faelle.json', JSON.stringify(ausgabe, null, 2));
