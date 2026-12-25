// Renders the GitHub profile README (three languages) and its images from src/data/projects.json.
//   npm run profile   writes public/profile/        npm run check   fails if the files there are out of date
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { toZhCn } from './zh-cn.mjs';
import { card, hero } from './profile/art.mjs';

const root = new URL('../', import.meta.url), outDir = new URL('public/profile/', root);
const { schemaVersion, pinOrder, profile, projects } = JSON.parse(readFileSync(new URL('src/data/projects.json', root), 'utf8'));

// ---------- validation ----------
const fail = (message) => { throw new Error(`Invalid project catalog: ${message}`); };
const both = (v, where) => { for (const l of ['en', 'zh']) if (!v?.[l]?.length) fail(`${where} needs en and zh`); };
const https = (url, where) => { if (url !== undefined && !/^https:\/\/\S+$/.test(url)) fail(`${where} must be an https URL`); };
const slug = (p) => p.repo.split('/').at(-1);
if (schemaVersion !== 2) fail('schemaVersion must be 2');
for (const key of ['intro', 'also', 'now', 'method']) both(profile[key], `profile.${key}`);
for (const x of profile.results) { both(x.title, x.id); both(x.body, x.id); both(x.card, `${x.id}.card`); https(x.url, x.id); }
for (const c of profile.contributions) { both(c.title, c.url); https(c.url, c.repo); if (!/^\d{4}-\d{2}-\d{2}$/.test(c.merged)) fail(`${c.url} merged date`); }
for (const p of projects) {
  for (const key of ['name', 'kind', 'status', 'descEn', 'descZh', 'repo']) if (!p[key]) fail(`${p.name} is missing ${key}`);
  for (const url of [p.repo, p.live, p.watch]) https(url, p.name);
}
if (new Set(projects.map(slug)).size !== projects.length) fail('repositories must be unique');
const pinned = pinOrder.map((s) => projects.find((p) => slug(p) === s) ?? fail(`unknown pinned project ${s}`));
for (const p of pinned) { both(p.card, `${p.name}.card`); both(p.short, `${p.name}.short`); }

// ---------- text ----------
const SITE = 'https://chih-kai-wang.github.io/';
const LINKEDIN = 'https://www.linkedin.com/in/%E6%B2%BB%E5%87%B1-%E7%8E%8B-352895259/';
const S = {
  en: { site: 'Portfolio', cv: 'CV (PDF)', cvFile: 'Chih-Kai-Wang-CV.pdf', results: 'Competition results', work: 'Projects', how: 'How I work', merged: 'Merged into other projects', more: 'More projects', kinds: { tool: 'Tools', research: 'Research', learning: 'Learning', creative: 'Films made in code', other: 'Other' }, failed: 'Results that did not hold up', watch: 'watch', sep: ': ' },
  zh: { site: '作品集', cv: '履歷 PDF', cvFile: 'Chih-Kai-Wang-CV-zh.pdf', results: '競賽成績', work: '專案', how: '工作方式', merged: '合併進他人專案的修改', more: '更多專案', kinds: { tool: '工具', research: '研究', learning: '學習', creative: '用程式做的影片', other: '其他' }, failed: '沒有成立的結果', watch: '觀看', sep: '：' },
};
const FILES = { en: 'README.md', 'zh-TW': 'README.zh-TW.md', 'zh-CN': 'README.zh-CN.md' };
const NAMES = { en: 'English', 'zh-TW': '繁體中文', 'zh-CN': '简体中文' };

function readme(loc) {
  const L = loc === 'en' ? 'en' : 'zh', s = S[L];
  const zh = loc === 'zh-CN' ? toZhCn : (x) => x;
  const image = (id, link, text) => `<a href="${link}"><img src="assets/${id}-${loc}.svg" alt="${zh(text).replace(/"/g, '&quot;')}" width="49%"></a>`;
  const desc = (p) => (L === 'en' ? p.descEn : p.descZh);
  const rest = projects.filter((p) => !pinned.includes(p) && !p.negative);
  const groups = Object.entries(s.kinds).map(([kind, title]) => {
    const items = rest.filter((p) => p.kind === kind);
    return items.length && `**${title}**\n\n${items.map((p) => `- [${p.name}](${p.repo})${s.sep}${desc(p)}${p.watch ? ` [▶ ${s.watch}](${p.watch})` : ''}`).join('\n')}`;
  }).filter(Boolean);
  groups.push(`**${s.failed}**\n\n${projects.filter((p) => p.negative).map((p) => `- [${p.name}](${p.repo})${s.sep}${p.negative[L]}`).join('\n')}`);
  const body = [
    profile.intro[L],
    `## ${s.results}\n\n<p>\n${profile.results.map((x) => image(x.id, x.url, x.title[L])).join('\n')}\n</p>\n\n${profile.results.map((x) => `- **[${x.title[L]}](${x.url})**${s.sep}${x.body[L]}`).join('\n')}\n\n${profile.also[L]}\n\n${profile.now[L]}`,
    `## ${s.work}\n\n<p>\n${pinned.map((p) => image(slug(p), p.live ?? p.repo, `${p.name}${s.sep}${p.short[L]}`)).join('\n')}\n</p>\n\n${pinned.map((p) => `- **[${p.name}](${p.repo})**${L === 'en' ? ` (${p.tech})` : `（${p.tech.replace(', ', '、')}）`}${s.sep}${p.short[L]}`).join('\n')}`,
    `## ${s.how}\n\n${profile.method[L]}`,
    `## ${s.merged}\n\n${profile.contributions.map((c) => `- [${c.repo}#${c.url.split('/').at(-1)}](${c.url})${s.sep}${c.title[L]}`).join('\n')}`,
    `<details>\n<summary><b>${s.more}</b></summary>\n\n${groups.join('\n\n')}\n\n</details>`,
  ].map(zh);
  const alt = L === 'en' ? 'Chih-Kai Wang. Every claim comes with its evidence.' : zh('王治凱 Chih-Kai Wang。每一個主張，都附上證據。');
  const top = `<a href="${SITE}"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/hero-${loc}-dark.svg"><img src="assets/hero-${loc}-light.svg" alt="${alt}" width="100%"></picture></a>`;
  const links = `<p><b><a href="${SITE}">${zh(s.site)}</a></b> · <a href="${SITE}${s.cvFile}">${zh(s.cv)}</a> · <a href="${LINKEDIN}">LinkedIn</a> · <a href="https://www.kaggle.com/f0909172434">Kaggle</a> · <a href="mailto:f0909172434@gmail.com">Email</a> &nbsp;&nbsp;|&nbsp;&nbsp; ${Object.keys(FILES).map((l) => (l === loc ? `<b>${NAMES[l]}</b>` : `<a href="${FILES[l]}">${NAMES[l]}</a>`)).join(' · ')}</p>`;
  return `${[top, links, ...body].join('\n\n')}\n`;
}

// ---------- outputs ----------
const outputs = {};
for (const loc of Object.keys(FILES)) {
  const L = loc === 'en' ? 'en' : 'zh', zh = loc === 'zh-CN' ? toZhCn : (x) => x, script = loc === 'zh-CN' ? 'sc' : 'tc';
  outputs[FILES[loc]] = readme(loc);
  for (const theme of ['light', 'dark']) outputs[`assets/hero-${loc}-${theme}.svg`] = await hero({ theme, script, L, zh, name: L === 'en' ? 'Chih-Kai Wang' : zh('王治凱 Chih-Kai Wang') });
  for (const x of [...profile.results, ...pinned.map((p) => ({ id: slug(p), card: p.card }))]) {
    const [kicker, big, foot] = x.card[L].map(zh);
    outputs[`assets/${x.id}-${loc}.svg`] = await card({ id: x.id, script, kicker, big, foot });
  }
}
const outPath = fileURLToPath(outDir);
const existing = readdirSync(outPath, { withFileTypes: true, recursive: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name).slice(outPath.length));
const extra = existing.filter((f) => !(f in outputs));
if (process.argv.includes('--check')) {
  if (extra.length) throw new Error(`public/profile has files the generator no longer writes: ${extra.join(', ')}`);
  for (const [name, content] of Object.entries(outputs)) if (!existing.includes(name) || readFileSync(join(outPath, name), 'utf8') !== content) throw new Error(`public/profile/${name} is out of date. Run npm run profile.`);
  console.log('Project catalog and generated profile are consistent.');
} else {
  for (const f of extra) rmSync(join(outPath, f));
  for (const [name, content] of Object.entries(outputs)) { mkdirSync(dirname(join(outPath, name)), { recursive: true }); writeFileSync(join(outPath, name), content); }
  console.log(`Wrote ${Object.keys(outputs).length} files`);
}
