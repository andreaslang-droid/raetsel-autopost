// Holt den heutigen Fall und erzeugt ausgabe/<Tag>-de.mp4 und -en.mp4
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { TEXTE, postText, ytTitel, grossAnfang } from './texte.mjs';
import { seite, rendern, browserOptionen } from './werkzeug.mjs';
import { szenenbild } from './szenen.mjs';

const cfg = JSON.parse(readFileSync('config.json', 'utf8'));
const beispiel = process.argv.includes('--beispiel');
rmSync('ausgabe', { recursive: true, force: true });
mkdirSync('ausgabe');

async function hole(browser, sprache) {
  if (beispiel) return JSON.parse(readFileSync(`beispiel/${sprache}.json`, 'utf8'));
  const page = await browser.newPage();
  try {
    await page.goto(`${cfg.seite}/?sprache=${sprache}`, { waitUntil: 'load' });
    await page.waitForSelector('button.person svg', { state: 'attached', timeout: 30000 });
    const fall = await page.evaluate(async s => {
      const r = await fetch('/api/fall?sprache=' + s);
      if (!r.ok) throw new Error('API antwortet mit ' + r.status);
      return r.json();
    }, sprache);
    const svgs = await page.$$eval('button.person svg', l => l.map(e => e.outerHTML));
    if (svgs.length !== fall.personen.length) throw new Error('Zahl der Figuren passt nicht zum Fall');
    fall.personen.forEach((p, i) => { p.svg = svgs[i]; });
    delete fall.token;
    return fall;
  } finally { await page.close(); }
}

// Der heutige Tresor (Einsteiger) für den zweiten Teil. zaehlen=nein: Der Abruf zählt nicht als „geöffnet“.
// Klappt das nicht, entsteht das Video wie früher nur mit dem Fall.
async function holeTresor(sprache, tag) {
  try {
    const t = beispiel ? JSON.parse(readFileSync(`beispiel/tresor-${sprache}.json`, 'utf8'))
      : await (await fetch(`${cfg.tresor}/api/tresor?modus=einsteiger&sprache=${sprache}&zaehlen=nein`, { signal: AbortSignal.timeout(20000) })).json();
    if (t.tag !== tag || !Array.isArray(t.hinweise)) throw new Error(`Tresor passt nicht zum Tag (${t.tag ?? t.fehler})`);
    const zeilen = t.hinweise.filter(h => h.tipp).slice(0, 3);
    if (zeilen.length < 3) throw new Error('zu wenige Hinweiszeilen');
    return { nr: t.nr, ziffern: t.ziffern, zeilen, rest: t.hinweise.length - zeilen.length };
  } catch (e) {
    console.warn('Tresor nicht im Video:', e.message);
    return null;
  }
}

// Das Phantombild zählt ab dem 1.1.2027 jeden Tag eins hoch (wie in logickiosk-phantom, src/spiel.ts).
const phantomNr = (tag) => Math.max(1, Math.round((Date.parse(tag) - Date.parse('2027-01-01')) / 864e5) + 1); // Beispieldaten liegen vor dem Start

const browser = await chromium.launch(browserOptionen());
const faelle = {};
for (const sprache of ['de', 'en']) {
  const f = await hole(browser, sprache), T = TEXTE[sprache], tr = await holeTresor(sprache, f.tag);
  const page = await seite(browser, 'vorlage.html');
  const dauer = await page.evaluate(d => window.aufbauen(d), {
    personen: f.personen, bild: szenenbild(f), tresor: tr,
    t: { hook: T.hooks[f.nr % T.hooks.length], fallnr: `${T.fall} #${f.nr}`, titel: f.titel, text: f.text, spur: T.spur, tatort: grossAnfang(f.tatort), ort: `${T.tatortZeile}: ${grossAnfang(f.tatort)}`,
      frage: T.frage, band: T.band, hinweisnr: T.hinweis, hinweis: f.hinweis, warnung: T.warnung,
      kiosk: T.kiosk, kioskZeile: T.kioskZeile, kioskUnten: T.kioskUnten, preis: T.preis, fallName: T.fallName.replace(/\u2011(?=Fall|Case)/, '-'), tresorName: T.tresorName,
      phantomName: T.phantomName, phantomnr: `${T.phantomName} #${phantomNr(f.tag)}`,
      tresornr: tr ? `${T.tresorName} #${tr.nr}` : '', tresorTitel: tr ? T.tresorTitel(tr.ziffern) : '', tresorText: T.tresorText,
      tresorMehr: tr ? T.tresorMehr(tr.rest) : '', tresorFrage: T.tresorFrage,
      cta: T.cta, cta2: tr ? T.cta2 : T.ctaOhne, link: tr ? T.link : T.linkOhne, adresse: new URL(cfg.kiosk).host }
  });
  const name = `${f.tag}-${sprache}`;
  await rendern(page, dauer, await page.evaluate(() => START), `ausgabe/${name}.mp4`);
  await page.close();
  // YouTube wird von Hand hochgeladen (Buffer Free-Plan postet dort nicht mehr): Titel und Beschreibung daneben legen
  writeFileSync(`ausgabe/${name}-youtube.txt`, `TITEL:\n${ytTitel(sprache, f, tr)}\n\nBESCHREIBUNG:\n${postText(sprache, f, tr)}\n`);
  faelle[sprache] = { tag: f.tag, titel: f.titel, datei: `${name}.mp4`, post: postText(sprache, f, tr) };
  console.log('Fertig:', `${name}.mp4`);
}
await browser.close();
writeFileSync('ausgabe/faelle.json', JSON.stringify(faelle, null, 2));
