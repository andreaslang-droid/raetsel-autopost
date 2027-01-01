// Langes Erklärvideo zum Tresor, wird manuell hochgeladen (YouTube quer, TikTok hochkant).
// Eine Geschichte (vergessener Hotelsafe), die Regeln, das Beispiel mit Lösungsweg, Profi-Stufe und Hilfe.
//   node tresor-lang.mjs               beide Fassungen erzeugen (quer 1920×1080 und hochkant 1080×1920)
//   node tresor-lang.mjs --nur-quer    bzw. --nur-hoch
//   node tresor-lang.mjs --nur-stimme  nur die Sprachspur und die Kapitel (schnell)
//   node tresor-lang.mjs --nur-quer --nur-vorschau   nur das Vorschaubild neu
//   node tresor-lang.mjs --bild 5,40   nur Standbilder bei diesen Sekunden (beide Formate, in ausgabe/tresor-lang/)
// Stimme: stimme.mjs (wie beim langen Video zum 5-Minuten-Fall).
// Ergebnis in fertig/: tresor-lang-<version>-de.mp4 (quer), …-hoch.mp4, Vorschaubild .png und .txt mit
// Titel, Beschreibung mit Kapiteln für YouTube und Text für TikTok.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { TRESORVIDEO as V, HOTELSAFE } from './texte-tresor.mjs';
import { seite, rendern, browserOptionen } from './werkzeug.mjs';
import { sprachspur, zeit } from './stimme.mjs';

const cfg = JSON.parse(readFileSync('config.json', 'utf8'));
const name = `tresor-lang-${V.version}-de`, TMP = 'ausgabe/tresor-lang';
const arg = process.argv;
mkdirSync(TMP, { recursive: true });
mkdirSync('fertig', { recursive: true });

const stimme = `${TMP}/stimme.wav`;
const { szenen, ende } = await sprachspur(V.szenen, stimme);

const kapitel = szenen.filter(s => s.kapitel).map((s, i) => `${zeit(i ? s.start : 0)} ${s.kapitel}`).join('\n');
writeFileSync(`fertig/${name}.txt`, `YOUTUBE\n\nTitel:\n${V.titel}\n\nBeschreibung:\n${V.beschreibung(cfg.tresor, kapitel)}\n\n\nTIKTOK (hochkant, ${name}-hoch.mp4)\n\n${V.tiktok}\n`);
console.log(`Länge ${zeit(ende)}\n${kapitel}`);
if (arg.includes('--nur-stimme')) { copyFileSync(stimme, `fertig/${name}-stimme.wav`); process.exit(0); }

const FORMATE = [['quer', { width: 1920, height: 1080 }, ''], ['hoch', { width: 1080, height: 1920 }, '-hoch']]
  .filter(([f]) => !arg.includes(f === 'quer' ? '--nur-hoch' : '--nur-quer'));
const browser = await chromium.launch(browserOptionen());
const bild = arg.indexOf('--bild');
for (const [format, groesse, endung] of FORMATE) {
  const page = await seite(browser, 'tresor-lang.html', groesse);
  await page.evaluate(d => window.aufbauen(d), { format, szenen, ende, t: V.t, safe: HOTELSAFE });
  if (bild > 0) {
    for (const s of arg[bild + 1].split(',')) { await page.evaluate(x => window.zeige(x), Number(s)); await page.screenshot({ path: `${TMP}/${format}-${s}.png` }); }
    console.log(`Standbilder in ${TMP}/`);
  } else {
    if (format === 'quer') { await page.evaluate(() => window.vorschau()); await page.screenshot({ path: `fertig/${name}.png` }); }
    if (arg.includes('--nur-vorschau')) { await page.close(); continue; }
    const mp4 = `fertig/${name}${endung}.mp4`;
    await rendern(page, ende, szenen.filter(s => s.kapitel).map(s => s.start), mp4, { stimme, hintergrund: 0.12 });
    console.log(`Fertig: ${mp4} (${zeit(ende)})`);
  }
  await page.close();
}
await browser.close();
if (bild < 0) rmSync(TMP, { recursive: true, force: true });
