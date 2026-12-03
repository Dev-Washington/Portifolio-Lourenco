import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
const html = fs.readFileSync("index.html", "utf8"),
  context = { window: {} };
vm.runInNewContext(fs.readFileSync("js/content.js", "utf8"), context);
const { translations, projects } = context.window.PORTFOLIO_CONTENT;
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
assert.equal(ids.length, new Set(ids).size, "Duplicate HTML ids");
assert.equal(
  projects.length,
  new Set(projects.map((p) => p.id)).size,
  "Duplicate projects",
);
for (const match of html.matchAll(/(?:href|src)="([^"#]+|#[^"]+)"/g)) {
  const value = match[1];
  if (value.startsWith("#"))
    assert(ids.includes(value.slice(1)), `Missing section: ${value}`);
  else if (!/^[a-z]+:/i.test(value))
    assert(fs.existsSync(value), `Missing asset: ${value}`);
}
for (const m of html.matchAll(/data-i18n="([^"]+)"/g))
  for (const lang of ["pt", "en", "es"])
    assert(translations[lang][m[1]], `Missing ${lang}:${m[1]}`);
for (const p of projects) {
  for (const lang of ["pt", "en", "es"])
    for (const field of ["title", "description", "role"])
      assert(
        p[lang][field]?.trim(),
        `Missing project field ${p.id}:${lang}:${field}`,
      );
  for (const link of p.links) assert(/^https:\/\//.test(link.url));
}
for (const m of html.matchAll(/data-project="([^"]+)"/g))
  assert(
    projects.some((p) => p.id === m[1]),
    `Missing featured project: ${m[1]}`,
  );
assert.equal(projects.find((p) => p.id === "cls").category, "operation");
assert.equal(
  projects.find((p) => p.id === "vem-comigo").category,
  "development",
);
assert(!html.includes("Av. Joaquim"), "Street address should not be public");
assert(!html.includes("space-engine.js"), "Legacy engine is not used");
assert(
  html.includes("img/washington-lourenco.jpeg"),
  "Use the requested photo",
);
const content = fs.readFileSync("js/content.js", "utf8");
assert(
  !/gh[pousr]_[A-Za-z0-9]{20,}|github_pat_|C:\\\\Users|F:\\\\/.test(content),
  "Unexpected internal reference",
);
assert(
  !content.includes("github.com/Dev-Washington/duna-tech"),
  "No link to a repository selected for removal",
);
JSON.parse(
  html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
);
console.log(
  `Passed: assets, anchors, featured cases, ${projects.length} project records, three languages, metadata and public-content checks.`,
);

assert.equal(projects.find((p) => p.id === "uniserv").category, "development");
for (const p of projects)
  for (const key of ["logo", "image"])
    if (p.media?.[key])
      assert(fs.existsSync(p.media[key]), "Missing media: " + p.media[key]);
