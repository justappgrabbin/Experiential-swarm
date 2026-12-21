// learning.mjs — verified learning for the formation. Port of swarm-enact (Dec 10) verified-learning.mjs, kept to its rule:
// "Derive learning from independently recorded terminal outcomes." A gain exists only when the host's own record of a
// consequence (enacted === true) matches an attempt by the same agent; the host evaluator decides the gain; replaying the
// same evidence is idempotent (journal id = [namespace, outcome id]).
//
// MY CLOSEST UNDERSTANDING (labelled; the owner's rule) of how that maps onto the primitive swarm:
//  - attempt     = the swarm compiles a relationship from the observations it was shown (core.compile, its own search)
//  - consequence = the HOST runs that relationship on held-out observations the swarm never saw; enacted = every one matches
//  - gain        = host evaluator's verdict; a recorded gain is adopted by the formation through changeRelation (history kept)
import { compile } from '../01_core/core.mjs'
import { changeRelation } from '../02_formation/formation.mjs'

/** the world: an append-only evidence log the swarm writes attempts into and only the host writes consequences into */
export function createWorld({ heldOut }) {
  const log = [], hidden = heldOut.map(([x, y]) => [x, y])          // host-only: never handed to the swarm
  let n = 0
  const world = {
    evidence: () => log.map(e => structuredClone(e)),
    actor: agent => ({
      attempt(relation) {                                          // swarm side: propose from what it was shown
        let tool = null, error = null
        try { tool = compile(relation) } catch (e) { error = String(e.message) }
        const id = 'a' + (++n), ok = !!tool?.run
        log.push(Object.freeze({ kind: 'attempt', id, agent, relation: structuredClone(relation), resolved: ok, error }))
        if (ok) {                                                  // host side: independent record of the consequence
          const misses = hidden.filter(([x, y]) => tool.run(x).output !== y).map(([x]) => x)
          log.push(Object.freeze({ kind: 'consequence', id: 'c' + n, attempt: id, agent, enacted: misses.length === 0, checked: hidden.length, misses }))
        }
        return id
      },
      recall(claim) { log.push(Object.freeze({ kind: 'recall', id: 'r' + (++n), agent, claim })) }   // a claim is not evidence
    })
  }
  return world
}

export class VerifiedLearning {
  #world; #formation; #evaluate; #namespace; journal = new Map()
  constructor({ world, formation, evaluate, namespace }) {
    if (typeof evaluate !== 'function' || typeof namespace !== 'string' || !namespace) throw Error('Host evaluator and stable journal namespace required')
    this.#world = world; this.#formation = formation; this.#evaluate = evaluate; this.#namespace = namespace
  }
  reconcile() {
    const events = this.#world.evidence()
    const attempts = new Map(events.filter(e => e.kind === 'attempt').map(e => [e.id, e]))
    for (const outcome of events) {
      if (outcome.kind !== 'consequence' || outcome.enacted !== true) continue
      const attempt = attempts.get(outcome.attempt)
      if (!attempt || attempt.agent !== outcome.agent) continue
      const id = JSON.stringify([this.#namespace, outcome.id])
      if (this.journal.has(id)) continue
      const gain = this.#evaluate(structuredClone(attempt), structuredClone(outcome))
      if (!gain) continue
      this.journal.set(id, Object.freeze({ ...gain, id, actor: outcome.agent }))
      if (this.#formation) changeRelation(this.#formation, attempt.relation)
    }
    return this.journal.size
  }
}
