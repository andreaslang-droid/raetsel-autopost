// Plant die fertigen Videos über Buffer ein. Mit --kanaele werden nur die Kanal-IDs angezeigt.
import { readFileSync, writeFileSync } from 'node:fs';

const KEY = process.env.BUFFER_API_KEY;
if (!KEY) throw new Error('Das Secret BUFFER_API_KEY fehlt.');
const cfg = JSON.parse(readFileSync('config.json', 'utf8'));

async function buffer(query, variables = {}) {
  const r = await fetch(process.env.BUFFER_URL || 'https://api.buffer.com', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${KEY}` },
    body: JSON.stringify({ query, variables })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.errors) throw new Error(`Buffer ${r.status}: ${JSON.stringify(j.errors ?? j)}`);
  return j.data;
}

async function kanaele() {
  const { account } = await buffer('query { account { organizations { id } } }');
  const alle = [];
  for (const o of account.organizations)
    alle.push(...(await buffer('query($input: ChannelsInput!) { channels(input: $input) { id name service } }', { input: { organizationId: o.id } })).channels);
  return alle;
}

// Nächster Zeitpunkt HH:MM deutscher Zeit am Tag des Falls, Sommer- und Winterzeit inklusive
export function berlin(tag, uhr) {
  const utc = new Date(`${tag}T${uhr}:00Z`);
  const lokal = new Date(utc.toLocaleString('sv-SE', { timeZone: 'Europe/Berlin' }).replace(' ', 'T') + 'Z');
  return new Date(utc - (lokal - utc));
}

const META = {
  tiktok: () => ({ tiktok: { isBrandOrganic: true } }),
  instagram: () => ({ instagram: { type: 'reel', shouldShareToFeed: true } }),
  youtube: f => ({ youtube: { title: f.titel.slice(0, 100), categoryId: '24', type: 'short', privacy: 'public', madeForKids: false } })
};

if (process.argv.includes('--kanaele')) {
  for (const k of await kanaele()) console.log(`${k.service.padEnd(12)} ${k.id}  ${k.name}`);
} else {
  const basis = process.env.VIDEO_BASIS.replace(/\/?$/, '/');
  const faelle = JSON.parse(readFileSync('ausgabe/faelle.json', 'utf8'));
  const log = JSON.parse(readFileSync('gepostet.json', 'utf8'));
  const bekannt = new Map((await kanaele()).map(k => [k.id, k]));
  // Optional für Sondervideos: nur ein Dienst (NUR_DIENST=youtube) und/oder feste Zeit deutscher Zeit (UM="2026-12-26 06:00")
  const nurDienst = process.env.NUR_DIENST || null, um = process.env.UM ? process.env.UM.trim().split(/\s+/) : null;
  let fehler = 0, geplant = 0;
  for (const [sprache, f] of Object.entries(faelle)) {
    const url = basis + f.datei;
    for (let i = 0; ; i++) { // warten, bis das Video öffentlich erreichbar ist
      const r = await fetch(url, { method: 'HEAD' }).catch(() => null);
      if (r?.ok) break;
      if (i >= 30) throw new Error(`Video nicht erreichbar: ${url}`);
      await new Promise(w => setTimeout(w, 10000));
    }
    for (const id of cfg.kanaele[sprache]) {
      // Erklärvideos (sofort: true) bekommen einen eigenen Eintrag, damit sie nur einmal gepostet werden
      const schluessel = f.sofort ? `${f.tag}:${sprache}:${id}` : `${sprache}:${id}`;
      if (log[schluessel] === f.tag) { console.log(`Schon eingeplant: ${schluessel}`); continue; }
      try {
        const k = bekannt.get(id);
        if (!k) throw new Error('Kanal-ID in Buffer nicht gefunden');
        if (nurDienst && k.service !== nurDienst) { console.log(`Übersprungen (nur ${nurDienst}): ${k.service} ${k.name}`); continue; }
        if (!META[k.service]) throw new Error(`Dienst ${k.service} wird nicht unterstützt`);
        const zeit = um ? berlin(um[0], um[1]) : f.sofort ? new Date() : berlin(f.tag, cfg.uhrzeit[sprache]);
        const spaeter = zeit > new Date(Date.now() + 5 * 60000);
        // Dienste, die Buffer gerade nicht für später einplanen lässt (config.json „sofortPosten“, z. B. YouTube im
        // Free-Plan seit 2026-12-29): kein Fehler, sondern später sofort posten. Das erledigt der Lauf, den der Worker
        // um 06:15 Uhr anstößt; er holt zugleich alles nach, was nachts fehlgeschlagen ist.
        if (spaeter && !um && cfg.sofortPosten?.includes(k.service)) { console.log(`Später sofort: ${k.service} ${k.name} (nach ${zeit.toISOString()})`); continue; }
        const input = {
          channelId: id, text: f.post, schedulingType: 'automatic',
          mode: spaeter ? 'customScheduled' : 'shareNow', ...(spaeter && { dueAt: zeit.toISOString() }),
          assets: [{ video: { url, ...(k.service !== 'youtube' && { metadata: { thumbnailOffset: 5500 } }) } }],
          metadata: META[k.service](f)
        };
        const { createPost: a } = await buffer('mutation($input: CreatePostInput!) { createPost(input: $input) { ... on PostActionSuccess { post { id } } ... on MutationError { message } } }', { input });
        if (!a.post) throw new Error(a.message ?? 'Unbekannte Antwort');
        log[schluessel] = f.tag;
        // YouTube nimmt nur 1 Post pro Tag an: belegt ein Sondervideo den Tag, entfällt dort das Fallvideo dieses Tages
        if (f.sofort && k.service === 'youtube' && um) log[`${sprache}:${id}`] = um[0];
        writeFileSync('gepostet.json', JSON.stringify(log, null, 2) + '\n');
        geplant++;
        console.log(`Eingeplant: ${k.service} ${k.name} (${spaeter ? zeit.toISOString() : 'sofort'})`);
      } catch (e) { fehler++; console.error(`FEHLER ${schluessel}: ${e.message}`); }
    }
  }
  console.log(`${geplant} eingeplant, ${fehler} Fehler`);
  if (fehler) process.exit(1); // GitHub schickt dann eine E-Mail
}
