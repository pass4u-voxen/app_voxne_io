#!/usr/bin/env node
// IndexNow: push recently changed URLs (Bing, Naver, Yandex, Seznam…) after deploy.
// Default: sitemap URLs whose lastmod is within the last 2 days. `--all` submits every URL.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "config.json"), "utf8"));
if (!cfg.indexNowKey) { console.log("indexNowKey not set — skip."); process.exit(0); }

const xml = fs.readFileSync(path.join(ROOT, "site", "sitemap.xml"), "utf8");
const cutoff = new Date(Date.now() - 2 * 86400e3).toISOString().slice(0, 10);
const all = process.argv.includes("--all");
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)]
  .filter((m) => all || (m[2] && m[2] >= cutoff)).map((m) => m[1]);
if (!urlList.length) { console.log("No recently changed URLs."); process.exit(0); }

const keyLocation = `${cfg.base}/${cfg.indexNowKey}.txt`;
const live = await fetch(keyLocation).then((r) => r.ok && r.text()).catch(() => false);
if ((live || "").trim() !== cfg.indexNowKey) { console.error(`Key file not live at ${keyLocation} — skip.`); process.exit(0); }

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: cfg.cname, key: cfg.indexNowKey, keyLocation, urlList }),
});
console.log(`IndexNow ${res.status} — ${urlList.length} URL(s)`);
if (res.status >= 400) console.log(await res.text());
