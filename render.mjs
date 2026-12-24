// Draws the cyberpunk SVGs. Pure functions: data in, SVG text out.
const YELLOW = "#fcee0a", CYAN = "#00e5ff", RED = "#ff2a5f", INK = "#0a0910", PANEL = "#12101c", TEXT = "#d9e6ee", DIM = "#8a93a8";
const MONO = "'JetBrains Mono','Cascadia Code',Consolas,Menlo,'DejaVu Sans Mono','Liberation Mono',monospace";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const n = (x) => x.toLocaleString("en-US");

// Hand-drawn 88x110 letterforms, so the logo never depends on installed fonts.
const GLYPHS = {
  T: "M0 0H88V14L78 24H56V110H32V24H0Z",
  R: "M0 0H70L84 14V52L72 65L88 110H61L46 68H24V110H0ZM24 23V46H60V23Z",
  3: "M0 0H70L84 14V46L76 55L84 64V96L70 110H0V86H60V66H18V44H60V24H0Z",
  K: "M0 0H24V42H33L58 0H86L54 54L88 110H60L33 66H24V110H0Z",
};

export function banner({ commits, prs, stars, downloads, uptime, since, langs }) {
  const logo = [..."TR33K"].map((c, i) => `<path transform="translate(${i * 100})" d="${GLYPHS[c]}"/>`).join("");
  const stats = [["COMMITS", n(commits)], ["MERGED PRS", n(prs)], ["STARS", n(stars)], ["DOWNLOADS", n(downloads)], ["UPTIME", uptime]];
  const tiles = stats.map(([label, value], i) => {
    const x = 32 + i * 157;
    return `<path d="M${x} 222V286" stroke="${RED}" stroke-width="3"/><text x="${x + 14}" y="252" class="v">${esc(value)}</text><text x="${x + 14}" y="282" class="l">${label}</text>`;
  }).join("");

  const colors = [CYAN, YELLOW, RED, "#a970ff"];
  const CELLS = 48, step = 776 / CELLS;
  let cells = "", used = 0;
  langs.forEach(({ share }, i) => {
    const count = Math.min(CELLS - used, Math.max(1, Math.round(share * CELLS)));
    for (let k = 0; k < count; k++, used++) cells += `<path d="M${(32 + used * step + 5).toFixed(1)} 326h11l-5 22h-11z" fill="${colors[i]}"/>`;
  });
  for (; used < CELLS; used++) cells += `<path d="M${(32 + used * step + 5).toFixed(1)} 326h11l-5 22h-11z" fill="#2b2840"/>`;
  const legend = langs.map(({ name, share }, i) => {
    const x = 32 + i * 197;
    return `<path d="M${x + 3} 370h9l-3 13h-9z" fill="${colors[i]}"/><text x="${x + 20}" y="382" class="g">${esc(name.toUpperCase())} <tspan fill="${DIM}">${(share * 100).toFixed(0)}%</tspan></text>`;
  }).join("");

  const widths = [3, 1, 5, 2, 1, 4, 1, 2, 6, 1, 3, 2, 1, 5, 1, 3, 1, 2, 4, 1, 1, 3];
  let bx = 580;
  const barcode = widths.map((w) => { const r = `<rect x="${bx}" y="128" width="${w * 1.7}" height="26"/>`; bx += w * 1.7 + 4; return r; }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 840 410" role="img" aria-label="TR33K. ${stats.map(([l, v]) => `${l.toLowerCase()}: ${v}`).join(", ")}">
<style>
text{font-family:${MONO}}
.v{font-size:32px;font-weight:700;fill:${YELLOW}}
.l{font-size:15px;font-weight:600;fill:${CYAN};letter-spacing:1px}
.g{font-size:15px;font-weight:600;fill:${TEXT}}
.k{font-weight:700;fill:${INK}}
.a{animation:a 5s steps(1) infinite}.b{animation:b 5s steps(1) infinite}
.s{animation:s 6s linear infinite}
@keyframes a{0%,86%,100%{transform:translate(-5px,0)}88%{transform:translate(-16px,2px)}91%{transform:translate(9px,-2px)}94%{transform:translate(-9px,0)}}
@keyframes b{0%,86%,100%{transform:translate(5px,0)}88%{transform:translate(14px,-2px)}91%{transform:translate(-10px,2px)}94%{transform:translate(8px,0)}}
@keyframes s{from{transform:translateY(0)}to{transform:translateY(250px)}}
@media(prefers-reduced-motion:reduce){.a,.b,.s{animation:none}.a{transform:translate(-5px,0)}.b{transform:translate(5px,0)}}
</style>
<defs>
<g id="logo" fill-rule="evenodd">${logo}</g>
<clipPath id="frame"><path d="M0 0H812L840 28V410H28L0 382Z"/></clipPath>
<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#000" stroke-opacity=".35" stroke-width="2"/></pattern>
<linearGradient id="beam" x2="0" y2="1"><stop stop-color="${CYAN}" stop-opacity="0"/><stop offset="1" stop-color="${CYAN}" stop-opacity=".16"/></linearGradient>
</defs>
<g clip-path="url(#frame)">
<rect width="840" height="410" fill="${INK}"/>
<rect y="180" width="840" height="230" fill="url(#scan)"/>
<rect class="s" y="120" width="840" height="40" fill="url(#beam)"/>
<path d="M0 0H840V170H566L544 192H0Z" fill="${YELLOW}"/>
<path d="M556 192L574 174H840V179H577L564 192Z" fill="${RED}"/>
<g transform="translate(36 40)">
<g class="a" fill="${CYAN}"><use xlink:href="#logo" href="#logo"/></g>
<g class="b" fill="${RED}"><use xlink:href="#logo" href="#logo"/></g>
<use xlink:href="#logo" href="#logo" fill="${INK}"/>
<path d="M-36 71H474" stroke="${YELLOW}" stroke-width="3"/>
</g>
<text x="580" y="66" class="k" font-size="34">DEVA</text>
<text x="580" y="91" class="k" font-size="16">OPEN-SOURCE DEVELOPER</text>
<text x="580" y="113" class="k" font-size="16">ONLINE SINCE ${esc(since)}</text>
<g fill="${INK}">${barcode}</g>
${tiles}
${cells}
${legend}
<path d="M1 1V381L29 409H839V180" fill="none" stroke="${CYAN}" stroke-width="2"/>
</g>
</svg>
`;
}

export function card({ title, lines, meta }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -4 410 158" role="img" aria-label="${esc(`${title}: ${lines.join(" ")}`)}">
<style>text{font-family:${MONO}}</style>
<path d="M1 1H387L409 23V149H23L1 127Z" fill="${PANEL}" stroke="${CYAN}" stroke-width="2"/>
<path d="M1 1H9V135L1 127Z" fill="${YELLOW}"/>
<path d="M372 32L384 44L372 56" fill="none" stroke="${RED}" stroke-width="4"/>
<text x="28" y="46" font-size="24" font-weight="700" fill="${YELLOW}">${esc(title)}</text>
${lines.map((line, i) => `<text x="28" y="${75 + i * 20}" font-size="15" fill="${TEXT}">${esc(line)}</text>`).join("\n")}
<text x="28" y="129" font-size="14" font-weight="600" fill="${CYAN}">${esc(meta.join("  /  "))}</text>
</svg>
`;
}
