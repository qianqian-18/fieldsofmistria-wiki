import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { getPublishedArticles } from "../lib/content/articles.ts";

test("all nine articles have distinct Japanese, French and Russian editions",async () => {
  const english = await getPublishedArticles("en");
  const slugs = list => list.map(a => a.frontmatter.slug).sort();
  for (const lang of ["ja","fr","ru"]) {
    const edition = await getPublishedArticles(lang);
    assert.deepEqual(slugs(edition),slugs(english));
    for (const article of edition) {
      assert.equal(article.usedFallback,false);
      assert.ok(!english.some(a=>a.content===article.content));
      assert.ok(article.frontmatter.sources.every(s=>s.startsWith("https://")));
    }
  }
});
test("all characters have distinct gift preferences in each edition",async () => {
  const rows = JSON.parse(await readFile("content/data/characters.json","utf8"));
  assert.equal(new Set(rows.map(p => p.name)).size,10);
  for (const p of rows) {
    for (const version of [p,p.translations.ja,p.translations.fr,p.translations.ru]) {
      assert.ok(version.name && version.gift && version.loved && version.hated);
      assert.notEqual(version.loved,version.hated);
    }
  }
});
