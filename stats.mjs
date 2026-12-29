// Fetches live GitHub stats and redraws the SVGs in assets/. No dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const THEME = "pirate"; // or "cyberpunk"
const { banner, card } = await import(`./themes/${THEME}.mjs`);

const USER = "tr33k";
// Copies of other people's projects that GitHub does not mark as forks.
// Left out of languages and downloads; stars count every repo.
const EXCLUDE = ["mobile", "SurfSense", "vprofile-project"];
export const PROJECTS = [
  { repo: "stremio-premium", title: "Stremio Premium", lines: ["Unofficial Stremio desktop client.", "Skip intro, media info, night mode."] },
  { repo: "smart-lg-remote", title: "Smart LG Remote", lines: ["Android remote for LG webOS TVs.", "Touchpad and offline voice commands."] },
  { repo: "rustorrent", title: "rustorrent", lines: ["BitTorrent client in Rust. DHT, magnet", "links and a live terminal dashboard."] },
  { repo: "Leechio", title: "Leechio", lines: ["Self-hosted TorrentLeech addon for", "Stremio. Streams while downloading."] },
  { repo: "fs0s_grub_theme-", title: "fs0s_grub_theme", lines: ["GRUB boot menu theme with an", "install script."] },
];

const headers = { Accept: "application/vnd.github+json", "User-Agent": "profile-stats" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function api(path) {
  const res = await fetch(`https://api.github.com/${path}`, { headers });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

async function collect() {
  const [user, all, commits, prs] = await Promise.all([
    api(`users/${USER}`),
    api(`users/${USER}/repos?per_page=100&type=owner`),
    api(`search/commits?q=author:${USER}&per_page=1`),
    api(`search/issues?q=author:${USER}+type:pr+is:merged&per_page=1`),
  ]);
  const langs = {};
  const repos = await Promise.all(
    all.filter((r) => !r.fork && !EXCLUDE.includes(r.name)).map(async (r) => {
      const [releases, bytes] = await Promise.all([
        api(`repos/${USER}/${r.name}/releases?per_page=100`),
        api(`repos/${USER}/${r.name}/languages`),
      ]);
      for (const [lang, size] of Object.entries(bytes)) langs[lang] = (langs[lang] ?? 0) + size;
      const downloads = releases.flatMap((x) => x.assets).reduce((sum, a) => sum + a.download_count, 0);
      return { name: r.name, language: r.language, stars: r.stargazers_count, downloads };
    }),
  );
  const stars = all.reduce((sum, r) => sum + r.stargazers_count, 0);
  return { stars, created: user.created_at, publicRepos: user.public_repos, commits: commits.total_count, prs: prs.total_count, repos, langs };
}

export function draw({ stars, created, publicRepos, commits, prs, repos, langs }) {
  const now = new Date(), born = new Date(created);
  let months = (now.getUTCFullYear() - born.getUTCFullYear()) * 12 + now.getUTCMonth() - born.getUTCMonth();
  if (now.getUTCDate() < born.getUTCDate()) months--;
  const downloads = repos.reduce((total, r) => total + r.downloads, 0);
  const bytes = Object.values(langs).reduce((a, b) => a + b, 0);

  mkdirSync("assets", { recursive: true });
  writeFileSync("assets/banner.svg", banner({
    commits, prs, stars, downloads,
    uptime: `${Math.floor(months / 12)}Y ${months % 12}M`,
    since: created.slice(0, 7).replace("-", "."),
    langs: Object.entries(langs).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name, size]) => ({ name, share: size / bytes })),
  }));
  for (const { repo, title, lines } of PROJECTS) {
    const r = repos.find((x) => x.name === repo);
    if (!r) throw new Error(`project repo not found: ${repo}`);
    const meta = [r.language, r.stars && `${r.stars} ${r.stars === 1 ? "star" : "stars"}`, r.downloads && `${r.downloads.toLocaleString("en-US")} downloads`].filter(Boolean);
    writeFileSync(`assets/${repo}.svg`, card({ repo, title, lines, meta }));
  }
  writeFileSync("assets/all-repos.svg", card({ repo: "all-repos", title: "All repos", lines: ["Everything else, including forks", "and experiments."], meta: [`${publicRepos} public repos`] }));
}

if (import.meta.main ?? process.argv[1]?.endsWith("stats.mjs")) draw(await collect());
