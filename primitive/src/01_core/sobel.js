export const RAMP = " .:-=+*#%@";                 // light -> dark
/** gray: Float array 0..1 (row-major w*h). Returns five layers + Sobel edges + the stacked ASCII picture. */
export function asciiImage(gray, w, h) {
  let lo = Infinity, hi = -Infinity; for (const v of gray) { if (v < lo) lo = v; if (v > hi) hi = v; }   // use the picture's own range
  gray = Float32Array.from(gray, v => hi > lo ? (v - lo) / (hi - lo) : v);
  const at = (x, y) => gray[Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))];
  const layers = [0, 1, 2, 3, 4].map(() => new Uint8Array(w * h)), edges = new Float32Array(w * h), rows = [];
  for (let y = 0; y < h; y++) { let row = "";
    for (let x = 0; x < w; x++) {
      const v = at(x, y), band = Math.min(4, Math.floor((1 - v) * 5));             // which of the five layers holds this cell
      for (let k = 0; k <= band; k++) layers[k][y * w + x] = 1;                         // layers stack: darker = more layers on
      const gx = -at(x - 1, y - 1) - 2 * at(x - 1, y) - at(x - 1, y + 1) + at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1);
      const gy = -at(x - 1, y - 1) - 2 * at(x, y - 1) - at(x + 1, y - 1) + at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1);
      edges[y * w + x] = Math.hypot(gx, gy);
      const depth = layers.reduce((s, L) => s + L[y * w + x], 0);                       // 0..5 layers present
      row += RAMP[Math.round(depth / 5 * (RAMP.length - 1))];
    } rows.push(row); }
  return { layers, edges, text: rows.join("\n"), w, h };
}
/** Targets for the swarm: each unit takes a cell of the layer of its own dimension (edges first). */
export function pictureTargets(img, units, oneUnitPerSquare = true) {
  const DIMS = ["Movement", "Evolution", "Being", "Design", "Space"], out = new Map(), used = new Set();
  // deepest layers choose first, so dark squares go to the dimensions that reach them
  const ordered = [...units].sort((a, b) => DIMS.indexOf(b.address.dimension) - DIMS.indexOf(a.address.dimension));
  for (const u of ordered) {
    const k = Math.max(0, DIMS.indexOf(u.address.dimension)), L = img.layers[k];
    let best = -1, bs = -1;
    for (let i = 0; i < L.length; i++) if (L[i] && !used.has(oneUnitPerSquare ? i : k * L.length + i)) { const s = img.edges[i] + ((i * 2654435761 + u.id * 40503) % 997) / 9970;
      if (s > bs) { bs = s; best = i; } }
    if (best >= 0) { used.add(oneUnitPerSquare ? best : k * L.length + best); out.set(u.id, { x: (best % img.w + 0.5) / img.w, y: (Math.floor(best / img.w) + 0.5) / img.h, layer: k }); }
  }
  return out;
}
