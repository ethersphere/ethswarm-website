// Looks for releases of bee, bee-js and swarm-cli on GitHub that are newer than the newest
// one in content/releases.json, and adds each as a DRAFT entry: version, date and link are
// facts; the bullets, the audience and the breaking flag are a first guess from the release
// note and must be read by a person before they go live. Run by hand: `npm run releases`.
// Release candidates and drafts are skipped. If GitHub doesn't answer, nothing is changed.
import { readFileSync, writeFileSync } from "node:fs";

const OUT = "content/releases.json";
const REPOS = ["swarm-cli", "bee-js", "bee"];
// The audience most entries of each repo have; a person corrects it per release.
const AUDIENCE = { bee: "Node operators", "bee-js": "Developers", "swarm-cli": "Everyone" };
const MAX_BULLETS = 3;

const parts = (v) => (v.match(/\d+/g) ?? []).slice(0, 3).map(Number);
const newer = (a, b) => {
  const [pa, pb] = [parts(a), parts(b)];
  for (let i = 0; i < 3; i++) if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) > (pb[i] ?? 0);
  return false;
};

const get = async (url) => {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "release-catalog" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(60_000) });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
};

// One line of a release note as plain text: no links, PR numbers, commit hashes or authors.
function plain(line) {
  let s = line
    .replace(/\s+by @[\w-]+ in \S+/g, "")
    .replace(/\(\[[0-9a-f]{7,}\]\([^)]*\)\)/g, "")
    .replace(/\(\[?#\d+\]?(\([^)]*\))?(,\s*\[?#\d+\]?(\([^)]*\))?)*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  // "**Title.** the details" keeps the title only.
  const lead = s.match(/^\*\*(.+?)\*\*/);
  if (lead) s = lead[1];
  s = s
    .replace(/[*`]/g, "")
    .replace(/^(feat|fix|perf|chore|refactor|docs|ci|test|build)(\([^)]*\))?!?:\s*/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.:]$/, "");
  return s ? s[0].toUpperCase() + s.slice(1) : "";
}

// Which sections of a note matter most, by heading.
const RANK = [/breaking/i, /security/i, /feature|added|new/i, /fix/i, /changed|what's changed/i];
const rank = (heading) => {
  const i = RANK.findIndex((re) => re.test(heading));
  return i === -1 ? RANK.length : i;
};
const SKIP = /dependenc|internal|contributor|full changelog|action required/i;

function draft(body) {
  const sections = [];
  let current = { heading: "", items: [] };
  for (const line of (body ?? "").split(/\r?\n/)) {
    const heading = line.match(/^#{1,4}\s+(.*)/);
    const item = line.match(/^[*-]\s+(.*)/);
    if (heading) sections.push((current = { heading: heading[1], items: [] }));
    else if (item) current.items.push(item[1]);
  }
  if (!sections.includes(current)) sections.unshift(current);
  const bullets = sections
    .filter((s) => !SKIP.test(s.heading))
    .map((s, i) => ({ ...s, order: rank(s.heading) * 1000 + i }))
    .sort((a, b) => a.order - b.order)
    .flatMap((s) => s.items.map(plain))
    .filter((b, i, all) => b && !/^(chore|bump|update dependenc)/i.test(b) && all.indexOf(b) === i)
    .slice(0, MAX_BULLETS);
  const breaking = sections.some((s) => /breaking/i.test(s.heading) && s.items.length > 0);
  return { bullets, breaking };
}

const catalog = JSON.parse(readFileSync(OUT, "utf8"));
const added = [];

try {
  for (const repo of REPOS) {
    const known = catalog.filter((e) => e.repo === repo);
    const newest = known.reduce((top, e) => (newer(e.version, top) ? e.version : top), "v0.0.0");
    const releases = await get(`https://api.github.com/repos/ethersphere/${repo}/releases?per_page=30`);
    const fresh = releases
      .filter((r) => !r.draft && !r.prerelease && /^v\d+\.\d+\.\d+$/.test(r.tag_name) && newer(r.tag_name, newest))
      .sort((a, b) => (newer(a.tag_name, b.tag_name) ? -1 : 1));
    const entries = fresh.map((r) => {
      const { bullets, breaking } = draft(r.body);
      return {
        repo,
        version: r.tag_name,
        date: r.published_at.slice(0, 10),
        bullets,
        link: `https://github.com/ethersphere/${repo}/releases/tag/${r.tag_name}`,
        // A new major version breaks by definition, whatever the note says.
        breaking: breaking || parts(r.tag_name)[0] > parts(newest)[0],
        audience: AUDIENCE[repo],
      };
    });
    // Each repo's entries sit together in the file, newest first.
    const at = catalog.findIndex((e) => e.repo === repo);
    catalog.splice(at === -1 ? catalog.length : at, 0, ...entries);
    added.push(...entries);
  }
} catch (err) {
  console.error(`Release Catalog not updated, the last copy stays: ${err.message}`);
  process.exit(1);
}

if (!added.length) {
  console.log("No changes.");
  process.exit(0);
}

writeFileSync(OUT, JSON.stringify(catalog, null, 2) + "\n");
console.log(`New (drafts: read each against its release note, then fix the bullets, audience and breaking flag):`);
for (const e of added) {
  console.log(`\n  ${e.repo} ${e.version}  ${e.date}  audience: ${e.audience}  breaking: ${e.breaking ? "yes" : "no"}\n  ${e.link}`);
  console.log(e.bullets.length ? e.bullets.map((b) => `    - ${b}`).join("\n") : "    (no bullets found in the note: write them)");
}
