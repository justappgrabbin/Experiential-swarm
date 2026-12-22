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
  const lineName = new Map(book.filter(w => w.source === "lines").map(w => [w.address.gate + ":" + w.address.line, w.word]))
  const gateName = new Map(book.filter(w => w.source === "gates").map(w => [w.address.gate, w.word]))
  const made = window.__S.units.filter(u => u.word)
  // every unit's whole address is its own; a place unit's word is its line's name in the book (or its gate's name)
  const key = u => ["dimension", "gate", "line", "color", "tone", "base", "degree", "minute", "second", "arc", "page", "spot"].map(k => u.address[k] ?? "").join(".") + "|" + u.word
  const keys = new Set(made.map(key)), dup = made.length - keys.size
  const wrongWord = made.filter(u => u.wordSource === "place" && u.word !== (lineName.get(u.address.gate + ":" + u.address.line) ?? gateName.get(u.address.gate))).length
  const dims = {}; for (const u of made) dims[u.address.dimension] = (dims[u.address.dimension] ?? 0) + 1
  const placed = made.filter(u => u.target).length
  return { made: made.length, duplicateAddresses: dup, wrongWord, bad: dup + wrongWord, dims, placed, ownOrigins: new Set(made.map(u => u.origin)).size,
    sample: made.filter(u => u.wordSource === "place").slice(0, 5).map(u => `${u.word} · ${u.address.dimension} · ${u.address.gate}.${u.address.line}.${u.address.color}.${u.address.tone}.${u.address.base} · ${u.address.zodiac} ${u.address.degree}°${u.address.minute}'${u.address.second}" arc ${u.address.arc}`) }
})
console.log("units before", before); console.log(JSON.stringify(r, null, 1)); console.log("errors", errs)
await p.screenshot({ path: "/tmp/word_picture.png" })
console.log(r.made > 0 && r.bad === 0 && r.placed > 0 && !errs.length ? "PASS" : "FAIL"); await b.close()
