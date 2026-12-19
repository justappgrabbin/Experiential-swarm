import { BantuMorphologyResult, Dimension, KleinToolOutput } from '../types/synthia';
import { fnv1aHash } from './address';
import { DIMENSION_META, GATE_BY_NUMBER } from './gates64';

// ============================================================================
// 1. KLEIN TOOL PRIMITIVE (SPEC-2)
// Formal compliance rules:
//   - Context-dependent: MUST be evaluated only in presence of explicit co-active context
//   - Exact 3 output fields: { relation, intensity, direction }
//   - Compositional emergence: K1 o K2 derivable ONLY from joint evaluation, NEVER sum of individuals
//   - Recursive decomposability into up to 3 sub-tools obeying the same rules
//   - Determinism after collapse (Proportion of Perspective): once evaluated for a context, fixed forever
// ============================================================================

const KLEIN_RELATIONS = [
  'harmonic_coupling',
  'phase_inversion',
  'structural_anchor',
  'kinetic_routing',
  'memory_fold',
  'boundary_synthesis',
  'resonant_bridge',
  'recursive_bifurcation',
] as const;

const KLEIN_DIRECTIONS: KleinToolOutput['direction'][] = [
  'inward',
  'outward',
  'lateral',
  'recursive',
];

export class KleinToolEngine {
  // Collapse ledger guarantees determinism after collapse (SPEC-2 Must Have #5 & #6)
  private collapseLedger = new Map<string, KleinToolOutput>();

  public getTrigramForGate(gate: number): [number, number, number] {
    const bits = GATE_BY_NUMBER[gate]?.bits ?? 0;
    return [bits & 1, (bits >> 1) & 1, (bits >> 2) & 1];
  }

  public evaluate(
    toolId: string,
    gate: number,
    coActiveTools: string[],
    tick: number,
    decomposeDepth = 0,
  ): KleinToolOutput {
    if (coActiveTools.length === 0) {
      throw new Error(
        'SPEC2_VIOLATION: Klein Tool cannot be evaluated without explicit co-active context.',
      );
    }

    const sortedContext = [...coActiveTools].sort();
    const contextKey = `${toolId}|G${gate}|CTX:${sortedContext.join(',')}|D${decomposeDepth}`;

    const existing = this.collapseLedger.get(contextKey);
    if (existing) {
      return {
        ...existing,
        reusedFromCollapseLedger: true,
      };
    }

    const trigram = this.getTrigramForGate(gate);
    // Non-linear compositional hash (guarantees K(A,B) != K(A) + K(B))
    const jointSignature = fnv1aHash(`${contextKey}:${trigram.join('')}:${sortedContext.length * 37}`);
    const hashNum = parseInt(jointSignature, 16);

    // Cross-term interaction across trigram bits and context hash
    const relationIdx = (hashNum ^ (gate * 13) ^ (sortedContext.length * 7)) % KLEIN_RELATIONS.length;
    const directionIdx = ((hashNum >>> 8) + trigram[0] + trigram[1] * 2 + trigram[2] * 4) % KLEIN_DIRECTIONS.length;
    const rawIntensity = (((hashNum >>> 16) & 0xff) / 255) * 0.65 + 0.3;
    const intensity = Number(Math.min(0.99, Math.max(0.05, rawIntensity)).toFixed(4));

    const result: KleinToolOutput = {
      toolId,
      gate,
      trigram,
      contextKey,
      coActiveTools: sortedContext,
      relation: KLEIN_RELATIONS[Math.abs(relationIdx) % KLEIN_RELATIONS.length],
      intensity,
      direction: KLEIN_DIRECTIONS[Math.abs(directionIdx) % KLEIN_DIRECTIONS.length],
      collapsedAtTick: tick,
      reusedFromCollapseLedger: false,
    };

    if (decomposeDepth > 0) {
      const subLabels = ['a', 'b', 'c'] as const;
      result.subTools = subLabels.map((lbl, idx) => {
        const subGate = ((gate + idx * 7 - 1) % 64) + 1;
        return this.evaluate(
          `${toolId}.${lbl}`,
          subGate,
          [...sortedContext, `${toolId}:parent`],
          tick,
          decomposeDepth - 1,
        );
      });
    }

    this.collapseLedger.set(contextKey, result);
    return result;
  }

  public getWitnessedCount(): number {
    return this.collapseLedger.size;
  }

  public getLedgerEntries(): KleinToolOutput[] {
    return Array.from(this.collapseLedger.values());
  }

  public clearLedger(): void {
    this.collapseLedger.clear();
  }
}

// ============================================================================
// 2. LOCAL KLEIN MESH PIPELINE (MESSY -> AUTOLING -> DISEMINER)
// Locked Spec §3 & §4.0-4.1:
//   - Reversed routing order: WHY -> WHEN -> WHERE -> WHAT -> WHO
//   - Speaker dimensional perspective filter (§4.0)
//   - DISEMINER is strictly 1966 dictionary extraction (NO persuasion / doubtBypassed!)
// ============================================================================

const SEMANTIC_DICTIONARY: Record<string, { domain: string; dimensionBias: Dimension; keywords: string[] }> = {
  move: { domain: 'Kinematics / Trajectory', dimensionBias: 'Movement', keywords: ['energy', 'direction', 'flux', 'creation'] },
  flow: { domain: 'Kinematics / Trajectory', dimensionBias: 'Movement', keywords: ['channel', 'monopole', 'seeing', 'environment'] },
  remember: { domain: 'Temporal Memory', dimensionBias: 'Evolution', keywords: ['gravity', 'memory', 'taste', 'light'] },
  learn: { domain: 'Temporal Memory', dimensionBias: 'Evolution', keywords: ['integration', 'recall', 'recurrence', 'mind'] },
  body: { domain: 'Material Substrate', dimensionBias: 'Being', keywords: ['matter', 'touch', 'survival', 'atom'] },
  ground: { domain: 'Material Substrate', dimensionBias: 'Being', keywords: ['anchor', 'axle', 'mass', 'presence'] },
  build: { domain: 'Structural Topology', dimensionBias: 'Design', keywords: ['structure', 'progress', 'art', 'syntax'] },
  design: { domain: 'Structural Topology', dimensionBias: 'Design', keywords: ['constraint', 'ego', 'grammar', 'rule'] },
  form: { domain: 'Emergent Space', dimensionBias: 'Space', keywords: ['illusion', 'hearing', 'music', 'freedom'] },
  sound: { domain: 'Emergent Space', dimensionBias: 'Space', keywords: ['acoustic', 'rhythm', 'tone', 'presence'] },
};

export function runLocalKleinPipeline(
  rawUtterance: string,
  speakerDimensionFilter: Dimension,
  ownerLabel: string,
): {
  stage: 'MESSY -> AUTOLING -> DISEMINER';
  dimensionFilter: Dimension;
  why: string;
  when: string;
  where: string;
  what: string;
  who: string;
  extractedDictionaryMatches: string[];
} {
  // Stage 1: MESSY (front door, zero bias injection)
  const cleaned = rawUtterance.trim();
  const tokens = cleaned.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

  // Stage 3 lookup prep: DISEMINER (1966 dictionary extraction only)
  const extractedDictionaryMatches: string[] = [];
  for (const t of tokens) {
    for (const [entry, info] of Object.entries(SEMANTIC_DICTIONARY)) {
      if (t.includes(entry) || info.keywords.some((k) => t.includes(k))) {
        extractedDictionaryMatches.push(`${entry}:${info.domain}`);
      }
    }
  }

  const dimMeta = DIMENSION_META[speakerDimensionFilter];

  // Stage 2: AUTOLING (WHY -> WHEN -> WHERE -> WHAT -> WHO filtered through speaker dimension)
  const why = `Anchored in ${speakerDimensionFilter} (${dimMeta.keynote}) — intent routed via ${dimMeta.nature} frame`;
  const when = `Timescale tau=${dimMeta.timescaleTau} (${dimMeta.sequenceName} ordering)`;
  const where = `Lattice anchor: ${dimMeta.crystalAnchor} (${dimMeta.axWord})`;
  const what =
    extractedDictionaryMatches.length > 0
      ? `Extracted primitives: ${Array.from(new Set(extractedDictionaryMatches)).slice(0, 4).join(', ')}`
      : `Unmapped contact tokens (${tokens.slice(0, 5).join(', ') || 'empty'}) -> flagged for investigation`;
  // WHO is derived last as recipient, never an input (Locked Spec §3)
  const who = `Derived recipient: ${ownerLabel} individualized model (${speakerDimensionFilter} lens)`;

  return {
    stage: 'MESSY -> AUTOLING -> DISEMINER',
    dimensionFilter: speakerDimensionFilter,
    why,
    when,
    where,
    what,
    who,
    extractedDictionaryMatches: Array.from(new Set(extractedDictionaryMatches)),
  };
}

// ============================================================================
// 3. ATTESTED BANTU RELATIONAL MORPHOLOGY KERNEL (Spec §30, §42, §52, §61, §63)
// Source-specific rule packs (Swahili & Runyakitara — NOT a single universal Bantu grammar!)
// Strictly separates lexical/grammatical tone from vocal prosody and Human Design Tone (§61).
// ============================================================================

interface BantuNounClassRule {
  classNum: number;
  label: string;
  nounPrefix: string;
  subjectConcord: string;
  examples: string[];
}

export const BANTU_RULE_PACKS: Record<'Swahili' | 'Runyakitara', BantuNounClassRule[]> = {
  Swahili: [
    { classNum: 1, label: 'Class 1 (M-/Wa- Human Singular)', nounPrefix: 'm-', subjectConcord: 'a-', examples: ['mtu', 'mtoto', 'mwalimu'] },
    { classNum: 2, label: 'Class 2 (Wa- Human Plural)', nounPrefix: 'wa-', subjectConcord: 'wa-', examples: ['watu', 'watoto', 'walimu'] },
    { classNum: 3, label: 'Class 3 (M- Plants/Forces Singular)', nounPrefix: 'm-', subjectConcord: 'u-', examples: ['mti', 'mto', 'moto'] },
    { classNum: 7, label: 'Class 7 (Ki- Artifact/Language Singular)', nounPrefix: 'ki-', subjectConcord: 'ki-', examples: ['kitabu', 'kitu', 'kiswahili'] },
    { classNum: 8, label: 'Class 8 (Vi- Artifact Plural)', nounPrefix: 'vi-', subjectConcord: 'vi-', examples: ['vitabu', 'vitu'] },
    { classNum: 9, label: 'Class 9 (N- General/Contact Singular)', nounPrefix: 'n-', subjectConcord: 'i-', examples: ['njia', 'nguvu', 'nyumba'] },
  ],
  Runyakitara: [
    { classNum: 1, label: 'Class 1 (Omu- Human Singular)', nounPrefix: 'omu-', subjectConcord: 'a-', examples: ['omuntu', 'omwana'] },
    { classNum: 2, label: 'Class 2 (Aba- Human Plural)', nounPrefix: 'aba-', subjectConcord: 'ba-', examples: ['abantu', 'abaana'] },
    { classNum: 7, label: 'Class 7 (Eki- Thing/Tool Singular)', nounPrefix: 'eki-', subjectConcord: 'ki-', examples: ['ekintu', 'ekitabo'] },
    { classNum: 8, label: 'Class 8 (Ebi- Thing/Tool Plural)', nounPrefix: 'ebi-', subjectConcord: 'bi-', examples: ['ebintu', 'ebitabo'] },
    { classNum: 14, label: 'Class 14 (Obu- Abstract/State)', nounPrefix: 'obu-', subjectConcord: 'bu-', examples: ['obusingye', 'obwengye'] },
  ],
};

export function analyzeBantuConcord(
  language: 'Swahili' | 'Runyakitara',
  inputPhrase: string,
  requestedClassNum?: number,
): BantuMorphologyResult {
  const pack = BANTU_RULE_PACKS[language];
  const normalized = inputPhrase.trim().toLowerCase();
  const words = normalized.split(/\s+/).filter(Boolean);
  const nounToken = words[0] ?? (language === 'Swahili' ? 'kitabu' : 'ekitabo');
  const verbToken = words[1] ?? (language === 'Swahili' ? 'ki-na-soma' : 'ki-ri-soma');

  // Identify noun class from attested prefix/examples
  let matchedRule =
    (requestedClassNum ? pack.find((r) => r.classNum === requestedClassNum) : undefined) ??
    pack.find((r) => r.examples.includes(nounToken)) ??
    pack.find((r) => nounToken.startsWith(r.nounPrefix.replace('-', ''))) ??
    pack[language === 'Swahili' ? 3 : 2];

  const cleanPrefix = matchedRule.nounPrefix.replace('-', '');
  const root = nounToken.startsWith(cleanPrefix)
    ? nounToken.slice(cleanPrefix.length) || nounToken
    : nounToken;

  // Check subject concord prefix on verb token
  const expectedConcord = matchedRule.subjectConcord.replace('-', '');
  const verbClean = verbToken.replace(/-/g, '');
  const concordValid = verbClean.startsWith(expectedConcord);

  const verbalExtension = verbClean.endsWith('ish') || verbClean.endsWith('isha')
    ? '-ish- (Causative)'
    : verbClean.endsWith('an') || verbClean.endsWith('ana')
      ? '-an- (Reciprocal)'
      : '-a (Neutral Declarative)';

  const conflictDetail = concordValid
    ? null
    : `Concord mismatch in ${language}: noun "${nounToken}" (${matchedRule.label}) requires subject prefix "${matchedRule.subjectConcord}", observed "${verbToken}".`;

  const repairedVerb = concordValid
    ? verbToken
    : `${matchedRule.subjectConcord}${verbClean.replace(/^(a|wa|u|ki|vi|i|ba|bi|bu)/, '')}`;

  const linguisticToneNote =
    language === 'Swahili'
      ? 'Swahili is non-tonal (penultimate stress); lexical tone is NOT active here.'
      : 'Runyakitara has attested High/Low lexical & grammatical tone contrasts (distinct from vocal emotion).';

  const hdToneSeparationNote =
    'Spec §61 Guard: Linguistic tone is strictly separated from vocal prosody and Human Design Tone (1-6).';

  return {
    language,
    inputToken: `${nounToken} ${verbToken}`.trim(),
    nounClass: matchedRule.classNum,
    classLabel: matchedRule.label,
    subjectPrefix: matchedRule.subjectConcord,
    root,
    verbalExtension,
    concordValid,
    conflictDetail,
    repairedForm: `${nounToken} ${repairedVerb}`,
    linguisticToneNote,
    hdToneSeparationNote,
  };
}
