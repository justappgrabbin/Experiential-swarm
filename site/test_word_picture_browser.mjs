// The words are the swarm: give living.html a picture; every unit it makes for the picture must be a book word
// carrying that word's own address (no random addresses), and the word's address must survive settling.
import { createRequire } from "module"; const require = createRequire(import.meta.url)
const puppeteer = require("/home/claude/tools/node_modules/puppeteer-core")
const b = await puppeteer.launch({ executablePath: "/opt/google/chrome/chrome", args: ["--no-sandbox"], protocolTimeout: 380000 })
const p = await b.newPage(), errs = []; p.on("pageerror", e => { if (!/blob:null/.test(e.message)) errs.push(e.message) })
await p.goto("http://127.0.0.1:8901/living.html"); console.log("loaded"); await new Promise(r => setTimeout(r, 10000)); console.log("waited")
const before = await p.evaluate(() => window.__S?.units.length ?? -1)
await (await p.$("#pic")).uploadFile("tests/fixtures/face_test.png"); await new Promise(r => setTimeout(r, 8000)); console.log("picture given")
const r = await p.evaluate(async () => {
  const { wordUnits } = await import("./word_units.js"), book = wordUnits()
  const made = window.__S.units.filter(u => u.word)
  const bad = made.filter(u => { const w = book.find(x => x.word === u.word && x.source === u.wordSource && (x.address.gate ?? null) === (u.address.gate ?? null) && x.address.line === u.address.line)
    return !w || (w.address.degree != null && (w.address.degree !== u.address.degree || w.address.minute !== u.address.minute)) })
  const dims = {}; for (const u of made) dims[u.address.dimension] = (dims[u.address.dimension] ?? 0) + 1
  const placed = made.filter(u => u.target).length
  return { made: made.length, bad: bad.length, dims, placed, sample: made.slice(0, 6).map(u => `${u.word} · ${u.address.dimension} · gate ${u.address.gate ?? "-"} line ${u.address.line} ${u.address.degree ?? ""}°${u.address.minute ?? ""}'`) }
})
console.log("units before", before); console.log(JSON.stringify(r, null, 1)); console.log("errors", errs)
await p.screenshot({ path: "/tmp/word_picture.png" })
console.log(r.made > 0 && r.bad === 0 && r.placed > 0 && !errs.length ? "PASS" : "FAIL"); await b.close()
