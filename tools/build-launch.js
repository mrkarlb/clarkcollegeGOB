// tools/build-launch.js — builds the weekly LAUNCH one-pagers.
// Source: content/launch/<course>-<activity>.md (frontmatter: course, week, activity, title)
// Output: launch/<course>-<activity>.html — standalone pages linked from What's Covered.
// Kept separate from build.js on purpose: no Pandoc or Playwright needed, and it
// can't disturb the syllabus or What's Covered builds.
//
// Usage: node tools/build-launch.js

const fs = require("fs");
const path = require("path");
const { marked } = require("marked");
marked.setOptions({ gfm: true });

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "content", "launch");
const OUT = path.join(ROOT, "launch");

function parseFrontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  m[1].split("\n").forEach((line) => {
    const mm = line.match(/^(\w+):\s*"?(.*?)"?$/);
    if (mm) meta[mm[1]] = mm[2];
  });
  return { meta, body: m[2] };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

function page(meta, html, courseKey) {
  const title = `${meta.activity} · ${meta.title}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.course)} ${esc(title)}</title>
<style>
  @font-face { font-family: 'Source Sans 3'; font-weight: 400; src: url(../fonts/source-sans-3-latin-400-normal.woff2) format('woff2'); }
  @font-face { font-family: 'Source Sans 3'; font-weight: 600; src: url(../fonts/source-sans-3-latin-600-normal.woff2) format('woff2'); }
  @font-face { font-family: 'Source Sans 3'; font-weight: 700; src: url(../fonts/source-sans-3-latin-700-normal.woff2) format('woff2'); }
  @font-face { font-family: 'Source Serif 4'; font-weight: 700; src: url(../fonts/source-serif-4-latin-700-normal.woff2) format('woff2'); }
  :root {
    --bg: #F5F7F6; --surface: #FFFFFF; --ink: #17211E; --ink-soft: #445048;
    --primary: #1D5C6B; --primary-dark: #143F49; --tint: #E4EEEC;
    --warn-tint: #F6EBD9; --warn-border: #C98A2E; --border: #D8DDD9; --code-bg: #EDF2F0;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #10171A; --surface: #16201F; --ink: #E8EDEA; --ink-soft: #AFC0B8;
      --primary: #7FC3CE; --primary-dark: #9AD3DC; --tint: #1B2D2C;
      --warn-tint: #2B2416; --warn-border: #8A6423; --border: #2A3936; --code-bg: #1C2725;
    }
  }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--ink); font: 17px/1.55 'Source Sans 3', -apple-system, sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 20px 16px 48px; }
  .back { display: inline-block; margin-bottom: 12px; color: var(--primary); font-weight: 600; text-decoration: none; }
  .back:hover { text-decoration: underline; }
  .band { display: inline-block; background: var(--primary-dark); color: var(--bg); font-weight: 700; font-size: 13px; letter-spacing: .04em; padding: 3px 10px; border-radius: 4px; }
  h1 { font-family: 'Source Serif 4', Georgia, serif; color: var(--primary-dark); font-size: 30px; line-height: 1.2; margin: 10px 0 6px; }
  h3 { font-size: 19px; color: var(--primary-dark); border-bottom: 2px solid var(--border); padding-bottom: 3px; margin: 26px 0 8px; }
  .card { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 6px 22px 18px; }
  ul { padding-left: 22px; } li { margin-bottom: 4px; }
  .watch { background: var(--warn-tint); border-left: 4px solid var(--warn-border); padding: 8px 12px; border-radius: 4px; }
  .check { background: var(--tint); border-left: 4px solid var(--primary); padding: 8px 12px; border-radius: 4px; }
  .answer { display: block; margin-top: 4px; color: var(--ink-soft); }
  .work, .boxes { font-variant-numeric: tabular-nums; background: var(--code-bg); padding: 6px 12px; border-radius: 4px; }
  .boxes { font-family: ui-monospace, Menlo, Consolas, monospace; letter-spacing: .03em; }
  blockquote { margin: 14px 0; padding: 8px 14px; border: 1px dashed var(--primary); border-radius: 6px; background: var(--surface); font-size: 15.5px; }
  blockquote p { margin: 0; }
  table { border-collapse: collapse; width: 100%; margin: 8px 0; font-size: 15px; }
  th, td { border: 1px solid var(--border); padding: 5px 9px; text-align: left; vertical-align: top; }
  th { background: var(--tint); color: var(--primary-dark); }
  .source { font-size: 13px; color: var(--ink-soft); border-top: 1px solid var(--border); padding-top: 6px; margin-top: 14px; }
  .printbtn { float: right; font: inherit; font-size: 14px; color: var(--primary); background: none; border: 1px solid var(--primary); border-radius: 4px; padding: 3px 10px; cursor: pointer; }
  @media print {
    @page { size: Letter; margin: 0.45in; }
    :root { --bg: #fff; --surface: #fff; --ink: #000; --ink-soft: #333; --primary: #1D5C6B; --primary-dark: #143F49; --tint: #EEF3F2; --warn-tint: #FBF3E6; --code-bg: #F3F5F4; --border: #ccc; }
    body { font-size: 11.6px; line-height: 1.4; background: #fff; }
    body.two-page { font-size: 13.4px; line-height: 1.45; }
    main { max-width: none; padding: 0; }
    .back, .printbtn { display: none; }
    .card { border: none; padding: 0; }
    h1 { font-size: 19px; margin: 4px 0 2px; }
    h3 { font-size: 12.5px; margin: 9px 0 3px; padding-bottom: 1px; }
    p, ul { margin: 3px 0; }
    .watch, .check, .work, .boxes, blockquote { padding: 3px 8px; margin: 4px 0; font-size: inherit; break-inside: avoid; }
    .band { background: none; color: #143F49; padding: 0; }
    table { font-size: inherit; margin: 4px 0; } th, td { padding: 2px 6px; }
    .source { font-size: 9.5px; margin-top: 6px; padding-top: 3px; }
  }
</style>
</head>
<body${meta.label === 'TWO-PAGER' ? ' class="two-page"' : ''}>
<main>
  <a class="back" href="../index.html#${courseKey}-covered">← What's Covered</a>
  <button class="printbtn" onclick="window.print()">Print</button>
  <div class="band">${esc(meta.course)} · WEEK ${esc(meta.week)} · ${esc(meta.activity)} ${esc(meta.label || 'ONE-PAGER')}</div>
  <h1>${esc(meta.title)}</h1>
  <div class="card">
${html}
  </div>
</main>
</body>
</html>
`;
}

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(SRC).filter((f) => f.endsWith(".md")).sort()) {
  const { meta, body } = parseFrontmatter(fs.readFileSync(path.join(SRC, f), "utf8"));
  const courseKey = f.split("-")[0]; // chem121 or chem131
  const out = path.join(OUT, f.replace(/\.md$/, ".html"));
  fs.writeFileSync(out, page(meta, marked.parse(body), courseKey));
  console.log("built", path.relative(ROOT, out));
}
