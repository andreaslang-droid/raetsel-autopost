// Prüft, ob das Fallvideo von heute schon für alle Kanäle eingeplant ist. Der tägliche Workflow startet
// mehrmals (GitHub lässt geplante Läufe manchmal ausfallen), nur der erste muss etwas tun.
import { readFileSync, appendFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync('config.json', 'utf8'));
const log = JSON.parse(readFileSync('gepostet.json', 'utf8'));
const heute = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());
const offen = process.env.TAEGLICH === 'true'
  ? Object.entries(cfg.kanaele).flatMap(([sprache, ids]) => ids.map(id => `${sprache}:${id}`)).filter(k => log[k] !== heute)
  : ['(kein täglicher Lauf, wird nicht geprüft)'];
console.log(offen.length ? `Noch offen für ${heute}: ${offen.join(', ')}` : `Für ${heute} ist schon alles eingeplant, nichts zu tun.`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `erledigt=${offen.length === 0}\n`);
