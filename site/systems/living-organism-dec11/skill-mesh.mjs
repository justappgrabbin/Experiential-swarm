import { composePlans } from "./planner.mjs";
import { AutomataMesh } from "./vendor_codex3/vendor/recovered/src/synthia/semantic-mesh/mesh/mesh.js";

// Experimental typed predicate agreement, not a WH-to-chart mapping.
function relation(form) {
  const fields = ['predicate','what','from','why'];
  if (!form || fields.some(k => typeof form[k] !== 'string' || !form[k])) throw Error('Incomplete semantic roles');
  return fields.map(k => form[k]);
}
export class SkillMesh extends AutomataMesh {
  constructor(share = 0.1) {
    super();
    if (!(share > 0 && share < 1)) throw new RangeError("Expected a fractional share");
    this.share = share;
    this.events = new Map();
  }

  join(id, addresses) {
    const gates = new Set(addresses.map(a => a.gate));
    if ([...gates].some(g => !Number.isInteger(g) || g < 1 || g > 64))
      throw new RangeError("Invalid gate");
    return this.register({ id, gates, skills: new Map(), morphology: new Map() });
  }

  // The world supplies the observed gain for an action in a specific skill context.
  record({ id, actor, gate, skill, action, gain, morphology }) {
    const source = this.get(actor);
    if (!id || !skill || !action || !source?.gates.has(gate) ||
        !Number.isFinite(gain) || gain <= 0) throw new Error("Invalid learning event");
    const form = morphology === undefined ? null : relation(morphology);
    const event = Object.freeze({ id, actor, gate, skill, action, gain, form });
    if (this.events.has(id)) {
      if (JSON.stringify(this.events.get(id)) !== JSON.stringify(event))
        throw new Error("Conflicting learning event");
      return;
    }
    this.events.set(id, event);
    for (const member of this.automata.values()) {
      if (!member.gates?.has(gate)) continue;
      const direct = member === source;
      if (!direct) this.route({ id, from: actor, to: member.id, kind: "skill-gain" });
      const delta = direct ? gain : gain * this.share;
      const weights = member.skills.get(skill) ?? new Map();
      weights.set(action, (weights.get(action) ?? 0) + delta);
      member.skills.set(skill, weights);
      if (form !== null) {
        const key = JSON.stringify([skill, form]);
        member.morphology.set(key, (member.morphology.get(key) ?? 0) + delta);
      }
      this.addEdge("knowledge", actor, member.id, direct ? "practiced" : "received", { event: id, delta });
    }
  }

  // Host issues only identity-bound selection capabilities; never expose the mesh itself.
  actor(id) {
    if (!this.get(id)) throw Error('Missing member');
    return Object.freeze({
      choose: (skill, actions, random) => this.choose(id, skill, actions, random),
      chooseMorphology: (skill, actions, random) => this.chooseMorphology(id, skill, actions, random),
      choosePlan: (plans, random) => this.choosePlan(id, plans, random),
      plan: (perception, random) => { const plans = composePlans(perception); return plans.length ? this.choosePlan(id, plans, random) : null; }
    });
  }

  // Experimental composition: average learned support across host-feasible steps.
  // Selection never records practice; the world must independently verify outcomes.
  choosePlan(actor, plans, random = Math.random) {
    const member = this.get(actor);
    if (!member || !Array.isArray(plans) || !plans.length) throw Error('Missing member or plans');
    const weights = plans.map(plan => {
      if (!Array.isArray(plan) || !plan.length) throw Error('Empty plan');
      return 1 + plan.reduce((sum, step) => {
        if (typeof step.skill !== 'string' || !step.skill) throw Error('Missing skill');
        return sum + (member.morphology.get(JSON.stringify([step.skill, relation(step)])) ?? 0);
      }, 0) / plan.length;
    });
    let draw = random() * weights.reduce((a,b)=>a+b,0);
    for (let i=0;i<plans.length;i++) { draw -= weights[i]; if (draw < 0) return plans[i]; }
    return plans.at(-1);
  }
  chooseMorphology(actor, skill, actions, random = Math.random) {
    const member = this.get(actor);
    if (!member || !actions.length) throw Error('Missing member or actions');
    const weights = actions.map(a => 1 + (member.morphology.get(JSON.stringify([skill, relation(a)])) ?? 0));
    let draw = random() * weights.reduce((a,b)=>a+b,0);
    for (let i=0;i<actions.length;i++) { draw -= weights[i]; if (draw < 0) return actions[i]; }
    return actions.at(-1);
  }
  choose(actor, skill, actions, random = Math.random) {
    if (!actions.length || !this.get(actor)) throw new Error("Missing member or actions");
    const learned = this.get(actor).skills.get(skill);
    const weights = actions.map(action => 1 + (learned?.get(action) ?? 0));
    let draw = random() * weights.reduce((sum, w) => sum + w, 0);
    for (let i = 0; i < actions.length; i++) {
      draw -= weights[i];
      if (draw < 0) return actions[i];
    }
    return actions.at(-1);
  }
}
