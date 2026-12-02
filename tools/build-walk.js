#!/usr/bin/env node
/*
  Makes the two small files the live link loads, from the game's source files:
    npm install          (once: terser, the minifier)
    npm run build        -> dist/walk.js + dist/walk.css, and stamps walk.html with their version and sizes
    node tools/build-walk.js --check    -> exits 1 if dist/ is older than the sources (run before pushing)

  The list of files and their order lives in walk.html (SRC and CSS in its loader), so there is one list.
  On localhost (tools/serve.js) walk.html loads the source files as they are, so editing needs no build;
  add ?min to a local link to try the built files. On the live link it loads dist/, and ?src loads the sources.
*/
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const zlib = require("zlib");

const root = path.resolve(__dirname, "..");
const HTML = path.join(root, "walk.html");
const OUT_JS = "dist/walk.js", OUT_CSS = "dist/walk.css";

const html = fs.readFileSync(HTML, "utf8");
function list(name) {
  const m = html.match(new RegExp("var " + name + " = (\\[[\\s\\S]*?\\]);"));
  if (!m) throw new Error("walk.html has no `var " + name + " = [...]` list");
  return JSON.parse(m[1]);
}
const SRC = list("SRC"), CSS = list("CSS");
// line endings don't count (Git on Windows may check the files out with CRLF)
const read = (f) => fs.readFileSync(path.join(root, f), "utf8").replace(/\r\n/g, "\n");
const sha = (s) => crypto.createHash("sha1").update(s).digest("hex").slice(0, 10);
const srcHash = sha(JSON.stringify([SRC, CSS]) + SRC.map(read).join("\0") + CSS.map(read).join("\0"));
const stamped = (html.match(/var BUILD = (\{[^\n]*?\});/) || [])[1];
const BUILD = stamped ? JSON.parse(stamped) : {};

if (process.argv.includes("--check")) {
  const okFiles = [OUT_JS, OUT_CSS].every((f) => fs.existsSync(path.join(root, f)));
  if (BUILD.src === srcHash && okFiles) { console.log("dist/ is up to date (" + BUILD.v + ")"); process.exit(0); }
  console.error("dist/ is older than the sources: run  npm run build  before pushing");
  process.exit(1);
}

// CSS: drop comments and spare spaces, leaving strings ("• ") as they are
function minCss(s) {
  let out = "", i = 0, buf = "";
  const flush = () => {
    out += buf.replace(/\s+/g, " ").replace(/\s*([{};,])\s*/g, "$1").replace(/:\s+/g, ":").replace(/;}/g, "}");
    buf = "";
  };
  while (i < s.length) {
    if (s[i] === "/" && s[i + 1] === "*") { const e = s.indexOf("*/", i + 2); i = e < 0 ? s.length : e + 2; buf += " "; continue; }
    if (s[i] === '"' || s[i] === "'") {
      flush();
      const q = s[i]; let j = i + 1;
      while (j < s.length && s[j] !== q) j += s[j] === "\\" ? 2 : 1;
      out += s.slice(i, j + 1); i = j + 1; continue;
    }
    buf += s[i++];
  }
  flush();
  return out.trim();
}

(async () => {
  let terser;
  try { terser = require("terser"); } catch (e) { console.error("terser isn't installed: run  npm install  first"); process.exit(1); }
  const t0 = Date.now();
  // the scripts share one global scope either way, so joining them in order changes nothing; top-level names are kept
  const js = SRC.map((f) => "/* " + f + " */\n" + read(f)).join("\n;\n");
  const r = await terser.minify(js, { compress: { passes: 2 }, mangle: true, format: { comments: false, ascii_only: false } });
  const css = CSS.map((f) => minCss(read(f))).join("\n");

  fs.mkdirSync(path.join(root, "dist"), { recursive: true });
  fs.writeFileSync(path.join(root, OUT_JS), r.code);
  fs.writeFileSync(path.join(root, OUT_CSS), css);

  const next = { v: sha(r.code + css), src: srcHash, js: Buffer.byteLength(r.code), css: Buffer.byteLength(css) };
  fs.writeFileSync(HTML, html.replace(/var BUILD = \{[^\n]*?\};/, "var BUILD = " + JSON.stringify(next) + ";"));

  const gz = (s) => (zlib.gzipSync(s, { level: 9 }).length / 1024).toFixed(0) + " KB";
  const before = SRC.map(read).join("") + CSS.map(read).join("");
  console.log("dist/walk.js  " + gz(r.code) + " gzipped, dist/walk.css " + gz(css) + " (the sources: " + gz(before) + ")");
  console.log("walk.html stamped " + next.v + " in " + ((Date.now() - t0) / 1000).toFixed(1) + "s");
})();
