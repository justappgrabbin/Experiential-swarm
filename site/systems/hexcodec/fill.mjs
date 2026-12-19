// fill.mjs — the "become it" step, driven by open centers.
// Clusters with open centers are the ones with an agenda; they take the host's
// missing pieces. The work itself is the user's own lifecycle.js, unchanged:
// observe → discover → experiment → test → clone → integrate → extract → learn.
// The cluster's members stand in as the gate units while it is built, then
// leave; the clone stays in the host and runs with no swarm attached.
// A cluster that fills something has its bonds strengthened (used together);
// one that fails has them weakened.
import { lifecycle, observe, discover } from "./vendor_synthia/lifecycle.js";

export function hunger(cluster) { return cluster.body.open.length; }   // open centers = what it looks for

export function fill(host, organizer, library = { entries: {} }, { rate = 0.3, decay = 0.1 } = {}) {
  const needs = discover(observe(host));
  if (!needs.length) return { host, ok: true, filledBy: null, needs: [], library };
  const clusters = organizer.clusters().filter(c => c.members.length > 1)
    .sort((a, b) => hunger(b) - hunger(a));
  const log = [];
  for (const c of clusters) {
    const units = c.members.map(id => ({ id }));
    const r = lifecycle(host, library, units);
    const delta = r.ok ? rate : -decay;
    for (let i = 0; i < c.members.length; i++) for (let j = i + 1; j < c.members.length; j++) {
      const k = organizer.key(c.members[i], c.members[j]);
      organizer.w.set(k, Math.min(1, Math.max(0, (organizer.w.get(k) || 0) + delta)));
    }
    log.push({ cluster: c.members, open: c.body.open, ok: r.ok, steps: r.report.steps });
    if (r.ok) return { host: r.host, ok: true, filledBy: c.members, needs: needs.map(n => n.name), log, library: r.library };
  }
  return { host, ok: false, filledBy: null, needs: needs.map(n => n.name), log, library };
}
