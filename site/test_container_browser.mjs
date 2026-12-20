// needs the container running: HOVER_DIR=<SynthAi>/computer/hover PORT=8090 node container/start.mjs, with a member identity configured
import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const p = await b.newPage(), errs = []; p.on("pageerror", e => errs.push(e.message));
await p.goto("http://127.0.0.1:8090/"); await new Promise(r => setTimeout(r, 10000));
const inp = await p.$("#any"); await inp.uploadFile("tests/fixtures/impossible-app/panel.js", "tests/fixtures/impossible-app/check.js");
let life = ""; for (let i = 0; i < 60 && !/container:/.test(life); i++) { await new Promise(r => setTimeout(r, 3000)); life = await p.$eval("#life", e => e.innerText); }
console.log(life.split("\n").filter(l => /discover|construct|failed|container/.test(l)).join("\n")); console.log("errors", errs);
console.log(/container: Hover built and mounted its own tool tool-/.test(life) && !errs.length ? "PASS" : "FAIL"); await b.close();
