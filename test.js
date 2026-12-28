"use strict";
/* Xgo Local Model Vault v1000.0 — tests. Run: node test.js */
const fs = require("fs");
const path = require("path");
const dir = __dirname;
let passed = 0, failed = 0;
function check(name, cond) {
  if (cond) { passed++; } else { failed++; console.log("FAIL: " + name); }
}
function eq(name, a, b) { check(name + " (got " + JSON.stringify(a) + ")", a === b); }

const files = ["index.html","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js"];
for (const f of files) check("exists " + f, fs.existsSync(path.join(dir, f)));

const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
const licence = fs.readFileSync(path.join(dir, "LICENSE"), "utf8");
const contributing = fs.readFileSync(path.join(dir, "CONTRIBUTING.md"), "utf8");

// Identity / version / price
for (const s of ["Xgo Local Model Vault","v1000.0","US$19","Joel Garland / Xgo","All Rights Reserved"])
  check("html contains " + s, html.includes(s));
for (const s of ["v1000.0","US$19","Joel Garland / Xgo","Local only"])
  check("readme contains " + s, readme.includes(s));
check("LICENSE All Rights Reserved", licence.includes("All Rights Reserved"));
check("LICENSE Joel Garland / Xgo", licence.includes("Joel Garland / Xgo"));
check("CONTRIBUTING ask-first", /ask first/i.test(contributing));
check("CONTRIBUTING PR only", /pull request/i.test(contributing));
check("CONTRIBUTING moelzy merges", contributing.includes("moelzy merges"));

// Honest limits labelled
for (const s of ["No bundled weights","does not","download models","never invents a hash","localStorage","not legal advice","legally downloaded"])
  check("honest limit: " + s, html.toLowerCase().includes(s.toLowerCase()));

// No network / no external resources / no weights
for (const bad of ["fetch(","XMLHttpRequest","WebSocket","sendBeacon","http://","https://","<script src","<link ","@import","url(http"])
  check("no network/external: " + bad, !html.includes(bad));
for (const bad of [".gguf",".safetensors",".bin\"","huggingface.co"])
  check("no bundled weights ref: " + bad, !html.toLowerCase().includes(bad.toLowerCase()));
check("no fake sha256-looking hash", !/\b[0-9a-f]{64}\b/i.test(html));
check("no fake sha1/md5-looking hash", !/\b[0-9a-f]{40}\b/i.test(html) && !/\b[0-9a-f]{32}\b/i.test(html));

// Structure: doctype, viewport, rail, views, controls
check("doctype", html.trimStart().startsWith("<!DOCTYPE html>"));
check("viewport phone-first", html.includes('name="viewport"'));
check("left icon rail", html.includes('class="rail"') && html.includes("overflow-y:auto"));
for (const v of ["overview","catalogue","storage","backup","licence","guide"]) {
  check("view " + v, html.includes('id="view-' + v + '"'));
  check("rail button " + v, html.includes('data-view="' + v + '"'));
}
for (const id of ["entry-form","f-name","f-source","f-licence","f-size","f-hash","f-location","f-notes","search",
  "btn-example","btn-clear-form","btn-export","btn-copy-summary","btn-clear-all",
  "disk-free","reserve","extra-sizes","include-catalogue","btn-calc","btn-reset-storage","storage-result","storage-meter",
  "backup-list","backup-meter","btn-reset-backup","licence-list","btn-reset-licence","licence-gaps",
  "stat-count","stat-size","stat-backup"])
  check("control #" + id, html.includes('id="' + id + '"'));
check("localStorage used", html.includes("localStorage.getItem") && html.includes("localStorage.setItem"));
check("export JSON download", html.includes("xgo-local-model-vault-catalogue.json"));
check("3-2-1 labelled", html.includes("3-2-1"));
check("script parses", (() => { try { new Function(html.split("<script>")[1].split("</script>")[0]); return true; } catch (e) { console.log(e); return false; } })());

// Pure logic extraction
const pure = html.split("/*PURE_START*/")[1].split("/*PURE_END*/")[0];
const api = new Function(pure + ";return {toGB,formatGB,totalSize,parseSizes,calcStorage,validateEntry,normaliseEntry,searchCatalogue,licenceGaps,checklistProgress,summaryText,BACKUP_ITEMS,LICENCE_ITEMS};")();

eq("toGB number", api.toGB(4.5), 4.5);
eq("toGB string", api.toGB("7"), 7);
eq("toGB negative -> 0", api.toGB(-3), 0);
eq("toGB junk -> 0", api.toGB("abc"), 0);
eq("formatGB", api.formatGB(4.7), "4.7 GB");
eq("totalSize empty", api.totalSize([]), 0);
eq("totalSize sum", api.totalSize([{sizeGB:4},{sizeGB:6.5},{sizeGB:"x"}]), 10.5);
eq("parseSizes", JSON.stringify(api.parseSizes("4.7, 7.9 13")), JSON.stringify([4.7,7.9,13]));
eq("parseSizes junk filtered", JSON.stringify(api.parseSizes("a,, -2")), JSON.stringify([]));

let r = api.calcStorage({catalogueGB:50,includeCatalogue:true,extraSizes:[10],diskFreeGB:200,reserveGB:20});
eq("storage needed", r.neededGB, 60);
eq("storage usable", r.usableGB, 180);
eq("storage headroom", r.headroomGB, 120);
eq("storage fits", r.fits, true);
eq("storage status ok", r.status, "ok");
eq("storage percent", r.percentUsed, 33);
r = api.calcStorage({catalogueGB:50,includeCatalogue:false,extraSizes:[],diskFreeGB:200,reserveGB:20});
eq("storage excludes catalogue", r.neededGB, 0);
r = api.calcStorage({catalogueGB:190,includeCatalogue:true,extraSizes:[],diskFreeGB:200,reserveGB:20});
eq("storage over status", r.status, "over");
eq("storage over fits false", r.fits, false);
eq("storage over headroom", r.headroomGB, -10);
r = api.calcStorage({catalogueGB:160,includeCatalogue:true,extraSizes:[],diskFreeGB:200,reserveGB:20});
eq("storage tight status", r.status, "tight");
r = api.calcStorage({catalogueGB:10,includeCatalogue:true,extraSizes:[],diskFreeGB:0,reserveGB:0});
eq("storage zero free percent", r.percentUsed, 100);

check("validate ok", api.validateEntry({name:"M",sizeGB:1}).ok);
check("validate name required", !api.validateEntry({name:"  "}).ok);
check("validate negative size", !api.validateEntry({name:"M",sizeGB:-1}).ok);

const e = api.normaliseEntry({name:"  Model A ",source:" Publisher ",licence:"Apache-2.0",sizeGB:"4.7",hash:" user-pasted ",location:"SSD",notes:"n"}, "id1");
eq("normalise trims name", e.name, "Model A");
eq("normalise size number", e.sizeGB, 4.7);
eq("normalise keeps user hash only", e.hash, "user-pasted");
eq("normalise empty hash stays empty", api.normaliseEntry({name:"B"}, "id2").hash, "");

const entries = [
  {name:"Alpha",source:"Publisher One",licence:"Apache-2.0",sizeGB:4,location:"SSD"},
  {name:"Beta",source:"",licence:"",sizeGB:8,location:"NAS"},
  {name:"Gamma",source:"Publisher Two",licence:"",sizeGB:2,location:"SSD"}
];
eq("search all", api.searchCatalogue(entries,"").length, 3);
eq("search name", api.searchCatalogue(entries,"alpha").length, 1);
eq("search licence", api.searchCatalogue(entries,"apache").length, 1);
eq("search no match", api.searchCatalogue(entries,"zzz").length, 0);
const gaps = api.licenceGaps(entries);
eq("licence gaps count", gaps.length, 2);
eq("gap beta missing both", JSON.stringify(gaps[0].missing), JSON.stringify(["licence","source"]));
eq("gap gamma missing licence", JSON.stringify(gaps[1].missing), JSON.stringify(["licence"]));

eq("backup items 8", api.BACKUP_ITEMS.length, 8);
check("licence items >=5", api.LICENCE_ITEMS.length >= 5);
let p = api.checklistProgress(api.BACKUP_ITEMS, {});
eq("progress 0", p.percent, 0);
p = api.checklistProgress(api.BACKUP_ITEMS, {copy1:true,copy2:true,copy3:true,offsite:true});
eq("progress half", p.percent, 50);
eq("progress done count", p.done, 4);

const summary = api.summaryText(entries);
check("summary counts models", summary.includes("Models: 3"));
check("summary total", summary.includes("14 GB"));
check("summary names licence gap", summary.includes("not recorded"));

console.log("\nXgo Local Model Vault v1000.0 tests: " + passed + " passed, " + failed + " failed, " + (passed + failed) + " total");
if (passed + failed < 80) { console.log("FAIL: fewer than 80 checks"); process.exit(1); }
process.exit(failed ? 1 : 0);
