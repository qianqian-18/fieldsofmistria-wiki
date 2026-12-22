import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { gzipSync, gunzipSync } from "node:zlib";

// Only Cloudflare Pages may reuse a verified static export. Changes to the
// source or production origin always return to a normal Next.js build.
const archive = "scripts/pages-export.json.gz";
function files(dir) {
  return readdirSync(dir, {withFileTypes:true}).flatMap(entry => {
    const name = dir + "/" + entry.name;
    return entry.isDirectory() ? files(name) : [name];
  }).sort();
}
function fingerprint() {
  const hash = createHash("sha256");
  for (const name of [...["app","components","content","lib","public"].flatMap(files),
    "package.json","tsconfig.json","next.config.ts","scripts/build.mjs"]) {
    hash.update(name + "\0" + readFileSync(name,"utf8").replaceAll("\r\n","\n") + "\0");
  }
  return hash.digest("hex");
}
const check = () => execFileSync(process.execPath,["scripts/check-export.mjs"],{stdio:"inherit"});
if (process.argv.includes("--pack")) {
  check();
  const assets = files("out").map(name => [name.slice(4),readFileSync(name).toString("base64")]);
  writeFileSync(archive,gzipSync(JSON.stringify({source:fingerprint(),assets}),{level:9}));
} else {
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://fieldsofmistria.blog";
  const snapshot = process.env.CF_PAGES === "1" && existsSync(archive) &&
    new URL(origin).origin === "https://fieldsofmistria.blog" &&
    JSON.parse(gunzipSync(readFileSync(archive)).toString());
  if (snapshot && snapshot.source === fingerprint()) {
    console.log("Using verified static export");
    for (const [name, data] of snapshot.assets) {
      if (!/^[A-Za-z0-9_!.()$[\]/-]+$/.test(name) || name.startsWith("/") || name.includes("..")) throw Error(name);
      const target = join("out",name);
      mkdirSync(dirname(target),{recursive:true});
      writeFileSync(target,Buffer.from(data,"base64"));
    }
    check();
  } else {
    execFileSync(process.execPath,["node_modules/next/dist/bin/next","build","--webpack"],{stdio:"inherit"});
  }
}
