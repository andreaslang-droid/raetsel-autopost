// Eröffnungsbilder je Schauplatz: szenen/<datei>.svg. Erkannt wird der Schauplatz an seinen vier Orten
// (deutsch oder englisch), weil die Fall-Schnittstelle ihn nicht eigens nennt. Ohne Bild bleibt das Video wie bisher.
import { readFileSync, existsSync } from 'node:fs';

const SZENEN = [
  ['weihnachtsmarkt', ['am Glühweinstand', 'at the mulled wine stall']],
];

export function szenenbild(f) {
  const s = SZENEN.find(([, orte]) => orte.some(o => f.orte?.includes(o)));
  const datei = s && `szenen/${s[0]}.svg`;
  return datei && existsSync(datei) ? readFileSync(datei, 'utf8') : null;
}
