// Lösungsvideo mit Sprecher: geht das Lernbeispiel Schritt für Schritt durch.
// Läuft nur lokal, weil die Stimme mit Piper erzeugt wird:
//   PIPER=/pfad/zu/python-mit-piper  PIPER_STIMME=/pfad/zur/stimme.onnx  [TEMPO=0.95]  node loesung.mjs
// v1: Stimme Thorsten (de_DE-thorsten-high), v2: Stimme Kerstin (de_DE-kerstin-medium, TEMPO=0.95)
// Ergebnis: fertig/loesung-<version>-de.mp4 (wird committet und vom Workflow nur noch gepostet)
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { LOESUNG } from './texte.mjs';
import { seite, rendern, browserOptionen } from './werkzeug.mjs';

const L = LOESUNG.de, fall = JSON.parse(readFileSync('beispiel/lernbeispiel.json', 'utf8'));
const TMP = 'ausgabe/stimme', datei = `loesung-${L.version}-de.mp4`;
rmSync('ausgabe', { recursive: true, force: true });
mkdirSync('ausgabe');

// Im Workflow: fertiges Video nur zum Posten bereitlegen (die Stimme gibt es dort nicht)
if (process.argv.includes('--bereitstellen')) {
  copyFileSync(`fertig/${datei}`, `ausgabe/${datei}`);
  writeFileSync('ausgabe/faelle.json', JSON.stringify({ de: { tag: `loesung-${L.version}`, titel: L.titel, datei, post: L.post, sofort: true } }, null, 2));
  console.log('Bereitgestellt:', datei);
  process.exit(0);
}
mkdirSync(TMP, { recursive: true });
mkdirSync('fertig', { recursive: true });

// 1. Jeden Satz einzeln sprechen lassen, damit Untertitel und Bilder genau zur Stimme passen
const R = 22050, PAUSE_SATZ = 0.35, PAUSE_SZENE = 0.9, VORLAUF = 0.4;
let t = 0, n = 0;
const teile = [], szenen = [];
for (const sz of L.szenen) {
  const start = t;
  t += VORLAUF;
  const saetze = [];
  for (const satz of sz.saetze) {
    const datei = `${TMP}/${String(n++).padStart(3, '0')}.wav`;
    execFileSync(process.env.PIPER, ['-I', '-m', 'piper', '-m', process.env.PIPER_STIMME, '-f', datei, '--length-scale', process.env.TEMPO ?? '1.0', '--sentence-silence', '0'], { input: satz.sprache ?? satz.text });
    const pcm = readFileSync(datei).subarray(44);
    const dauer = pcm.length / 2 / R;
    saetze.push({ text: satz.text, start: t - start, dauer });
    teile.push({ pcm, ab: t });
    t += dauer + PAUSE_SATZ;
  }
  t += PAUSE_SZENE - PAUSE_SATZ;
  szenen.push({ ...sz, start, saetze });
}
const ENDE = t + 0.6;

// 2. Alle Sätze zu einer Sprachspur zusammensetzen
const n2 = Math.ceil(ENDE * R), spur = Buffer.alloc(44 + n2 * 2);
spur.write('RIFF', 0); spur.writeUInt32LE(36 + n2 * 2, 4); spur.write('WAVEfmt ', 8); spur.writeUInt32LE(16, 16);
spur.writeUInt16LE(1, 20); spur.writeUInt16LE(1, 22); spur.writeUInt32LE(R, 24); spur.writeUInt32LE(R * 2, 28);
spur.writeUInt16LE(2, 32); spur.writeUInt16LE(16, 34); spur.write('data', 36); spur.writeUInt32LE(n2 * 2, 40);
for (const { pcm, ab } of teile) pcm.copy(spur, 44 + Math.round(ab * R) * 2);
const stimme = `${TMP}/alles.wav`;
writeFileSync(stimme, spur);

// 3. Bilder erzeugen und mit Stimme und Hintergrundton zusammensetzen
const browser = await chromium.launch(browserOptionen());
const page = await seite(browser, 'loesung.html');
await page.evaluate(d => window.aufbauen(d), { fall, szenen, ende: ENDE, t: L.t });
await rendern(page, ENDE, szenen.map(s => s.start), `fertig/${datei}`, { stimme });
await browser.close();
rmSync(TMP, { recursive: true, force: true });
console.log(szenen.map(s => `${s.start.toFixed(1)} s  ${s.marke ?? ''} ${s.titel ?? s.art}`).join('\n'));
console.log(`Fertig: fertig/${datei} (${ENDE.toFixed(1)} s)`);
