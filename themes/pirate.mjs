// Pirate theme: wanted poster, ship at sea, parchment cards. All artwork is original.
const INK = "#3a2213", PAPER = "#f1dcaa", EDGE = "#c79f62", RED = "#c8321f", CREAM = "#fff6dc", NAVY = "#0c2f4a", GOLD = "#ffc83a";
const SERIF = "Rockwell,'Roboto Slab',Georgia,'DejaVu Serif','Noto Serif',serif";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const n = (x) => x.toLocaleString("en-US");

// Hand-drawn slab letters, 80 units tall: [width, path].
const GLYPHS = {
  W: [90, "M0 0H32V10H25L33 50L41 14H49L57 50L65 10H58V0H90V10H83L68 80H52L45 44L38 80H22L7 10H0Z"],
  A: [80, "M28 0H52L73 70H80V80H46V70H54L51 59H29L26 70H34V80H0V70H7ZM40 20L32 48H48Z"],
  N: [80, "M0 0H28L54 46V10H46V0H80V10H72V80H54L26 32V70H34V80H0V70H8V10H0Z"],
  T: [70, "M0 0H70V26H60L57 11H44V70H53V80H17V70H26V11H13L10 26H0Z"],
  E: [64, "M0 0H62V24H52L49 11H27V34H38V26H47V53H38V45H27V69H50L54 54H64V80H0V70H9V10H0Z"],
  D: [74, "M0 0H44Q74 0 74 40Q74 80 44 80H0V70H9V10H0ZM27 11V69H41Q55 69 55 40Q55 11 41 11Z"],
  R: [78, "M0 0H44Q70 0 70 23Q70 40 55 45L66 70H78V80H54L38 47H27V70H35V80H0V70H9V10H0ZM27 11V36H41Q52 36 52 23Q52 11 41 11Z"],
  3: [62, "M0 0H58V10L38 32Q62 34 62 56Q62 80 31 80Q0 80 0 58H17Q17 69 31 69Q44 69 44 56Q44 43 28 43H18V34L36 12H14L11 24H0Z"],
  K: [80, "M0 0H35V10H27V34L48 10H41V0H76V10H69L46 35L70 70H80V80H46V70H49L34 47L27 55V70H35V80H0V70H9V10H0Z"],
};
function word(text, x, y, width, height) {
  const gap = 5, total = [...text].reduce((sum, c) => sum + GLYPHS[c][0] + gap, -gap);
  let at = 0;
  const paths = [...text].map((c) => { const p = `<path transform="translate(${at})" d="${GLYPHS[c][1]}"/>`; at += GLYPHS[c][0] + gap; return p; }).join("");
  return `<g transform="translate(${x} ${y}) scale(${(width / total).toFixed(4)} ${height / 80})" fill="${INK}" fill-rule="evenodd">${paths}</g>`;
}

// Jolly Roger: the eyes are a terminal prompt, > and _. Centred on 0,0.
const cutlass = `<path d="M-76 -54Q-26 -44 44 30L30 44Q-46 -4 -76 -54Z" fill="${CREAM}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M24 50L48 26" stroke="${GOLD}" stroke-width="9" stroke-linecap="round"/><path d="M40 42L60 62" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
const ROGER = `<g id="roger"><g transform="scale(1.32 1.2)">${cutlass}<g transform="scale(-1 1)">${cutlass}</g></g>
<path d="M0 -56C33 -56 49 -34 49 -9C49 8 41 18 31 24V44Q0 56 -31 44V24C-41 18 -49 8 -49 -9C-49 -34 -33 -56 0 -56Z" fill="${CREAM}" stroke="${INK}" stroke-width="5"/>
<path d="M-32 -18L-12 -4L-32 10" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="miter"/><path d="M9 9H35" stroke="${INK}" stroke-width="9"/>
<path d="M0 14L-6 25H6Z" fill="${INK}"/><path d="M-29 32Q0 41 29 32M-16 35V48M0 37V51M16 35V48" fill="none" stroke="${INK}" stroke-width="4"/></g>`;

const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 40Q-22 40 -22 24Q-22 9 -5 9Q0 -12 24 -9Q38 -28 60 -14Q80 -16 82 5Q104 5 104 23Q104 40 84 40Z" fill="${CREAM}"/>`;
const wave = (y, amp, step) => { let d = `M-${step * 2} ${y}`; for (let x = -step * 2; x < 840 + step * 2; x += step) d += `q${step / 4} -${amp} ${step / 2} 0t${step / 2} 0`; return `${d}V460H-${step * 2}Z`; };

const SHIP = `<path d="M8 -166V22" stroke="#5b341c" stroke-width="8"/><path d="M-62 -98V18" stroke="#5b341c" stroke-width="6"/>
<path d="M8 -168L52 -157L8 -146Z" fill="${INK}"/>
<path d="M-44 -140H62Q82 -92 60 -38H-42Q-20 -92 -44 -140Z" fill="${CREAM}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M-94 -92H-42Q-32 -62 -44 -24H-92Q-80 -62 -94 -92Z" fill="${CREAM}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M-86 -80H-38M-84 -52H-38" stroke="${RED}" stroke-width="8"/>
<use href="#roger" xlink:href="#roger" transform="translate(20 -88) scale(.5)"/>
<path d="M58 0L128 -38" stroke="#5b341c" stroke-width="7" stroke-linecap="round"/>
<path d="M-118 -26H-70V-4H52L96 -14Q92 34 58 52H-82Q-110 34 -118 -26Z" fill="#9a5527" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M-114 -6H-70M-108 14H84M-98 32H74" stroke="${INK}" stroke-width="3"/><path d="M-119 -26H-68M-70 -4H54L98 -15" fill="none" stroke="${GOLD}" stroke-width="7"/>
<g fill="${INK}"><circle cx="-44" cy="5" r="6"/><circle cx="-10" cy="5" r="6"/><circle cx="24" cy="5" r="6"/></g>`;

export function banner({ commits, prs, stars, downloads, uptime, langs }) {
  const bounty = stars * 1_000_000 + downloads * 10_000;
  const [years, months] = uptime.match(/\d+/g).map(Number);
  const age = `${years} year${years === 1 ? "" : "s"} ${months} month${months === 1 ? "" : "s"}`;
  const stats = [["COMMITS", n(commits)], ["MERGED PRS", n(prs)], ["STARS", n(stars)], ["DOWNLOADS", n(downloads)]];
  const tiles = stats.map(([label, value], i) => `<text x="${342 + i * 122}" y="136" class="v">${esc(value)}</text><text x="${342 + i * 122}" y="156" class="l">${label}</text>`).join("");

  const colors = [GOLD, "#ff7a59", CREAM, "#6fd3c1"], WIDTH = 466;
  let x = 342;
  const bar = langs.map(({ share }, i) => { const w = share * WIDTH; const r = `<rect x="${x.toFixed(1)}" y="392" width="${Math.max(3, w - 3).toFixed(1)}" height="14" fill="${colors[i]}"/>`; x += w; return r; }).join("");
  const labels = langs.map(({ name, share }) => `${name} ${(share * 100).toFixed(0)}%`);
  const room = (WIDTH - 20 * langs.length) / labels.join("").length;
  const slots = labels.map((_, i) => 342 + labels.slice(0, i).reduce((sum, l) => sum + l.length * room + 20, 0));
  const legend = labels.map((label, i) => `<circle cx="${slots[i] + 5}" cy="426" r="5" fill="${colors[i]}"/><text x="${slots[i] + 15}" y="431" class="g">${esc(label)}</text>`).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 840 450" role="img" aria-label="Wanted: TR33K. Bounty ${n(bounty)}. ${stats.map(([l, v]) => `${l.toLowerCase()}: ${v}`).join(", ")}, at sea ${age}">
<style>
text{font-family:${SERIF};fill:${NAVY}}
.v{font-size:32px;font-weight:700}
.l{font-size:14px;font-weight:700}
.g{font-size:13px;font-weight:700;fill:${CREAM}}
.p{fill:${INK};font-weight:700;text-anchor:middle}
.ship{animation:bob 5s ease-in-out infinite;transform-origin:680px 340px}
.w1{animation:w 9s linear infinite}.w2{animation:w 6s linear infinite reverse}
.c{animation:c 40s ease-in-out infinite alternate}
@keyframes bob{0%,100%{transform:rotate(-2.5deg) translateY(2px)}50%{transform:rotate(2.5deg) translateY(-5px)}}
@keyframes w{to{transform:translateX(80px)}}
@keyframes c{to{transform:translateX(50px)}}
@media(prefers-reduced-motion:reduce){.ship,.w1,.w2,.c{animation:none}}
</style>
<defs>${ROGER}
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#4fbdf0"/><stop offset="1" stop-color="#d6f3f7"/></linearGradient>
<clipPath id="frame"><rect width="840" height="450" rx="10"/></clipPath>
<clipPath id="photo"><rect x="24" y="76" width="212" height="152"/></clipPath></defs>
<g clip-path="url(#frame)">
<rect width="840" height="450" fill="url(#sky)"/>
<g class="c">${cloud(350, 226, 1)}${cloud(470, 268, 0.7)}${cloud(690, 34, 0.9)}${cloud(770, 190, 0.8)}</g>
<path d="M352 340Q380 306 412 318Q440 288 474 316Q506 318 520 340Z" fill="#4f9d5d"/><path d="M340 342Q430 322 534 342Z" fill="#f0d08a"/>
<path class="w1" d="${wave(334, 9, 80)}" fill="#2f9ccb"/>
<g class="ship"><g transform="translate(672 322) scale(.86)">${SHIP}</g></g>
<path class="w2" d="${wave(356, 10, 80)}" fill="#1977a8"/>
<path class="w1" d="${wave(378, 7, 80)}" fill="${NAVY}"/>
<text x="340" y="62" font-size="42" font-weight="700">Deva</text>
<text x="342" y="88" font-size="17" font-weight="700">Open-source developer, ${age} at sea</text>
${tiles}${bar}${legend}
<g transform="translate(34 28) rotate(-3 130 195)">
<path d="M5 9L70 4L140 8L212 3L261 8L257 90L262 180L256 280L261 392L190 388L120 394L52 389L2 393L6 300L0 200L5 100Z" fill="${NAVY}" opacity=".35"/>
<path d="M0 2L66 -2L138 2L206 -3L258 2L254 84L259 176L253 276L258 386L188 382L118 388L50 383L-2 387L3 296L-3 196L2 96Z" fill="${PAPER}" stroke="${EDGE}" stroke-width="3"/>
${word("WANTED", 24, 18, 212, 48)}
<rect x="24" y="76" width="212" height="152" fill="${RED}"/>
<g clip-path="url(#photo)"><g stroke="#e0533a" stroke-width="16">${Array.from({ length: 12 }, (_, i) => `<path d="M130 152L${(130 + 200 * Math.cos((i * Math.PI) / 6)).toFixed(0)} ${(152 + 200 * Math.sin((i * Math.PI) / 6)).toFixed(0)}"/>`).join("")}</g><use href="#roger" xlink:href="#roger" transform="translate(130 152) scale(1.02)"/></g>
<rect x="24" y="76" width="212" height="152" fill="none" stroke="${INK}" stroke-width="4"/>
<text x="130" y="251" class="p" font-size="17" textLength="206">DEAD OR ALIVE</text>
${word("TR33K", 30, 262, 200, 48)}
<g fill="none" stroke="${INK}" stroke-width="4"><path d="M30 327V353M26 327H38Q46 327 46 333.500Q46 340 38 340H30M38 340Q48 340 48 346.500Q48 353 38 353H26M22 340H40"/></g>
<text x="143" y="352" class="p" font-size="29" textLength="178" lengthAdjust="spacingAndGlyphs">${n(bounty)}</text>
<text x="130" y="374" class="p" font-size="11">1M per star, 10K per download</text>
<circle cx="129" cy="8" r="6" fill="#8a8f98" stroke="${INK}" stroke-width="2"/>
</g></g>
</svg>
`;
}

// Wax seal icons, drawn in a 40x40 box centred on 0,0.
const ICONS = {
  "stremio-premium": `<path d="M-8 -13L14 0L-8 13Z" fill="${CREAM}"/>`,
  "smart-lg-remote": `<rect x="-8" y="-16" width="16" height="32" rx="5" fill="${CREAM}"/><circle cy="-8" r="3" fill="${RED}"/><path d="M-3 2H3M-3 8H3" stroke="${RED}" stroke-width="3"/>`,
  rustorrent: `<path d="M0 -14V8M-10 -1L0 9L10 -1M-13 15H13" fill="none" stroke="${CREAM}" stroke-width="5"/>`,
  Leechio: `<path d="M-14 6Q-14 -13 0 -13Q14 -13 14 6M-7 7Q-7 -5 0 -5Q7 -5 7 7" fill="none" stroke="${CREAM}" stroke-width="4"/><circle cy="9" r="4" fill="${CREAM}"/>`,
  "fs0s_grub_theme-": `<path d="M-13 -10L-2 0L-13 10M2 11H14" fill="none" stroke="${CREAM}" stroke-width="5"/>`,
  "all-repos": `<path d="M0 -17L5 -5L17 0L5 5L0 17L-5 5L-17 0L-5 -5Z" fill="${CREAM}"/><circle r="3" fill="${RED}"/>`,
};

export function card({ repo, title, lines, meta }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -4 410 158" role="img" aria-label="${esc(`${title}: ${lines.join(" ")}`)}">
<style>text{font-family:${SERIF};fill:${INK}}</style>
<path d="M3 4L80 1L170 4L260 1L340 4L407 2L404 50L408 100L405 148L320 146L230 149L140 146L60 149L2 147L5 100L1 52Z" fill="${PAPER}" stroke="${EDGE}" stroke-width="2"/>
<path d="M14 14H396V136H14Z" fill="none" stroke="${EDGE}" stroke-width="1.500"/>
<g transform="translate(364 45)"><path d="M0 -29L10 -26L20 -21L26 -11L29 0L26 11L21 20L11 27L0 28L-11 27L-20 20L-27 11L-28 0L-27 -11L-20 -21L-11 -26Z" fill="${RED}"/><circle r="22" fill="none" stroke="#8f1f12" stroke-width="2"/>${ICONS[repo] ?? ICONS["all-repos"]}</g>
<text x="28" y="48" font-size="25" font-weight="700">${esc(title)}</text>
${lines.map((line, i) => `<text x="28" y="${74 + i * 19}" font-size="15">${esc(line)}</text>`).join("\n")}
<text x="28" y="123" font-size="14" font-weight="700" style="fill:#a32615">${esc(meta.join("  /  "))}</text>
</svg>
`;
}
