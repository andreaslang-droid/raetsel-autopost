// Langes Erklärvideo für YouTube (Querformat 1920×1080, wird manuell hochgeladen, nicht über Buffer).
// Erklärt Regeln, Punkte und Tipps und löst das Lernbeispiel mit Sprecherin.
//   node lang.mjs                Video erzeugen
//   node lang.mjs --nur-stimme   nur die Sprachspur erzeugen (zum Probehören, schnell)
//   node lang.mjs --bild 95      nur ein Standbild bei Sekunde 95 (zum Prüfen des Layouts)
// Stimme: Google Cloud Text-to-Speech, de-DE-Chirp3-HD-Leda. Den API-Schlüssel holt das Skript aus dem
// macOS-Schlüsselbund (Dienst „google-tts“) oder aus GOOGLE_TTS_KEY; er steht nie in einer Datei.
// Gesprochene Sätze werden in stimme-cache/ zwischengespeichert, damit Wiederholungen nichts kosten.
// Ergebnis: fertig/lang-<version>-de.mp4, dazu Vorschaubild (.png) und YouTube-Beschreibung mit Kapiteln (.txt)
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { LANGVIDEO } from './texte.mjs';
import { seite, rendern, browserOptionen } from './werkzeug.mjs';

const L = LANGVIDEO.de, fall = JSON.parse(readFileSync('beispiel/lernbeispiel.json', 'utf8'));
const cfg = JSON.parse(readFileSync('config.json', 'utf8'));
const STIMME = 'de-DE-Chirp3-HD-Leda', TEMPO = Number(process.env.TEMPO ?? 0.97), R = 24000;
const PAUSE_SATZ = 0.4, PAUSE_SZENE = 1.0, VORLAUF = 0.5;
const GROESSE = { width: 1920, height: 1080 };
const name = `lang-${L.version}-de`, CACHE = 'stimme-cache', TMP = 'ausgabe/lang';
const arg = process.argv;

function schluessel() {
  if (process.env.GOOGLE_TTS_KEY) return process.env.GOOGLE_TTS_KEY;
  try { return execFileSync('security', ['find-generic-password', '-s', 'google-tts', '-w'], { encoding: 'utf8' }).trim(); }
  catch { throw new Error('Kein Google-API-Schlüssel: im Schlüsselbund unter „google-tts“ ablegen oder GOOGLE_TTS_KEY setzen.'); }
}

// Einen Satz sprechen lassen, Ergebnis: 16-Bit-PCM mono mit 24 kHz (ohne WAV-Kopf)
let KEY;
async function sprich(text) {
  const datei = `${CACHE}/${createHash('sha256').update(`${STIMME}|${TEMPO}|${text}`).digest('hex').slice(0, 20)}.pcm`;
  if (existsSync(datei)) return readFileSync(datei);
  KEY ??= schluessel();
  let r, j;
  for (let versuch = 1; ; versuch++) { // Google antwortet gelegentlich kurz mit 403/429/5xx
    r = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize', {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY },
      body: JSON.stringify({ input: { text }, voice: { languageCode: 'de-DE', name: STIMME }, audioConfig: { audioEncoding: 'LINEAR16', sampleRateHertz: R, speakingRate: TEMPO } })
    });
    j = await r.json().catch(() => ({}));
    if (r.ok || versuch >= 4 || ![403, 429, 500, 503].includes(r.status)) break;
    await new Promise(w => setTimeout(w, 3000 * versuch));
  }
  if (!r.ok) throw new Error(`Google TTS ${r.status}: ${j.error?.message}`);
  const wav = Buffer.from(j.audioContent, 'base64');
  const daten = wav.indexOf('data', 12);
  const pcm = wav.subarray(daten + 8, daten + 8 + wav.readUInt32LE(daten + 4));
  writeFileSync(datei, pcm);
  return pcm;
}

const wavKopf = n => {
  const b = Buffer.alloc(44);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  return b;
};
const zeit = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

mkdirSync(CACHE, { recursive: true });
mkdirSync(TMP, { recursive: true });
mkdirSync('fertig', { recursive: true });

// 1. Jeden Satz einzeln sprechen, damit Untertitel und Bilder genau zur Stimme passen
let t = 0;
const teile = [], szenen = [];
for (const sz of L.szenen) {
  const start = t;
  t += VORLAUF;
  const saetze = [];
  for (const satz of sz.saetze) {
    const pcm = await sprich(satz.sprache ?? satz.text);
    saetze.push({ text: satz.text, start: t - start, dauer: pcm.length / 2 / R });
    teile.push({ pcm, ab: t });
    t += pcm.length / 2 / R + PAUSE_SATZ;
  }
  t += PAUSE_SZENE - PAUSE_SATZ;
  szenen.push({ ...sz, start, saetze });
}
const ENDE = t + 1.5;

// 2. Sprachspur zusammensetzen
const n = Math.ceil(ENDE * R), spur = Buffer.concat([wavKopf(n), Buffer.alloc(n * 2)]);
for (const { pcm, ab } of teile) pcm.copy(spur, 44 + Math.round(ab * R) * 2);
const stimme = `${TMP}/stimme.wav`;
writeFileSync(stimme, spur);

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
