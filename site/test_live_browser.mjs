import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage(), errs = []; p.on("pageerror", e => { if (!/blob:null/.test(e.message)) errs.push(e.message); });
await p.goto("http://127.0.0.1:8901/living.html"); await new Promise(r => setTimeout(r, 10000));
const inp = await p.$("#any"); await inp.uploadFile("tests/fixtures/unfinished-app/panel.js", "tests/fixtures/unfinished-app/check.js");
let life = ""; for (let i = 0; i < 40 && !/live build/.test(life); i++) { await new Promise(r => setTimeout(r, 3000)); life = await p.$eval("#life", e => e.innerText); }
await new Promise(r => setTimeout(r, 2000)); life = await p.$eval("#life", e => e.innerText);
console.log(life.slice(-900)); console.log("errors", errs);
await p.screenshot({ path: "/tmp/live.png" });
console.log(/live build/.test(life) && /works with the swarm gone/.test(life) ? "PASS" : "FAIL"); await b.close();
