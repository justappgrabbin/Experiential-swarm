// the real page, on a real birth: units live by their traits, channels flow, the switch works, tapping a unit says what it is
import puppeteer from "puppeteer-core"; const url = process.argv[2] ?? "http://127.0.0.1:8901/living.html";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"], protocolTimeout: 240000 }), errs = []; let bad = 0; const ok = (c, m) => { console.log(c ? "ok  " : "FAIL", m); if (!c) bad++; }, wait = t => new Promise(r => setTimeout(r, t));
for (const q of ["?date=1985-06-14&time=08:20&zone=America/Los_Angeles", ""]) {
  const p = await b.newPage(); await p.setViewport({ width: 420, height: 900 }); p.on("pageerror", e => { if (!/blob:null/.test(e.message)) errs.push(e.message); }); await p.goto(url + q); await wait(45000);
  const r = await p.evaluate(() => { const S = window.__S, l = S.units.filter(u => u.traits); return { t: S.t, n: S.units.length, traits: l.length, designs: Object.keys(S.designs), acts: l.reduce((s, u) => s + u.life.acts, 0), flows: S.eco.flows.size, line: document.getElementById("traits").textContent, types: [...new Set(l.map(u => u.traits.home + " " + u.traits.type))] }; });
  console.log(q || "(sample chart)", JSON.stringify(r)); ok(r.traits === r.n, "every unit has traits"); ok(r.acts > 0, "they act by them"); ok(r.flows > 0, "channels are flowing"); ok(/fed by their other half/.test(r.line), "the page says so");
  if (q) { await p.screenshot({ path: "/tmp/traits.png" });
    const box = await p.evaluate(() => { const c = document.getElementById("c"); c.scrollIntoView(); const r = c.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
    let info = ""; for (let k = 0; k < 12 && !/centre/.test(info); k++) { const at = await p.evaluate(k => { const u = window.__S.units.filter(u => !u.broken && !u.latent)[k * 7]; return [u.x, u.y]; }, k); await p.mouse.click(box[0] + at[0] * box[2], box[1] + at[1] * box[3]); await wait(500); info = await p.evaluate(() => [...document.querySelectorAll("div,pre")].map(e => e.children.length ? "" : e.textContent).find(t => /decides by/.test(t)) ?? ""); }
    ok(/decides by/.test(info), "tapping a unit shows its traits"); console.log(info.slice(0, 900));
    const before = await p.evaluate(() => { document.getElementById("traitsw").click(); return window.__S.units.reduce((s, u) => s + (u.life?.acts ?? 0), 0); }); await wait(4000); ok(before === await p.evaluate(() => window.__S.units.reduce((s, u) => s + (u.life?.acts ?? 0), 0)), "switch off: back to the earlier way"); }
  await p.close(); }
ok(errs.length === 0, "no page errors " + errs.slice(0, 3).join(" | ")); await b.close(); process.exit(bad ? 1 : 0);
