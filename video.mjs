// Holt den heutigen Fall und erzeugt ausgabe/<Tag>-de.mp4 und -en.mp4
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { TEXTE, postText, grossAnfang } from './texte.mjs';

const cfg = JSON.parse(readFileSync('config.json', 'utf8'));
const beispiel = process.argv.includes('--beispiel');
const FPS = 30;
rmSync('ausgabe', { recursive: true, force: true });
mkdirSync('ausgabe');

const font = (paket, datei, familie, w) => `@font-face{font-family:"${familie}";font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(`node_modules/@fontsource/${paket}/files/${datei}`).toString('base64')})}`;
const fonts = [font('anton', 'anton-latin-400-normal.woff2', 'Anton', 400),
  ...[600, 700].map(w => font('libre-franklin', `libre-franklin-latin-${w}-normal.woff2`, 'Libre Franklin', w))].join('');
const vorlage = readFileSync('vorlage.html', 'utf8').replace('/*FONTS*/', () => fonts);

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

// Eigener Ton: Uhrticken, tiefer Grundton, Schlag beim Szenenwechsel. Keine Musikrechte nötig.
function ton(dauer, datei) {
  const R = 44100, n = Math.round(R * dauer), b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  const schlag = [0, 3.2, 9, 15.4], W = 2 * Math.PI;
  for (let i = 0; i < n; i++) {
    const t = i / R, k = t % 0.5, hoch = Math.floor(t * 2) % 2 ? 1500 : 2100;
    let y = 0.22 * Math.sin(W * hoch * k) * Math.exp(-k * 90);
    y += (0.1 * Math.sin(W * 110 * t) + 0.06 * Math.sin(W * 130.8 * t) + 0.05 * Math.sin(W * 164.8 * t)) * (0.7 + 0.3 * Math.sin(W * 0.25 * t));
    for (const s of schlag) if (t >= s) { const u = t - s; y += 0.5 * Math.sin(W * (55 * u + 6 * (1 - Math.exp(-u * 18)))) * Math.exp(-u * 5); }
    y *= Math.min(1, t * 20, (dauer - t) * 2);
    b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, y)) * 32000), 44 + i * 2);
  }
  writeFileSync(datei, b);
}

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const faelle = {};
for (const sprache of ['de', 'en']) {
  const f = await hole(browser, sprache), T = TEXTE[sprache];
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.setContent(vorlage);
  await page.evaluate(() => Promise.all(['400 20px Anton', '600 20px "Libre Franklin"', '700 20px "Libre Franklin"'].map(x => document.fonts.load(x))));
  const dauer = await page.evaluate(d => window.aufbauen(d), {
    personen: f.personen,
    t: { hook: T.hooks[f.nr % T.hooks.length], fallnr: `${T.fall} #${f.nr}`, titel: f.titel, text: f.text, spur: T.spur, tatort: grossAnfang(f.tatort), ort: `${T.tatortZeile}: ${grossAnfang(f.tatort)}`,
      frage: T.frage, hinweisnr: T.hinweis, hinweis: f.hinweis, warnung: T.warnung, cta: T.cta, cta2: T.cta2, link: T.link, adresse: `${T.gratis}: ${new URL(cfg.seite).host}` }
  });
  const name = `${f.tag}-${sprache}`, wav = `ausgabe/${name}.wav`;
  ton(dauer, wav);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', wav,
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '160k', '-ar', '44100', '-movflags', '+faststart', '-shortest', `ausgabe/${name}.mp4`],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const fertig = once(ff, 'close');
  for (let i = 0; i < Math.round(dauer * FPS); i++) {
    await page.evaluate(t => window.zeige(t), i / FPS);
    if (!ff.stdin.write(await page.screenshot({ type: 'jpeg', quality: 95 }))) await once(ff.stdin, 'drain');
  }
  ff.stdin.end();
  if ((await fertig)[0] !== 0) throw new Error('ffmpeg ist fehlgeschlagen');
  rmSync(wav);
  await page.close();
  faelle[sprache] = { tag: f.tag, titel: f.titel, datei: `${name}.mp4`, post: postText(sprache, f) };
  console.log('Fertig:', `${name}.mp4`);
}
await browser.close();
writeFileSync('ausgabe/faelle.json', JSON.stringify(faelle, null, 2));
