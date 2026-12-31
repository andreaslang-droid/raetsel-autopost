// Holt den heutigen Fall und erzeugt ausgabe/<Tag>-de.mp4 und -en.mp4
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { TEXTE, postText, grossAnfang } from './texte.mjs';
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

const browser = await chromium.launch(browserOptionen());
const faelle = {};
for (const sprache of ['de', 'en']) {
  const f = await hole(browser, sprache), T = TEXTE[sprache];
  const page = await seite(browser, 'vorlage.html');
  const dauer = await page.evaluate(d => window.aufbauen(d), {
    personen: f.personen, bild: szenenbild(f),
    t: { hook: T.hooks[f.nr % T.hooks.length], fallnr: `${T.fall} #${f.nr}`, titel: f.titel, text: f.text, spur: T.spur, tatort: grossAnfang(f.tatort), ort: `${T.tatortZeile}: ${grossAnfang(f.tatort)}`,
      frage: T.frage, band: T.band, hinweisnr: T.hinweis, hinweis: f.hinweis, warnung: T.warnung, cta: T.cta, cta2: T.cta2, link: T.link, adresse: `${T.gratis}: ${new URL(cfg.seite).host}` }
  });
  const name = `${f.tag}-${sprache}`;
  await rendern(page, dauer, await page.evaluate(() => START), `ausgabe/${name}.mp4`);
  await page.close();
  // YouTube wird von Hand hochgeladen (Buffer Free-Plan postet dort nicht mehr): Titel und Beschreibung daneben legen
  writeFileSync(`ausgabe/${name}-youtube.txt`, `TITEL:\n${`${f.titel} – ${T.hooks[0]} #shorts`.slice(0, 100)}\n\nBESCHREIBUNG:\n${postText(sprache, f)}\n`);
  faelle[sprache] = { tag: f.tag, titel: f.titel, datei: `${name}.mp4`, post: postText(sprache, f) };
  console.log('Fertig:', `${name}.mp4`);
}
await browser.close();
writeFileSync('ausgabe/faelle.json', JSON.stringify(faelle, null, 2));
