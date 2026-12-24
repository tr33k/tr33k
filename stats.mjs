// Writes a neofetch-style stats block into README.md. No dependencies.
import { readFileSync, writeFileSync } from "node:fs";

const USER = "tr33k";
const TOP_LANGS = 4;
// Copies of other people's projects that GitHub does not mark as forks.
const EXCLUDE = ["mobile", "SurfSense", "vprofile-project"];
const TUX = [
  "    .--.    ",
  "   |o_o |   ",
  "   |:_/ |   ",
  "  //   \\ \\  ",
  " (|     | ) ",
  "/'\\_   _/`\\ ",
  "\\___)=(___/ ",
];

const headers = { Accept: "application/vnd.github+json", "User-Agent": "profile-stats" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function api(path) {
  const res = await fetch(`https://api.github.com/${path}`, { headers });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

const user = await api(`users/${USER}`);
const repos = (await api(`users/${USER}/repos?per_page=100&type=owner`)).filter(
  (r) => !r.fork && !EXCLUDE.includes(r.name),
);
const commits = await api(`search/commits?q=author:${USER}&per_page=1`);
const prs = await api(`search/issues?q=author:${USER}+type:pr+is:merged&per_page=1`);

let downloads = 0;
const langs = {};
for (const repo of repos) {
  for (const release of await api(`repos/${USER}/${repo.name}/releases?per_page=100`))
    for (const asset of release.assets) downloads += asset.download_count;
  for (const [lang, bytes] of Object.entries(await api(`repos/${USER}/${repo.name}/languages`)))
    langs[lang] = (langs[lang] ?? 0) + bytes;
}

const now = new Date();
const born = new Date(user.created_at);
let months = (now.getUTCFullYear() - born.getUTCFullYear()) * 12 + now.getUTCMonth() - born.getUTCMonth();
if (now.getUTCDate() < born.getUTCDate()) months--;

const n = (x) => x.toLocaleString("en-US");
const row = (key, value) => `${key.padEnd(11)}${value}`;
const title = `deva@${USER}`;
const info = [
  title,
  "-".repeat(title.length),
  row("uptime", `${Math.floor(months / 12)}y ${months % 12}m`),
  row("commits", n(commits.total_count)),
  row("merged prs", n(prs.total_count)),
  row("stars", n(repos.reduce((sum, r) => sum + r.stargazers_count, 0))),
  row("downloads", n(downloads)),
];

const total = Object.values(langs).reduce((a, b) => a + b, 0);
const bars = Object.entries(langs)
  .sort((a, b) => b[1] - a[1])
  .slice(0, TOP_LANGS)
  .map(([lang, bytes]) => {
    const share = bytes / total;
    const filled = Math.max(1, Math.round(share * 20));
    return `${lang.padEnd(12)}${"█".repeat(filled)}${"░".repeat(20 - filled)} ${(share * 100).toFixed(1).padStart(5)}%`;
  });

const block = ["```text", `$ neofetch`, ...TUX.map((art, i) => `${art}  ${info[i]}`), "", ...bars, "```"].join("\n");

const readme = readFileSync("README.md", "utf8");
const markers = /(<!-- stats:start -->)[\s\S]*?(<!-- stats:end -->)/;
if (!markers.test(readme)) throw new Error("stats markers not found in README.md");
writeFileSync("README.md", readme.replace(markers, (_, start, end) => `${start}\n${block}\n${end}`));
console.log(block);
