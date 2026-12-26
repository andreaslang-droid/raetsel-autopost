// Gemeinsame Bausteine für das tägliche Video und das Erklärvideo
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';

const FPS = 30;

const font = (paket, datei, familie, w) => `@font-face{font-family:"${familie}";font-weight:${w};src:url(data:font/woff2;base64,${readFileSync(`node_modules/@fontsource/${paket}/files/${datei}`).toString('base64')})}`;
export const fonts = () => [font('anton', 'anton-latin-400-normal.woff2', 'Anton', 400),
  ...[600, 700].map(w => font('libre-franklin', `libre-franklin-latin-${w}-normal.woff2`, 'Libre Franklin', w))].join('');

// Vorlage laden, Schriften einsetzen und auf einer neuen Seite öffnen (Standard: Hochformat für Shorts)
export async function seite(browser, datei, groesse = { width: 1080, height: 1920 }) {
  const page = await browser.newPage({ viewport: groesse });
  await page.setContent(readFileSync(datei, 'utf8').replace('/*FONTS*/', fonts));
  await page.evaluate(() => Promise.all(['400 20px Anton', '600 20px "Libre Franklin"', '700 20px "Libre Franklin"'].map(x => document.fonts.load(x))));
  return page;
}

// Eigener Ton: Uhrticken, tiefer Grundton, Schlag bei jedem Szenenwechsel. Keine Musikrechte nötig.
export function ton(dauer, datei, schlag) {
  const R = 44100, n = Math.round(R * dauer), b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 2, 28);
  b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  const W = 2 * Math.PI;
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

// Seite Bild für Bild abfotografieren (window.zeige(t)) und mit Ton zu einer MP4 zusammensetzen.
// Mit stimme (WAV-Datei) wird die Sprache über den leiser gestellten Hintergrundton gelegt (Lautstärke: hintergrund).
export async function rendern(page, dauer, schlag, mp4, { stimme, hintergrund = 0.3 } = {}) {
  const wav = mp4.replace(/\.mp4$/, '.wav');
  ton(dauer, wav, schlag);
  const tonspur = stimme
    ? ['-i', stimme, '-filter_complex', `[1:a]volume=${hintergrund}[h];[2:a]aresample=44100,loudnorm=I=-12:TP=-1.5:LRA=11[s];[h][s]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.89:level=0[a]`, '-map', '0:v', '-map', '[a]']
    : [];
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', wav, ...tonspur,
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '160k', '-ar', '44100', '-movflags', '+faststart', '-shortest', mp4],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  const fertig = once(ff, 'close');
  for (let i = 0; i < Math.round(dauer * FPS); i++) {
    await page.evaluate(t => window.zeige(t), i / FPS);
    if (!ff.stdin.write(await page.screenshot({ type: 'jpeg', quality: 95 }))) await once(ff.stdin, 'drain');
  }
  ff.stdin.end();
  if ((await fertig)[0] !== 0) throw new Error('ffmpeg ist fehlgeschlagen');
  rmSync(wav);
}

export const browserOptionen = () => process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {};
