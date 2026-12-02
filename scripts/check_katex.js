// Render every math shortcode span in a Zola build with the same KaTeX the
// site loads, errors on. Run via `just check-katex`.
//
// usage: node scripts/check_katex.js BUILD_DIR TEMPLATE
//   BUILD_DIR  output of `zola build --drafts -o BUILD_DIR`
//   TEMPLATE   templates/base.html (source of the KaTeX version and its SRI hash)
//
// Preconditions, each checked (exit 2 if one fails):
//   - TEMPLATE loads exactly one katex@X.Y.Z/dist/katex.min.js with an sha384 SRI;
//   - the installed katex package (scripts/node_modules) has version X.Y.Z, and its
//     dist/katex.min.js has that same sha384, i.e. it is the file browsers run.
// Each span is rendered with throwOnError and strict: "error". Spans that render
// only with strict: "ignore" are reported as "strict" (KaTeX accepts them, LaTeX
// would not); spans that fail even then are "ERROR". Any problem: exit 1.

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function die(msg) {
  console.error(`check_katex: ${msg}`);
  process.exit(2);
}

const [buildDir, template] = process.argv.slice(2);
if (!buildDir || !template || process.argv.length !== 4) die("usage: check_katex.js BUILD_DIR TEMPLATE");

const tpl = fs.readFileSync(template, "utf8");
const tags = [...tpl.matchAll(/katex@(\d+\.\d+\.\d+)\/dist\/katex\.min\.js"\s+integrity="(sha384-[A-Za-z0-9+\/=]+)"/g)];
if (tags.length !== 1) die(`${template}: expected one katex.min.js script tag with an sha384 integrity, found ${tags.length}`);
const [, wantVersion, wantSri] = tags[0];

const katex = require("katex");
if (katex.version !== wantVersion) die(`installed katex is ${katex.version}, ${template} loads ${wantVersion}; update scripts/package.json`);
const dist = path.join(path.dirname(require.resolve("katex/package.json")), "dist", "katex.min.js");
const gotSri = "sha384-" + crypto.createHash("sha384").update(fs.readFileSync(dist)).digest("base64");
if (gotSri !== wantSri) die(`${dist} has ${gotSri}, ${template} expects ${wantSri}`);

// Exactly what templates/shortcodes/{inline,display}_math.html emit.
const SPAN = /<span class="math">\\([(\[])([\s\S]*?)\\([)\]])<\/span>/g;
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", "#x27": "'" };

function htmlFiles(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...htmlFiles(p));
    else if (e.name.endsWith(".html")) out.push(p);
  }
  return out.sort();
}

const render = (tex, display, strict) =>
  katex.renderToString(tex, { displayMode: display, throwOnError: true, strict });

let total = 0, problems = 0;
for (const file of htmlFiles(buildDir)) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(buildDir, file);
  for (const m of html.matchAll(SPAN)) {
    total++;
    const [, open, raw, close] = m;
    const where = `${rel}:${html.slice(0, m.index).split("\n").length}`;
    const report = (kind, msg) => {
      problems++;
      console.log(`${where}: ${kind}: ${msg}\n    ${raw.replace(/\s+/g, " ").slice(0, 120)}`);
    };
    if ((open === "(") !== (close === ")")) { report("ERROR", "mismatched \\( \\[ delimiters"); continue; }
    // shortcode bodies pass raw into HTML: a '<' before a letter becomes a tag
    if (/<[A-Za-z\/!?]/.test(raw)) { report("ERROR", "'<' would be parsed as an HTML tag; write \\lt or put a space after it"); continue; }
    const unknown = raw.match(/&(?!(amp|lt|gt|quot|#39|#x27);)[A-Za-z#][A-Za-z0-9]*;/);
    if (unknown) { report("ERROR", `unexpected HTML entity ${unknown[0]}`); continue; }
    const tex = raw.replace(/&(amp|lt|gt|quot|#39|#x27);/g, (_, e) => ENTITIES[e]);
    const display = open === "[";
    try {
      render(tex, display, "error");
    } catch (e) {
      let kind = "ERROR";
      try { render(tex, display, "ignore"); kind = "strict"; } catch (_) {}
      report(kind, e.message.split("\n")[0]);
    }
  }
}
if (total === 0) die(`no math spans found under ${buildDir}`);
console.log(`check_katex: katex ${katex.version}, ${total} spans, ${problems} problems`);
process.exit(problems ? 1 : 0);
