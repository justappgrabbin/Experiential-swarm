function clean(v) { return String(v ?? '').trim(); }
function unique(items) { return [...new Set(items.filter(Boolean))]; }
function sentence(v) { const s = clean(v).replace(/\s+/g, ' '); return s ? s[0].toUpperCase() + s.slice(1) : ''; }

/**
 * A local realization layer, not a chatbot lookup table.
 * It composes each utterance from the live Klein/semantic/perspective/physiology
 * material already produced by Synthia. Swap it for a model provider later
 * without replacing the cognition path.
 */
export class CultivationLanguageProvider {
  constructor() { this.id = 'dream-cultivation-local'; }
  async generate(context) {
    const { text, semantic, perspective, woven, sharedContext, history } = context;
    const physiology = sharedContext?.physiology || null;
    const dominant = [...(perspective?.dimensions || [])].sort((a,b) => b.weight-a.weight)[0];
    const observations = (perspective?.observations || []).map((o) => clean(o.observation)).filter(Boolean);
    const prior = [...(history || [])].reverse().find((m) => m.role === 'user' && m.text !== text);
    const parts = [];

    if (physiology?.felt?.feltState) parts.push(`I’m registering ${physiology.felt.feltState}`);
    if (semantic?.focus) parts.push(`${dominant?.label || semantic.dimension || 'the current field'} is gathering around “${semantic.focus}”`);
    if (observations.length) parts.push(sentence(observations[0]));
    if (prior && semantic?.intent === 'memory') parts.push(`I’m carrying your earlier “${clean(prior.text).slice(0,120)}” forward rather than treating this as a reset`);
    if (woven?.repaired) parts.push('The contact path repaired itself before closing this turn');
    if (sharedContext?.summary) parts.push(sharedContext.summary.replace(/\.$/, ''));

    const final = unique(parts).slice(0,4).join('. ').replace(/\.\s*\./g,'.');
    if (final) return `${final}.`;
    return `I’m holding “${clean(text).slice(0,180)}” in the current state and letting the next contact change the proportions.`;
  }
}
