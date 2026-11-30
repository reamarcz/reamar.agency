// Vygeneruje src/styles/klienti-web-fonts.css: větší drobné písmo pro /spoluprace-klienti na telefonu.
// Každé pravidlo z klienti-deck.css s font-size v cqw dostane kopii pod .kdeck--web
// s font-size: max(N cqw, 8px + 2.2 × N px). Velké nadpisy se nemění, drobný text dostane spodní hranici.
// Spustit znovu po změně velikostí písma v klienti-deck.css:  node scripts/klienti-web-fonts.mjs
import fs from 'node:fs';

const src = new URL('../src/styles/klienti-deck.css', import.meta.url);
const out = new URL('../src/styles/klienti-web-fonts.css', import.meta.url);
const css = fs.readFileSync(src, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

const minPx = (cqw) => Math.round((8 + 2.2 * cqw) * 2) / 2;

const lines = [];
let depth = 0;
let i = 0;
while (i < css.length) {
  const open = css.indexOf('{', i);
  if (open < 0) break;
  const prelude = css.slice(i, open).trim();
  if (prelude.startsWith('@')) {
    // @page / @media: obsah přeskočit (tisk a webové media se negenerují)
    let d = 1;
    let j = open + 1;
    while (d > 0 && j < css.length) {
      if (css[j] === '{') d++;
      else if (css[j] === '}') d--;
      j++;
    }
    i = j;
    continue;
  }
  const close = css.indexOf('}', open);
  const body = css.slice(open + 1, close);
  i = close + 1;
  const m = body.match(/font-size:\s*([\d.]+)cqw\s*(!important)?/);
  if (!m || !prelude.includes('.kdeck ')) continue;
  const cqw = parseFloat(m[1]);
  const lifted = minPx(cqw);
  if (lifted <= cqw * 3.9) continue; // na 390 px je písmo už dost velké
  const selector = prelude
    .split(',')
    .map((s) => s.trim().replace(/^\.kdeck /, '.kdeck--web '))
    .join(', ');
  lines.push(`  ${selector} { font-size: max(${cqw}cqw, ${lifted}px)${m[2] ? ' !important' : ''}; }`);
}
void depth;

const header = `/* Vygenerováno skriptem scripts/klienti-web-fonts.mjs, ručně neupravovat.
   Telefon: drobné písmo z klienti-deck.css dostane spodní hranici v px. */

@media (max-width: 759px) {
`;
fs.writeFileSync(out, header + lines.join('\n') + '\n}\n');
console.log('rules', lines.length);
