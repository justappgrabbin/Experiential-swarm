// Container launcher: one address for the app page and the Hover runtime.
// Serves ../site (the app) and passes /api/* through to Hover's own server unchanged.
// Usage: HOVER_DIR=/path/to/SynthAi/computer/hover node container/start.mjs   (defaults: app on 8080, Hover on 4173)
import { createServer, request } from "node:http";
import { spawn } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const SITE = join(here, "..", "site");
const PORT = Number(process.env.PORT ?? 8080), HOVER_PORT = Number(process.env.HOVER_PORT ?? 4173);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".wasm": "application/wasm" };

if (process.env.HOVER_DIR) {
  const hover = spawn(process.execPath, ["src/ui/server.mjs"], { cwd: process.env.HOVER_DIR, env: { ...process.env, PORT: String(HOVER_PORT) }, stdio: "inherit" });
  process.on("exit", () => hover.kill());
}

createServer(async (req, res) => {
  if (req.url.startsWith("/api/")) {
    const up = request({ host: "127.0.0.1", port: HOVER_PORT, path: req.url, method: req.method, headers: req.headers }, r => { res.writeHead(r.statusCode, r.headers); r.pipe(res); });
    up.on("error", () => { res.writeHead(503, { "content-type": "application/json" }); res.end(JSON.stringify({ ok: false, code: "HOVER_NOT_RUNNING" })); });
    return req.pipe(up);
  }
  let p = normalize(decodeURIComponent(req.url.split("?")[0])).replace(/^(\.\.[/\\])+/, "");
  if (p === "/" || p === "") p = "/living.html";
  const file = join(SITE, p);
  if (!file.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  try { if ((await stat(file)).isDirectory()) throw 0; res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }); res.end(await readFile(file)); }
  catch { res.writeHead(404); res.end("not found"); }
}).listen(PORT, () => console.log(`app + Hover on http://127.0.0.1:${PORT}`));
