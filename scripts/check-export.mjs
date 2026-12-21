import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = path => readFileSync("out/" + path, "utf8");
const urls = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(new Set(urls).size, 46);
let count = 0, links = 0;
for (const original of urls.filter(url => new URL(url).pathname.startsWith("/en/"))) {
  assert.ok(original.endsWith("/"));
  for (const locale of ["en","fr","ja","ru","es","ko","zh-cn","zh-tw"]) {
    const url = new URL(original.replace("/en/", "/" + locale + "/"));
    const canonical = urls.includes(url.href) ? url.href : original;
    const html = read(url.pathname.slice(1) + "index.html");
    assert.ok(html.includes('rel="canonical" href="' + canonical + '"'), url.href);
    const language = ["ja","fr","ru"].includes(locale) ? locale : "en";
    assert.ok(html.includes('<html lang="' + language + '"'),url.href);
    if (!/privacy-policy|terms-of-service/.test(url.pathname)) {
      for (const lang of ["en","ja","fr","ru"]) {
        assert.ok(html.includes('hrefLang="'+lang+'" href="'+original.replace("/en/", "/"+lang+"/")+'"') ||
          html.includes('hreflang="'+lang+'" href="'+original.replace("/en/", "/"+lang+"/")+'"'),url.href);
      }
    }
    assert.doesNotMatch(html.split("<body")[1].split("<script")[0], /to be confirmed|verified material only|supplied research|keyword file|<h2>Redemption codes|check item database/i);
    for (const [,href] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      const target = new URL(href, url);
      if (target.origin !== url.origin) continue;
      assert.ok(existsSync("out" + target.pathname.replace(/\/?$/, "/index.html")), url.href + " -> " + href);
      links++;
    }
    count++;
  }
}
console.log({count, links});
