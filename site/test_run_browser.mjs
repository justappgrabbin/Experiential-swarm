import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage(), errs = []; p.on("pageerror", e => { if (!/blob:null/.test(e.message)) errs.push(e.message); });
await p.goto("http://127.0.0.1:8901/living.html"); await new Promise(r => setTimeout(r, 10000));
const inp = await p.$("#any"); await inp.uploadFile("tests/fixtures/run/add.py", "tests/fixtures/unfinished-app/panel.js", "tests/fixtures/unfinished-app/check.js");
let life = ""; for (let i = 0; i < 40 && !/live build/.test(life); i++) { await new Promise(r => setTimeout(r, 3000)); life = await p.$eval("#life", e => e.innerText); }
console.log(life.split("\n").filter(l=>/add.py|panel.js|check.js|^run|live build|extract|discover|construct|failed/.test(l)).join("\n")); console.log("errors", errs);
console.log(/add\.py: could not run as is.*output: 5/.test(life) && /works with the swarm gone/.test(life) && !errs.length ? "PASS" : "FAIL"); await b.close();
