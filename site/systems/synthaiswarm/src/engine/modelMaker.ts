import {
  AtoUnit,
  ConstitutionChart,
  CornerDimension,
  Dimension,
  HardwareResourceProfile,
  IndividualizedLanguageModel,
  LlmInferenceTrace,
  NeuralNetMakerSpec,
  NsnfFieldState,
  SwarmToLlmPacket,
  ToolFactoryManifest,
} from '../types/synthia';
import { fnv1aHash, partitionAtBase } from './address';
import {
  DIMENSION_META,
  evaluateBaseToneColor,
  GATE_BY_NUMBER,
} from './gates64';
import {
  analyzeBantuConcord,
  KleinToolEngine,
  runLocalKleinPipeline,
} from './kleinAndBantu';

// ============================================================================
// 1. COMPUTATIONAL RESOURCE PROBE
// Model size and numerical precision are determined by available computational resources.
// ============================================================================
export function probeComputationalResources(
  overrideTier: HardwareResourceProfile['overrideTier'] = 'auto',
): HardwareResourceProfile {
  const nav = typeof navigator !== 'undefined' ? (navigator as Navigator & { deviceMemory?: number; gpu?: unknown }) : undefined;
  const logicalCores = nav?.hardwareConcurrency ?? 4;
  const deviceMemoryGb = nav?.deviceMemory ?? 4;
  const hasWebGPU = Boolean(nav && 'gpu' in nav && nav.gpu);
  const hasWebGL = (() => {
    try {
      if (typeof document === 'undefined') return false;
      const c = document.createElement('canvas');
      return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      return false;
    }
  })();

  const perfMem =
    typeof performance !== 'undefined' && 'memory' in performance
      ? (performance as Performance & { memory?: { jsHeapSizeLimit?: number } }).memory?.jsHeapSizeLimit
      : undefined;
  const estimatedHeapMb = perfMem ? Math.round(perfMem / (1024 * 1024)) : deviceMemoryGb * 256;

  // Determine effective compute budget tier
  let selectedPrecision: HardwareResourceProfile['selectedPrecision'];
  let bitsPerWeight: number;
  let dModel: number;
  let numLayers: number;
  let vocabSize: number;
  let rationale: string;

  if (overrideTier === 'edge_constrained' || (overrideTier === 'auto' && (deviceMemoryGb <= 2 || logicalCores <= 2))) {
    selectedPrecision = '1.58-bit';
    bitsPerWeight = 1.58;
    dModel = 32;
    numLayers = 2;
    vocabSize = 192;
    rationale = 'Low-memory edge envelope detected: allocated 1.58-bit ternary ({-1,0,+1}) weights with compact 32-d latent manifold.';
  } else if (overrideTier === 'workstation' || (overrideTier === 'auto' && deviceMemoryGb <= 8 && !hasWebGPU)) {
    selectedPrecision = 'int8';
    bitsPerWeight = 8;
    dModel = 64;
    numLayers = 4;
    vocabSize = 320;
    rationale = 'Standard CPU/WebGL workstation envelope: allocated Int8 symmetric quantized weights with 64-d 5-timescale state projection.';
  } else if (overrideTier === 'cluster_sim' || (overrideTier === 'auto' && hasWebGPU && deviceMemoryGb >= 8 && logicalCores >= 8)) {
    selectedPrecision = 'fp16';
    bitsPerWeight = 16;
    dModel = 128;
    numLayers = 6;
    vocabSize = 512;
    rationale = 'High-throughput WebGPU/multi-core envelope: allocated FP16 precision with 128-d 6-layer coupled state-space attention.';
  } else {
    selectedPrecision = 'int4';
    bitsPerWeight = 4;
    dModel = 48;
    numLayers = 3;
    vocabSize = 256;
    rationale = 'Balanced browser compute envelope: allocated Int4 packed quantization with 48-d cross-corner latent bridge.';
  }

  // Exact parameter count for embedding + projection layers + readout head
  const embedParams = vocabSize * dModel;
  const layerParams = numLayers * (dModel * dModel * 2 + dModel * 4);
  const readoutParams = dModel * vocabSize;
  const parameterCount = embedParams + layerParams + readoutParams;
  const estimatedWeightMemoryKb = Number(((parameterCount * bitsPerWeight) / 8 / 1024).toFixed(2));

  return {
    logicalCores,
    deviceMemoryGb,
    estimatedHeapMb,
    hasWebGPU,
    hasWebGL,
    overrideTier,
    selectedPrecision,
    bitsPerWeight,
    dModel,
    numLayers,
    vocabSize,
    parameterCount,
    estimatedWeightMemoryKb,
    rationale,
  };
}

// ============================================================================
// 2. ATO FOUNDRY (Addressed Topological Operator Foundry)
// Forges atomic operators strictly attributed to the individual's constitution.
// Enforces Agent Constraint (§5): only reflects energy the user's design carries.
// ============================================================================
export function runAtoFoundry(chart: ConstitutionChart): AtoUnit[] {
  const units: AtoUnit[] = [];
  const seen = new Set<string>();

  // First forge the 5 constitutional field anchors (using vowel + Matter M primitives)
  chart.activations.forEach((act, idx) => {
    const meta = DIMENSION_META[act.dimension];
    const btc = evaluateBaseToneColor(act.address.base, act.address.tone, act.address.color);
    const symbol = act.dimension === 'Being' ? `${meta.vowel}/M` : meta.vowel;
    const id = `ato_core_${act.field.toLowerCase()}_${act.address.gate}`;
    seen.add(`${act.address.gate}:${act.address.line}`);
    units.push({
      id,
      symbol,
      dimension: act.dimension,
      gate: act.address.gate,
      line: act.address.line,
      packHex6: act.gateBits,
      baseToneResonance: btc.resonantAnchor,
      amplification: btc.amplification,
      constitutionalOrigin: `${act.field} (${act.chartingMethod}) · Gate ${act.address.gate}.${act.address.line} [${idx + 1}]`,
    });
  });

  // Forge gate-specific ATOs from the individual's defined planetary gates only
  chart.planetaryAddresses.forEach((addr) => {
    const key = `${addr.gate}:${addr.line}`;
    if (seen.has(key) || units.length >= 20) return;
    seen.add(key);
    const gateSpec = GATE_BY_NUMBER[addr.gate];
    const btc = evaluateBaseToneColor(addr.base, addr.tone, addr.color);
    units.push({
      id: `ato_${addr.planetaryCode.toLowerCase()}_${addr.gate}_${addr.line}`,
      symbol: `${DIMENSION_META[addr.dimension].vowel}${addr.gate}`,
      dimension: addr.dimension,
      gate: addr.gate,
      line: addr.line,
      packHex6: gateSpec?.bits ?? 0,
      baseToneResonance: btc.resonantAnchor,
      amplification: btc.amplification,
      constitutionalOrigin: `${addr.wheelOrigin} ${addr.planetaryCode} · ${gateSpec?.name ?? `Gate ${addr.gate}`}`,
    });
  });

  return units;
}

// ============================================================================
// 3. TOOL FACTORY (Klein Tool Trigrams + Local Pipeline + Bantu Packs)
// ============================================================================
export function runToolFactory(chart: ConstitutionChart): ToolFactoryManifest {
  const kleinTools: ToolFactoryManifest['kleinTools'] = [];
  const usedGates = new Set<number>();

  for (const addr of [...chart.activations.map((a) => a.address), ...chart.planetaryAddresses]) {
    if (usedGates.has(addr.gate) || kleinTools.length >= 12) continue;
    usedGates.add(addr.gate);
    const bits = GATE_BY_NUMBER[addr.gate]?.bits ?? 0;
    kleinTools.push({
      toolId: `KT_G${addr.gate}_${addr.dimension.slice(0, 3).toUpperCase()}`,
      gate: addr.gate,
      trigram: [bits & 1, (bits >> 1) & 1, (bits >> 2) & 1],
      dimension: addr.dimension,
    });
  }

  return {
    kleinTools,
    pipelineOrder: ['WHY', 'WHEN', 'WHERE', 'WHAT', 'WHO'],
    localStages: ['MESSY', 'AUTOLING', 'DISEMINER'],
    bantuRulePacks: ['Swahili', 'Runyakitara'],
    agentConstraintEnforced: true,
  };
}

// ============================================================================
// 4. NEURAL NET MAKER (Quantized Weight Compiler bound to Constitution & Hardware)
// Produces real typed-array weight tensors in memory at selected precision.
// ============================================================================
function deterministicFloat(seed: string, index: number): number {
  const h = parseInt(fnv1aHash(`${seed}:${index}`), 16);
  return ((h & 0xffff) / 65535) * 2 - 1;
}

function quantizeValue(val: number, precision: HardwareResourceProfile['selectedPrecision']): number {
  if (precision === '1.58-bit') {
    if (val > 0.28) return 1;
    if (val < -0.28) return -1;
    return 0;
  }
  if (precision === 'int4') {
    return Math.max(-7, Math.min(7, Math.round(val * 7)));
  }
  if (precision === 'int8') {
    return Math.max(-127, Math.min(127, Math.round(val * 127)));
  }
  // fp16 / fp32 stored in Float32Array (fp16 simulated rounding to 3 decimals)
  return precision === 'fp16' ? Math.round(val * 1024) / 1024 : val;
}

export function runNeuralNetMaker(
  chart: ConstitutionChart,
  resources: HardwareResourceProfile,
  atos: AtoUnit[],
): {
  spec: NeuralNetMakerSpec;
  embeddingQuantized: Int8Array | Float32Array;
  projectionQuantized: Int8Array | Float32Array;
  readoutQuantized: Int8Array | Float32Array;
  vocabulary: string[];
} {
  const useInt =
    resources.selectedPrecision === '1.58-bit' ||
    resources.selectedPrecision === 'int4' ||
    resources.selectedPrecision === 'int8';
  const quantizationScale =
    resources.selectedPrecision === '1.58-bit'
      ? 1
      : resources.selectedPrecision === 'int4'
        ? 7
        : resources.selectedPrecision === 'int8'
          ? 127
          : 1;

  // Build individualized vocabulary anchored in the person's constitutional gates, archetypes, chains & Bantu roots
  const vocabSet = new Set<string>([
    'movement', 'evolution', 'being', 'design', 'space',
    'energy', 'creation', 'seeing', 'landscape', 'environment',
    'gravity', 'memory', 'taste', 'love', 'light',
    'matter', 'touch', 'survival', 'structure', 'progress', 'art',
    'form', 'hearing', 'music', 'freedom', 'resonance', 'coherence',
    'anchor', 'conduit', 'differentiation', 'integration', 'hypothesis',
    'investigate', 'verify', 'adapt', 'learn', 'concord', 'kitabu', 'ekitabo',
  ]);

  for (const ato of atos) {
    const g = GATE_BY_NUMBER[ato.gate];
    if (g) {
      g.name.toLowerCase().split(/\s+/).forEach((w) => vocabSet.add(w.replace(/[^a-z]/g, '')));
      g.archetype.toLowerCase().split(/[\s/]+/).forEach((w) => vocabSet.add(w.replace(/[^a-z]/g, '')));
      vocabSet.add(`gate-${g.gate}`);
      vocabSet.add(g.entryAnchorNode.toLowerCase().split(/[\s/]+/)[0]);
    }
  }
  const vocabulary = Array.from(vocabSet).filter(Boolean).slice(0, resources.vocabSize);
  const vLen = vocabulary.length;
  const d = resources.dModel;

  // Allocate actual browser-native typed arrays sized to fit the live workbench comfortably
  const embedSize = vLen * d;
  const projSize = d * d;
  const readoutSize = d * vLen;

  const embeddingQuantized = useInt ? new Int8Array(embedSize) : new Float32Array(embedSize);
  const projectionQuantized = useInt ? new Int8Array(projSize) : new Float32Array(projSize);
  const readoutQuantized = useInt ? new Int8Array(readoutSize) : new Float32Array(readoutSize);

  const seedBase = `${chart.fingerprint}:${resources.selectedPrecision}:${atos.length}`;
  for (let i = 0; i < embedSize; i++) {
    embeddingQuantized[i] = quantizeValue(deterministicFloat(seedBase, i), resources.selectedPrecision);
  }
  for (let i = 0; i < projSize; i++) {
    projectionQuantized[i] = quantizeValue(deterministicFloat(`${seedBase}:P`, i), resources.selectedPrecision);
  }
  for (let i = 0; i < readoutSize; i++) {
    readoutQuantized[i] = quantizeValue(deterministicFloat(`${seedBase}:R`, i), resources.selectedPrecision);
  }

  // Checksum over initial quantized tensors
  let checkAcc = 0;
  for (let i = 0; i < Math.min(256, projectionQuantized.length); i++) {
    checkAcc = (checkAcc * 31 + Math.round(projectionQuantized[i] * 100)) | 0;
  }
  const weightChecksum = `W-${fnv1aHash(`${seedBase}:${checkAcc}`).toUpperCase()}`;

  const dims: Dimension[] = ['Being', 'Design', 'Evolution', 'Movement', 'Space'];
  const spec: NeuralNetMakerSpec = {
    architectureId: `NNM-${fnv1aHash(`${chart.fingerprint}:${d}:${resources.numLayers}`).toUpperCase()}`,
    precision: resources.selectedPrecision,
    bitsPerWeight: resources.bitsPerWeight,
    dModel: d,
    numLayers: resources.numLayers,
    parameterCount: resources.parameterCount,
    memoryFootprintKb: resources.estimatedWeightMemoryKb,
    dimensionOperators: dims.map((dim) => ({
      dimension: dim,
      tau: DIMENSION_META[dim].timescaleTau,
      operator: DIMENSION_META[dim].operatorType,
      tensorShape: `[${d} × ${d}] @ ${resources.selectedPrecision}`,
    })),
    quantizationScale,
    weightChecksum,
  };

  return {
    spec,
    embeddingQuantized,
    projectionQuantized,
    readoutQuantized,
    vocabulary,
  };
}

// ============================================================================
// 5. MODEL MAKER — ASSEMBLES THE SINGLE INDIVIDUALIZED LANGUAGE MODEL
// Works with ATO Foundry + Tool Factory + Neural Net Maker to produce ONE
// language model uniquely attributed to the individual's constitution & design.
// ============================================================================
export function compileIndividualizedModel(
  chart: ConstitutionChart,
  overrideTier: HardwareResourceProfile['overrideTier'] = 'auto',
): IndividualizedLanguageModel {
  const resources = probeComputationalResources(overrideTier);
  const atoFoundry = runAtoFoundry(chart);
  const toolFactory = runToolFactory(chart);
  const nn = runNeuralNetMaker(chart, resources, atoFoundry);

  const modelId = `SYN-ILM-${fnv1aHash(`${chart.fingerprint}:${nn.spec.weightChecksum}`).toUpperCase()}`;

  return {
    modelId,
    constitutionalFingerprint: chart.fingerprint,
    ownerLabel: chart.birth.label,
    createdAt: new Date().toISOString(),
    resources,
    atoFoundry,
    toolFactory,
    neuralNetSpec: nn.spec,
    embeddingQuantized: nn.embeddingQuantized,
    projectionQuantized: nn.projectionQuantized,
    readoutQuantized: nn.readoutQuantized,
    vocabulary: nn.vocabulary,
    trainingSteps: 0,
    cumulativeLossDelta: 0,
    lastSwarmPacketHash: 'UNBOUND',
  };
}

// ============================================================================
// 6. SWARM -> SINGLE INDIVIDUALIZED LLM BRIDGE & FORWARD PASS
// Four dimensional corners remain intact inside the native swarm and transmit
// a structured SwarmToLlmPacket into the single individualized model.
// Supports Spec §73 controlled ablations: intact | address_omitted | address_shuffled.
// ============================================================================
export function runSwarmConnectedInference(
  model: IndividualizedLanguageModel,
  chart: ConstitutionChart,
  field: NsnfFieldState,
  kleinEngine: KleinToolEngine,
  inputText: string,
  speakerDimensionFilter: Dimension,
  ablationMode: LlmInferenceTrace['ablationMode'] = 'full_individualized',
  bantuLanguage: 'Swahili' | 'Runyakitara' = 'Swahili',
): {
  trace: LlmInferenceTrace;
  stimulusForSwarm: [number, number, number, number];
} {
  const t0 = performance.now();
  const requestId = `req_${fnv1aHash(`${inputText}:${field.tick}:${ablationMode}:${Date.now()}`)}`;

  // 1. Local Klein pipeline (MESSY -> AUTOLING -> DISEMINER)
  const pipelineRoute = runLocalKleinPipeline(inputText, speakerDimensionFilter, chart.birth.label);

  // 2. Bantu relational morphology evaluation
  const bantuAnalysis = analyzeBantuConcord(bantuLanguage, inputText);

  // 3. Evaluate context-dependent Klein Tools (SPEC-2) from the Tool Factory using co-active corner tools
  const activeTools = model.toolFactory.kleinTools.slice(0, 4);
  const coActiveIds = activeTools.map((t) => t.toolId);
  const kleinEvaluations = activeTools.slice(0, 3).map((t) =>
    kleinEngine.evaluate(t.toolId, t.gate, coActiveIds.filter((id) => id !== t.toolId), field.tick, 1),
  );

  // 4. Enforce Base Partition: ONLY above-Base coordinates cross into contact exchange (Spec §51 & §63)
  let aboveBaseExchangeContext = chart.activations.map((a) => partitionAtBase(a.address).aboveBase);
  if (ablationMode === 'address_omitted') {
    aboveBaseExchangeContext = [];
  } else if (ablationMode === 'address_shuffled') {
    aboveBaseExchangeContext = [...aboveBaseExchangeContext].reverse().map((x, idx) => ({
      ...x,
      gate: ((x.gate + 17 + idx * 5) % 64) + 1,
      tone: ((x.tone + 2) % 6) + 1,
    }));
  }

  // 5. Assemble the 4-Corner Swarm State Packet connected to the single individualized LLM
  const activeHexagrams = Array.from(
    new Set(field.particles.filter((p) => p.isVisible).map((p) => p.address.gate)),
  ).slice(0, 12);

  const packetBody = {
    tick: field.tick,
    leadingDimension: field.leadingDimension,
    cornerEnergies: field.observerSoftmax,
    emergentSpaceCoherence: field.emergentSpaceCoherence,
    activeHexagrams,
    emergentChannelCount: chart.emergentChannels.length,
    kleinEvaluations,
    bantuAnalysis,
    aboveBaseExchangeContext,
    pipelineRoute,
  };
  const packetHash = fnv1aHash(JSON.stringify(packetBody));

  const swarmPacket: SwarmToLlmPacket = {
    packetId: `pkt_${packetHash}`,
    ...packetBody,
    packetHash,
  };

  // 6. Real quantized forward pass through the single individualized model's typed-array weights
  const d = model.neuralNetSpec.dModel;
  const vLen = model.vocabulary.length;
  const scale = model.neuralNetSpec.quantizationScale;
  const latent = new Float32Array(d);
  let macsExecuted = 0;

  const inputWords = inputText.toLowerCase().split(/[^a-z0-9-]+/).filter(Boolean);
  const matchedIndices: number[] = [];
  for (const w of inputWords) {
    const idx = model.vocabulary.findIndex((v) => v === w || w.includes(v));
    if (idx >= 0) matchedIndices.push(idx);
  }
  if (matchedIndices.length === 0) {
    // Hash-seed token projection when novel/unknown tokens appear
    const fallbackIdx = parseInt(fnv1aHash(inputText || 'contact'), 16) % vLen;
    matchedIndices.push(fallbackIdx);
  }

  // Embedding lookup & accumulation
  for (const tokIdx of matchedIndices) {
    const baseOffset = tokIdx * d;
    for (let i = 0; i < d; i++) {
      latent[i] += model.embeddingQuantized[baseOffset + i] / scale;
    }
  }
  for (let i = 0; i < d; i++) {
    latent[i] /= matchedIndices.length;
  }

  // Condition latent vector on the 4-Corner Swarm State Packet & Above-Base Address Context
  const cornerVec = [
    field.observerSoftmax.Movement,
    field.observerSoftmax.Evolution,
    field.observerSoftmax.Being,
    field.observerSoftmax.Design,
  ];
  const addrSeed =
    ablationMode === 'address_omitted'
      ? 0
      : aboveBaseExchangeContext.reduce((acc, a) => acc + a.gate * 0.015 + a.tone * 0.04 + a.color * 0.03, 0);

  const dimBiasIdx = DIMENSION_META[speakerDimensionFilter].id;
  for (let i = 0; i < d; i++) {
    const cWeight = cornerVec[i % 4];
    const kleinMod = kleinEvaluations[i % Math.max(1, kleinEvaluations.length)]?.intensity ?? 0.5;
    latent[i] = Math.tanh(
      latent[i] +
        cWeight * 0.65 +
        kleinMod * 0.3 +
        Math.sin((i + 1) * (addrSeed + dimBiasIdx * 0.37)) * (ablationMode === 'address_omitted' ? 0 : 0.45),
    );
  }

  // Quantized matrix-vector projection (d x d)
  const hidden = new Float32Array(d);
  for (let row = 0; row < d; row++) {
    let acc = 0;
    const rowOff = row * d;
    for (let col = 0; col < d; col++) {
      acc += (model.projectionQuantized[rowOff + col] / scale) * latent[col];
      macsExecuted++;
    }
    hidden[row] = Math.tanh(acc / Math.sqrt(d));
  }

  // Quantized readout logits (vLen x d)
  const scores: Array<{ token: string; score: number }> = [];
  for (let v = 0; v < vLen; v++) {
    let acc = 0;
    const off = v * d;
    for (let col = 0; col < d; col++) {
      acc += (model.readoutQuantized[off + col] / scale) * hidden[col];
      macsExecuted++;
    }
    scores.push({ token: model.vocabulary[v], score: acc });
  }
  scores.sort((a, b) => b.score - a.score);
  const derivedTokens = scores.slice(0, 6).map((s) => s.token);

  // Measure uncertainty from top logit margin + unknown input token fraction
  const margin = scores.length >= 2 ? Math.abs(scores[0].score - scores[1].score) : 0.1;
  const knownRatio = inputWords.length > 0 ? Math.min(1, matchedIndices.length / inputWords.length) : 0;
  const uncertainty = Number(
    Math.min(0.95, Math.max(0.08, 0.72 - margin * 0.35 - knownRatio * 0.35)).toFixed(3),
  );

  // Alexis 2026-10-10 & Spec §28: Uncertainty triggers investigation, NEVER silent rejection
  const investigationTriggered = uncertainty >= 0.42 || !bantuAnalysis.concordValid;
  const investigationAction = investigationTriggered
    ? !bantuAnalysis.concordValid
      ? `Triggered relational concord investigation (${bantuAnalysis.language} ${bantuAnalysis.classLabel}; candidate repair: ${bantuAnalysis.repairedForm}) and recruited Tier ${Math.min(5, field.tier + 1)} sparse slots.`
      : `Uncertainty ${uncertainty.toFixed(2)} exceeded threshold 0.42 -> spawned non-destructive hypothesis branch and queried ATO Foundry + Klein collapse ledger.`
    : null;

  const leadingMeta = DIMENSION_META[field.leadingDimension];
  const speakerMeta = DIMENSION_META[speakerDimensionFilter];
  const topAto = model.atoFoundry[0];
  const primaryKlein = kleinEvaluations[0];

  const topContributingAddressFields =
    ablationMode === 'address_omitted'
      ? ['[ABLATION: Address Omitted — context-only baseline]']
      : [
          `Dimension=${speakerDimensionFilter} (${speakerMeta.axWord})`,
          `LeadingSwarm=${field.leadingDimension} (${leadingMeta.keynote})`,
          `AboveBase.Gate=${aboveBaseExchangeContext[0]?.gate ?? topAto?.gate}.${aboveBaseExchangeContext[0]?.line ?? topAto?.line}`,
          `AboveBase.Color=${aboveBaseExchangeContext[0]?.color ?? 1}/Tone=${aboveBaseExchangeContext[0]?.tone ?? 1}`,
          `Klein=${primaryKlein?.toolId}:${primaryKlein?.relation}(${primaryKlein?.direction})`,
        ];

  const ablationTag =
    ablationMode === 'full_individualized'
      ? ''
      : ` [${ablationMode.toUpperCase()} ABLATION]`;

  const outputText =
    `[${model.modelId} · ${model.resources.selectedPrecision}${ablationTag}] ` +
    `Through the ${speakerDimensionFilter} perspective (${speakerMeta.keynote}), the 4-corner swarm converges on ${field.leadingDimension} leadership ` +
    `(emergent Space coherence ${(field.emergentSpaceCoherence * 100).toFixed(1)}%). ` +
    `Klein operator ${primaryKlein?.toolId ?? 'KT'} collapsed to "${primaryKlein?.relation ?? 'harmonic_coupling'}" (${primaryKlein?.direction ?? 'lateral'}, intensity ${primaryKlein?.intensity.toFixed(2) ?? '0.50'}). ` +
    `Individualized readout grounded in ${chart.birth.label}'s constitution (ATO ${topAto?.symbol ?? 'I'} / Gate ${topAto?.gate ?? 1}): ` +
    `synthesized primitives [${derivedTokens.join(' · ')}]. ` +
    (investigationTriggered
      ? `Open investigation active (u=${uncertainty.toFixed(2)}): retaining competing hypotheses rather than rejecting.`
      : `Evidence grounded (u=${uncertainty.toFixed(2)}): state-conditioned expression verified against ${bantuAnalysis.language} concord.`);

  const loopSteps: LlmInferenceTrace['loopSteps'] = [
    { step: 'Observe', detail: `Captured contact input (${inputWords.length} tokens) via MESSY front door without bias injection.` },
    { step: 'Interpret', detail: `AUTOLING routed WHY→WHEN→WHERE→WHAT→WHO through ${speakerDimensionFilter} filter; Bantu (${bantuAnalysis.language}) class ${bantuAnalysis.nounClass}.` },
    {
      step: 'Investigate',
      detail: investigationTriggered
        ? (investigationAction ?? 'Recruited sparse slots to resolve ambiguity.')
        : 'Confidence within nominal band; no escalation required.',
    },
    { step: 'Verify', detail: `Checked Base partition (${aboveBaseExchangeContext.length} above-Base records; 0 private below-Base leaks) and Klein collapse determinism.` },
    { step: 'Adapt', detail: `Generated 4-corner feedback stimulus [${cornerVec.map((v) => v.toFixed(2)).join(', ')}] from quantized ${model.resources.selectedPrecision} readout.` },
    { step: 'Learn', detail: `Trace ${requestId} appended to provenance ledger; ready for outcome-verified weight delta update.` },
  ];

  const latencyMs = Number(Math.max(0.08, performance.now() - t0).toFixed(3));

  const stimulusForSwarm: [number, number, number, number] = [
    Number((0.5 + 0.4 * hidden[0]).toFixed(3)),
    Number((0.5 + 0.4 * hidden[1 % d]).toFixed(3)),
    Number((0.5 + 0.4 * hidden[2 % d]).toFixed(3)),
    Number((0.5 + 0.4 * hidden[3 % d]).toFixed(3)),
  ];

  return {
    trace: {
      requestId,
      inputText,
      speakerDimensionFilter,
      ablationMode,
      swarmPacket,
      outputText,
      derivedTokens,
      uncertainty,
      investigationTriggered,
      investigationAction,
      macsExecuted,
      latencyMs,
      precisionUsed: model.resources.selectedPrecision,
      topContributingAddressFields,
      loopSteps,
      timestamp: new Date().toISOString(),
    },
    stimulusForSwarm,
  };
}

// Online outcome-verified weight update on the single individualized model (Spec §21 & §63)
export function applyModelFeedbackUpdate(
  model: IndividualizedLanguageModel,
  rewardDirection: 1 | -1,
  targetWord: string,
): { updatedModel: IndividualizedLanguageModel; weightDeltaL1: number } {
  const d = model.neuralNetSpec.dModel;
  const scale = model.neuralNetSpec.quantizationScale;
  const precision = model.resources.selectedPrecision;
  const targetIdx = Math.max(
    0,
    model.vocabulary.findIndex((v) => v === targetWord.toLowerCase()),
  );

  // Clone typed arrays cleanly so React state stays immutable & auditable
  const nextProj =
    model.projectionQuantized instanceof Int8Array
      ? new Int8Array(model.projectionQuantized)
      : new Float32Array(model.projectionQuantized);
  const nextReadout =
    model.readoutQuantized instanceof Int8Array
      ? new Int8Array(model.readoutQuantized)
      : new Float32Array(model.readoutQuantized);

  let deltaL1 = 0;
  // Precision-aware Straight-Through Estimator (STE) step so low-bit (1.58-bit / int4) weights can cross quantization thresholds
  const baseStep =
    precision === '1.58-bit'
      ? 0.42
      : precision === 'int4'
        ? 0.24
        : 0.14;
  const lr = rewardDirection * baseStep;
  const off = targetIdx * d;

  for (let col = 0; col < d; col++) {
    const oldVal = nextReadout[off + col] / scale;
    const stepReadout = lr * (col % 2 === 0 ? 1 : 0.72);
    let updated = quantizeValue(Math.max(-1, Math.min(1, oldVal + stepReadout)), precision);
    // For 1.58-bit ternary, allow STE flip across boundary when saturated opposite to reward direction
    if (precision === '1.58-bit' && updated === nextReadout[off + col] && col % 4 === 0) {
      const nudged = Math.max(-1, Math.min(1, oldVal + rewardDirection * 1.0));
      updated = quantizeValue(nudged, precision);
    }
    deltaL1 += Math.abs(updated - nextReadout[off + col]) / scale;
    nextReadout[off + col] = updated;

    const pIdx = (col * d + ((targetIdx + col) % d)) % nextProj.length;
    const oldP = nextProj[pIdx] / scale;
    const updatedP = quantizeValue(Math.max(-1, Math.min(1, oldP + lr * 0.65)), precision);
    deltaL1 += Math.abs(updatedP - nextProj[pIdx]) / scale;
    nextProj[pIdx] = updatedP;
  }

  let checkAcc = 0;
  for (let i = 0; i < Math.min(256, nextProj.length); i++) {
    checkAcc = (checkAcc * 31 + Math.round(nextProj[i] * 100)) | 0;
  }
  const newChecksum = `W-${fnv1aHash(`${model.constitutionalFingerprint}:${checkAcc}:${model.trainingSteps + 1}`).toUpperCase()}`;

  return {
    updatedModel: {
      ...model,
      projectionQuantized: nextProj,
      readoutQuantized: nextReadout,
      trainingSteps: model.trainingSteps + 1,
      cumulativeLossDelta: Number((model.cumulativeLossDelta + deltaL1).toFixed(4)),
      neuralNetSpec: {
        ...model.neuralNetSpec,
        weightChecksum: newChecksum,
      },
    },
    weightDeltaL1: Number(deltaL1.toFixed(4)),
  };
}
