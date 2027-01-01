// Sprecherin für die langen Erklärvideos: Google Cloud Text-to-Speech, de-DE-Chirp3-HD-Leda.
// Den API-Schlüssel holt das Modul aus dem macOS-Schlüsselbund (Dienst „google-tts“) oder aus GOOGLE_TTS_KEY;
// er steht nie in einer Datei. Gesprochene Sätze liegen in stimme-cache/, damit Wiederholungen nichts kosten.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';

export const STIMME = 'de-DE-Chirp3-HD-Leda', R = 24000;
const TEMPO = Number(process.env.TEMPO ?? 0.97), CACHE = 'stimme-cache';
const PAUSE_SATZ = 0.4, PAUSE_SZENE = 1.0, VORLAUF = 0.5;

function schluessel() {
  if (process.env.GOOGLE_TTS_KEY) return process.env.GOOGLE_TTS_KEY;
  try { return execFileSync('security', ['find-generic-password', '-s', 'google-tts', '-w'], { encoding: 'utf8' }).trim(); }
  catch { throw new Error('Kein Google-API-Schlüssel: im Schlüsselbund unter „google-tts“ ablegen oder GOOGLE_TTS_KEY setzen.'); }
}

// Einen Satz sprechen lassen, Ergebnis: 16-Bit-PCM mono mit 24 kHz (ohne WAV-Kopf)
let KEY;
export async function sprich(text) {
  mkdirSync(CACHE, { recursive: true });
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
export const zeit = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// Alle Sätze aller Szenen einzeln sprechen (damit Untertitel und Bilder genau zur Stimme passen) und zu einer
// WAV-Datei zusammensetzen. Ergebnis: Szenen mit Startzeit, Sätze mit Start (relativ zur Szene) und Dauer, Gesamtlänge.
export async function sprachspur(szenenVorlage, datei) {
  let t = 0;
  const teile = [], szenen = [];
  for (const sz of szenenVorlage) {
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
  const ende = t + 1.5;
  const n = Math.ceil(ende * R), spur = Buffer.concat([wavKopf(n), Buffer.alloc(n * 2)]);
  for (const { pcm, ab } of teile) pcm.copy(spur, 44 + Math.round(ab * R) * 2);
  writeFileSync(datei, spur);
  return { szenen, ende };
}
