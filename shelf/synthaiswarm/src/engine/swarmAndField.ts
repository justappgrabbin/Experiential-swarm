import {
  ConstitutionChart,
  CornerDimension,
  DiamondConnectorState,
  Dimension,
  EmergentCenterState,
  NsnfFieldState,
  OntologicalAddress,
  SwarmBondEdge,
  SwarmPack321,
  SwarmParticle,
  TrainableNeuralCell,
} from '../types/synthia';
import { deriveArcVisualAndAcoustic, fnv1aHash } from './address';
import {
  DIMENSION_META,
  GATE_BY_NUMBER,
  MESH_CENTER_FREQUENCY_PRIORS,
} from './gates64';

// ============================================================================
// BHANTUGH 10-Layer Functional Primitives
// ============================================================================

const ASCII_OPCODE_TABLE: Record<string, string> = {
  A: 'Attract',
  B: 'Branch',
  F: 'Flock',
  M: 'Morph',
  O: 'Orbit',
  R: 'Repel',
  S: 'Spiral',
};

const NATO_PHONETIC: Record<string, string> = {
  A: 'Alpha', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot',
  G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima',
  M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo',
  S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray',
  Y: 'Yankee', Z: 'Zulu',
};

const UNICODE_PRIMITIVES = ['■', '▲', '●', '─', '└', '┼', '├', '→', '↗', '↘', '↔', '◈'];

export function computeGematria(text: string): { value: number; digitalRoot: number } {
  const upper = text.toUpperCase();
  let sum = 0;
  for (let i = 0; i < upper.length; i++) {
    const code = upper.charCodeAt(i);
    if (code >= 65 && code <= 90) {
      sum += code - 64;
    }
  }
  const value = sum || 1;
  let root = value;
  while (root > 9) {
    let next = 0;
    while (root > 0) {
      next += root % 10;
      root = Math.floor(root / 10);
    }
    root = next;
  }
  return { value, digitalRoot: root };
}

export function encodeNatoSequence(word: string): string {
  return word
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('')
    .map((ch) => NATO_PHONETIC[ch] ?? ch)
    .join(' – ');
}

// ============================================================================
// Swarm 3-2-1 Packs (Alexis addition 2026-10-10)
// Six in a pack (3, 2, 1); three 2-bit packs compose one 6-bit hexagram;
// swarm pieces build 2-bit, 4-bit, and 8-bit values.
// ============================================================================
export function assemblePack321(packId: string, hexagram6Bit: number, dimIndex: number): SwarmPack321 {
  const h6 = hexagram6Bit & 0x3f;
  const p3 = h6 & 0x03; // 2-bit piece (lines 1-2)
  const p2 = (h6 >> 2) & 0x03; // 2-bit piece (lines 3-4)
  const p1 = (h6 >> 4) & 0x03; // 2-bit piece (lines 5-6)
  const width4Bit = h6 & 0x0f;
  const width8Bit = ((dimIndex & 0x03) << 6) | h6;
  return {
    packId,
    p3,
    p2,
    p1,
    hexagram6Bit: (p1 << 4) | (p2 << 2) | p3,
    width4Bit,
    width8Bit,
  };
}

// ============================================================================
// Resonance & Opposite-Trigram Harmony (BHANTUGH §19 & §20)
// ============================================================================
export function isHarmonic6(a: number, b: number): boolean {
  return a === b || Math.abs(a - b) === 3;
}

export function isHarmonicBase(a: number, b: number): boolean {
  return a === b || a + b === 6;
}

export function evaluateSwarmBond(agentA: OntologicalAddress, agentB: OntologicalAddress): {
  beneficial: boolean;
  connectionCount: number;
  isVisible: boolean;
  unlockedLevel: number;
  sharedReasons: string[];
} {
  let validConnections = 0;
  const sharedReasons: string[] = [];

  if (agentA.dimension === agentB.dimension) {
    validConnections++;
    sharedReasons.push(`Dim:${agentA.dimension}`);
  }
  if (isHarmonic6(agentA.line, agentB.line)) {
    validConnections++;
    sharedReasons.push(
      agentA.line === agentB.line ? `Line=${agentA.line}` : `Line(${agentA.line}↔${agentB.line})`,
    );
  }
  if (isHarmonic6(agentA.color, agentB.color)) {
    validConnections++;
    sharedReasons.push(
      agentA.color === agentB.color ? `Color=${agentA.color}` : `Color(${agentA.color}↔${agentB.color})`,
    );
  }
  if (isHarmonic6(agentA.tone, agentB.tone)) {
    validConnections++;
    sharedReasons.push(
      agentA.tone === agentB.tone ? `Tone=${agentA.tone}` : `Tone(${agentA.tone}↔${agentB.tone})`,
    );
  }
  if (isHarmonicBase(agentA.base, agentB.base)) {
    validConnections++;
    sharedReasons.push(
      agentA.base === agentB.base ? `Base=${agentA.base}` : `Base(${agentA.base}↔${agentB.base})`,
    );
  }

  return {
    beneficial: validConnections > 0,
    connectionCount: validConnections,
    isVisible: validConnections >= 3,
    unlockedLevel: Math.min(5, validConnections),
    sharedReasons,
  };
}

// ============================================================================
// Four-Corner Diamond Geometry (Locked Spec §3.1)
// Top-left: Evolution (Mind) | Top-right: Design (Ego)
// Bottom-left: Being (Body)  | Bottom-right: Movement (Individuality)
// Center: Emergent Space (Personality — never a fifth independent corner)
// ============================================================================
export const CORNER_COORDS: Record<CornerDimension, { x: number; y: number }> = {
  Evolution: { x: 140, y: 110 },
  Design: { x: 460, y: 110 },
  Being: { x: 140, y: 310 },
  Movement: { x: 460, y: 310 },
};

const DIAMOND_EDGE_SPECS: Array<{
  id: string;
  cornerA: CornerDimension;
  cornerB: CornerDimension;
  referencePhysicsPrior: string;
  referenceHumanPrior: string;
}> = [
  { id: 'edge_evo_des', cornerA: 'Evolution', cornerB: 'Design', referencePhysicsPrior: 'Speed', referenceHumanPrior: 'Civilisation' },
  { id: 'edge_bei_mov', cornerA: 'Being', cornerB: 'Movement', referencePhysicsPrior: 'Force', referenceHumanPrior: 'Friction' },
  { id: 'edge_evo_bei', cornerA: 'Evolution', cornerB: 'Being', referencePhysicsPrior: 'Material', referenceHumanPrior: 'Humanity' },
  { id: 'edge_des_mov', cornerA: 'Design', cornerB: 'Movement', referencePhysicsPrior: 'Position', referenceHumanPrior: 'Earth' },
];

// ============================================================================
// Sparse Activation Tier Budgets (Spec §6)
// ============================================================================
export const TIER_BUDGETS: Record<
  1 | 2 | 3 | 4 | 5,
  { maxActiveSlots: number; messageRounds: number; label: string }
> = {
  1: { maxActiveSlots: 12, messageRounds: 1, label: 'Tier 1 — Baseline Sparse' },
  2: { maxActiveSlots: 28, messageRounds: 2, label: 'Tier 2 — Local Neighborhood' },
  3: { maxActiveSlots: 52, messageRounds: 3, label: 'Tier 3 — Cross-Corner Mesh' },
  4: { maxActiveSlots: 96, messageRounds: 4, label: 'Tier 4 — Deep Investigation' },
  5: { maxActiveSlots: 160, messageRounds: 5, label: 'Tier 5 — Influx Escalation' },
};

// ============================================================================
// Trainable Neural Component Interface (Spec §7: initialize, forward, update, snapshot, restore)
// ============================================================================
export function initializeNeuralCell(
  dimension: Dimension,
  gate: number,
  seedHash: string,
): TrainableNeuralCell {
  const meta = DIMENSION_META[dimension];
  const h = parseInt(fnv1aHash(`${seedHash}:${dimension}:${gate}`), 16);
  const w = [0, 1, 2, 3].map((i) => {
    const byte = (h >>> (i * 8)) & 0xff;
    return Number((((byte / 255) - 0.5) * 0.9).toFixed(4));
  });
  return {
    id: `cell_${dimension.slice(0, 3).toLowerCase()}_${gate}`,
    dimension,
    gate,
    operatorType: meta.operatorType,
    timescaleTau: meta.timescaleTau,
    weightsIn: w,
    bias: Number((((((h >>> 4) & 0x3f) / 63) - 0.5) * 0.25).toFixed(4)),
    recurrentState: 0,
    lastOutput: 0,
    updateCount: 0,
    cumulativeDelta: 0,
  };
}

export function forwardNeuralCell(
  cell: TrainableNeuralCell,
  inputs: [number, number, number, number],
  dt = 0.2,
): { nextCell: TrainableNeuralCell; output: number; macs: number } {
  let dot = cell.bias;
  for (let i = 0; i < 4; i++) {
    dot += cell.weightsIn[i] * inputs[i];
  }
  const nonlin = Math.tanh(dot + 0.35 * cell.recurrentState);
  // Coupled 5D state differential equation discretization: tau * dx/dt = -x + F(...)
  const alpha = Math.min(1, dt / Math.max(0.1, cell.timescaleTau));
  const nextState = (1 - alpha) * cell.recurrentState + alpha * nonlin;
  const output = Number((0.5 + 0.5 * Math.tanh(nextState)).toFixed(5));
  return {
    nextCell: {
      ...cell,
      recurrentState: Number(nextState.toFixed(5)),
      lastOutput: output,
    },
    output,
    macs: 6,
  };
}

export function updateNeuralCell(
  cell: TrainableNeuralCell,
  inputs: [number, number, number, number],
  target: number,
  lr = 0.08,
): TrainableNeuralCell {
  const err = target - cell.lastOutput;
  let deltaNorm = 0;
  const nextW = cell.weightsIn.map((w, i) => {
    const dw = lr * err * inputs[i];
    deltaNorm += Math.abs(dw);
    return Number((w + dw).toFixed(5));
  });
  const db = lr * err * 0.5;
  deltaNorm += Math.abs(db);
  return {
    ...cell,
    weightsIn: nextW,
    bias: Number((cell.bias + db).toFixed(5)),
    updateCount: cell.updateCount + 1,
    cumulativeDelta: Number((cell.cumulativeDelta + deltaNorm).toFixed(5)),
  };
}

// ============================================================================
// Initialize 4-Corner Native Swarm + 5x64 NSNF from User Constitution Chart
// ============================================================================
function setMaskBit(mask: [number, number], slot0To63: number): [number, number] {
  const s = slot0To63 & 63;
  if (s < 32) {
    return [(mask[0] | (1 << s)) >>> 0, mask[1]];
  }
  return [mask[0], (mask[1] | (1 << (s - 32))) >>> 0];
}

export function countMaskBits(mask: [number, number]): number {
  let c = 0;
  for (const part of mask) {
    let x = part >>> 0;
    while (x > 0) {
      c += x & 1;
      x >>>= 1;
    }
  }
  return c;
}

export function isMaskBitSet(mask: [number, number], slot0To63: number): boolean {
  const s = slot0To63 & 63;
  if (s < 32) return ((mask[0] >>> s) & 1) === 1;
  return ((mask[1] >>> (s - 32)) & 1) === 1;
}

// Live emergent 9-center readout via mesh-level frequency reference selection (Locked Spec §1.6)
// NEVER uses gate_id % 9 or static gate->center lookup.
export function computeEmergentCenters(particles: SwarmParticle[]): EmergentCenterState[] {
  return MESH_CENTER_FREQUENCY_PRIORS.map((prior) => {
    const matched = particles.filter(
      (p) => Math.abs(p.frequencyHz - prior.refFreqHz) <= prior.harmonicBandHz,
    );
    const matchedGates = Array.from(new Set(matched.map((p) => p.address.gate))).sort((a, b) => a - b);
    const meanAct =
      matched.length > 0
        ? matched.reduce((acc, p) => acc + p.activation, 0) / matched.length
        : 0;
    const meanFreqDist =
      matched.length > 0
        ? matched.reduce((acc, p) => acc + Math.abs(p.frequencyHz - prior.refFreqHz), 0) / matched.length
        : prior.harmonicBandHz;
    const coherence =
      matched.length > 0
        ? Number(Math.max(0.05, 1 - meanFreqDist / (prior.harmonicBandHz * 1.4)).toFixed(3))
        : 0;

    return {
      centerId: prior.id,
      name: prior.name,
      meshReferenceFreqHz: prior.refFreqHz,
      matchedGates,
      activation: Number(meanAct.toFixed(3)),
      coherence,
      selectionRule: 'mesh_frequency_prior_selection',
      provisionalNote:
        'Emergent via live arc-frequency proximity to mesh prior (Locked Spec §1.6; provisional until empirical calibration).',
    };
  });
}

// Compute the 4 emergent diamond edge-connectors by live intermingling (Locked Spec §0 & §3.1)
export function computeDiamondConnectors(
  particles: SwarmParticle[],
  tick: number,
): DiamondConnectorState[] {
  const relations = ['Flux Coupling', 'Structural Tension', 'Resonant Mediation', 'Phase Alignment'];

  return DIAMOND_EDGE_SPECS.map((spec) => {
    const pA = particles.filter((p) => p.corner === spec.cornerA);
    const pB = particles.filter((p) => p.corner === spec.cornerB);
    const eA = pA.reduce((s, p) => s + p.activation, 0) / Math.max(1, pA.length);
    const eB = pB.reduce((s, p) => s + p.activation, 0) / Math.max(1, pB.length);

    // Non-additive intermingling product + XOR signature
    const xorBits =
      (pA[0]?.pack.hexagram6Bit ?? 0) ^ (pB[0]?.pack.hexagram6Bit ?? 0) ^ (tick & 0x3f);
    const intermingledHash = fnv1aHash(`${spec.cornerA}:${spec.cornerB}:${xorBits}:${eA.toFixed(3)}:${eB.toFixed(3)}`);
    const intensity = Number(Math.min(0.99, Math.sqrt(eA * eB) * 1.15 + ((xorBits & 7) / 48)).toFixed(3));
    const rel = relations[parseInt(intermingledHash.slice(0, 2), 16) % relations.length];

    return {
      id: spec.id,
      cornerA: spec.cornerA,
      cornerB: spec.cornerB,
      computedIntensity: intensity,
      computedRelation: rel,
      intermingledHash,
      referencePhysicsPrior: spec.referencePhysicsPrior,
      referenceHumanPrior: spec.referenceHumanPrior,
      evidenceLabel: 'ENGINEERING HYPOTHESIS',
    };
  });
}

export function initializeNsnfField(chart: ConstitutionChart, tier: 1 | 2 | 3 | 4 | 5 = 3): NsnfFieldState {
  const corners: CornerDimension[] = ['Movement', 'Evolution', 'Being', 'Design'];
  const opcodeKeys = Object.keys(ASCII_OPCODE_TABLE);
  const particles: SwarmParticle[] = [];

  // Build 24 constitutional swarm particles distributed cleanly across the 4 corners (Swarm A PSO + Swarm B GA)
  const sourceAddresses = chart.planetaryAddresses.slice(0, 24);
  sourceAddresses.forEach((addr, idx) => {
    const corner = corners[idx % 4];
    const swarmType: SwarmParticle['swarmType'] = idx % 2 === 0 ? 'SwarmA_PSO' : 'SwarmB_GA';
    const gateSpec = GATE_BY_NUMBER[addr.gate] ?? GATE_BY_NUMBER[1];
    const dimIdx = DIMENSION_META[corner].id - 1;
    const pack = assemblePack321(`pk_${idx + 1}`, gateSpec.bits, dimIdx);
    const bitState32 =
      ((pack.width8Bit & 0xff) << 24) |
      ((addr.line & 0x07) << 20) |
      ((addr.color & 0x07) << 16) |
      ((addr.tone & 0x07) << 12) |
      ((addr.base & 0x07) << 8) |
      (addr.degree & 0xff);
    const hexHash = fnv1aHash(`${chart.fingerprint}:${idx}:${bitState32}`);
    const hexCode = `0x${hexHash.slice(0, 6).toUpperCase()}`;
    const opcode = opcodeKeys[parseInt(hexHash.slice(0, 2), 16) % opcodeKeys.length];
    const gem = computeGematria(`${gateSpec.name}${corner}`);
    const arcDerived = deriveArcVisualAndAcoustic(addr);

    const anchor = CORNER_COORDS[corner];
    const angle = (idx / 6) * Math.PI * 2;
    const radius = 34 + (idx % 3) * 14;

    particles.push({
      id: `p_${corner.slice(0, 3).toLowerCase()}_${idx + 1}`,
      swarmType,
      corner,
      address: { ...addr, dimension: corner },
      bitState32: bitState32 >>> 0,
      pack,
      hexCode,
      asciiOpcode: opcode,
      opcodeAction: ASCII_OPCODE_TABLE[opcode],
      natoCodeword: NATO_PHONETIC[opcode] ?? 'Alpha',
      unicodeGlyph: UNICODE_PRIMITIVES[(gateSpec.bits + idx) % UNICODE_PRIMITIVES.length],
      gematriaValue: gem.value,
      digitalRoot: gem.digitalRoot,
      x: Number((anchor.x + Math.cos(angle) * radius).toFixed(1)),
      y: Number((anchor.y + Math.sin(angle) * radius).toFixed(1)),
      vx: Number((Math.cos(angle + 1.2) * 1.4).toFixed(2)),
      vy: Number((Math.sin(angle + 1.2) * 1.4).toFixed(2)),
      activation: Number((0.45 + ((gateSpec.bits % 17) / 34)).toFixed(3)),
      connectionCount: 0,
      unlockedLevel: 1,
      isVisible: false,
      frequencyHz: arcDerived.frequencyHz,
      hueDeg: arcDerived.hueDeg,
    });
  });

  // Evaluate bonds via Resonance & Opposite-Trigram Harmony
  const bonds: SwarmBondEdge[] = [];
  const counts = new Map<string, number>();

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i];
      const b = particles[j];
      const evalRes = evaluateSwarmBond(a.address, b.address);
      if (evalRes.connectionCount >= 2) {
        counts.set(a.id, (counts.get(a.id) ?? 0) + (evalRes.isVisible ? 1 : 0));
        counts.set(b.id, (counts.get(b.id) ?? 0) + (evalRes.isVisible ? 1 : 0));
        bonds.push({
          id: `bond_${a.id}_${b.id}`,
          sourceId: a.id,
          targetId: b.id,
          sourceCorner: a.corner,
          targetCorner: b.corner,
          connectionCount: evalRes.connectionCount,
          isVisible: evalRes.isVisible,
          unlockedLevel: evalRes.unlockedLevel,
          sharedReasons: evalRes.sharedReasons,
          relation: evalRes.isVisible ? 'harmonic_mesh_edge' : 'latent_subthreshold_bond',
          provenanceId: `init_${chart.fingerprint}`,
        });
      }
    }
  }

  for (const p of particles) {
    const visDeg = counts.get(p.id) ?? 0;
    p.connectionCount = visDeg;
    p.unlockedLevel = Math.min(5, Math.max(1, visDeg));
    p.isVisible = visDeg >= 3;
  }

  // Initialize 5x64 masks & trainable cells for sparse budget
  const activationMasks: Record<Dimension, [number, number]> = {
    Movement: [0, 0],
    Evolution: [0, 0],
    Being: [0, 0],
    Design: [0, 0],
    Space: [0, 0],
  };

  const budget = TIER_BUDGETS[tier].maxActiveSlots;
  const cells: TrainableNeuralCell[] = [];
  const seenCells = new Set<string>();

  for (const p of particles) {
    if (cells.length < budget) {
      const key = `${p.corner}:${p.address.gate}`;
      if (!seenCells.has(key)) {
        seenCells.add(key);
        activationMasks[p.corner] = setMaskBit(activationMasks[p.corner], p.address.gate - 1);
        cells.push(initializeNeuralCell(p.corner, p.address.gate, chart.fingerprint));
      }
    }
  }
  // Emergent Space slots populated strictly from multi-corner visible bonds
  for (const b of bonds.filter((x) => x.isVisible && x.sourceCorner !== x.targetCorner).slice(0, 8)) {
    const src = particles.find((p) => p.id === b.sourceId);
    if (src && cells.length < budget) {
      const key = `Space:${src.address.gate}`;
      if (!seenCells.has(key)) {
        seenCells.add(key);
        activationMasks.Space = setMaskBit(activationMasks.Space, src.address.gate - 1);
        cells.push(initializeNeuralCell('Space', src.address.gate, chart.fingerprint));
      }
    }
  }

  const dimensionHexCodes: Record<Dimension, number> = {
    Movement: chart.activations[3]?.gateBits ?? 0,
    Evolution: chart.activations[1]?.gateBits ?? 0,
    Being: chart.activations[0]?.gateBits ?? 0,
    Design: chart.activations[2]?.gateBits ?? 0,
    Space: chart.activations[4]?.gateBits ?? 0,
  };

  const activeSlotCount = (Object.keys(activationMasks) as Dimension[]).reduce(
    (sum, d) => sum + countMaskBits(activationMasks[d]),
    0,
  );

  const cornerEnergies = computeCornerSoftmax(particles);
  const leadingDimension = resolveLeadingDimension(cornerEnergies, bonds);

  return {
    tick: 1,
    tier,
    dimensionHexCodes,
    activationMasks,
    activeSlotCount,
    totalSlots: 320,
    leadingDimension,
    observerSoftmax: cornerEnergies,
    emergentSpaceCoherence: Number(
      Math.min(0.99, bonds.filter((b) => b.isVisible).length / Math.max(1, bonds.length)).toFixed(3),
    ),
    selfOtherDifferentiation: 0.42,
    diamondConnectors: computeDiamondConnectors(particles, 1),
    emergentCenters: computeEmergentCenters(particles),
    particles,
    bonds,
    cells,
    lastMacs: cells.length * 6,
    lastLatencyMs: 0.4,
  };
}

function computeCornerSoftmax(particles: SwarmParticle[]): Record<CornerDimension, number> {
  const corners: CornerDimension[] = ['Movement', 'Evolution', 'Being', 'Design'];
  const raw: Record<CornerDimension, number> = {
    Movement: 0,
    Evolution: 0,
    Being: 0,
    Design: 0,
  };
  for (const c of corners) {
    const list = particles.filter((p) => p.corner === c);
    const mean = list.reduce((s, p) => s + p.activation, 0) / Math.max(1, list.length);
    raw[c] = Math.exp(mean * 2.2);
  }
  const total = raw.Movement + raw.Evolution + raw.Being + raw.Design;
  return {
    Movement: Number((raw.Movement / total).toFixed(4)),
    Evolution: Number((raw.Evolution / total).toFixed(4)),
    Being: Number((raw.Being / total).toFixed(4)),
    Design: Number((raw.Design / total).toFixed(4)),
  };
}

function resolveLeadingDimension(
  softmax: Record<CornerDimension, number>,
  bonds: SwarmBondEdge[],
): Dimension {
  const crossCornerVisible = bonds.filter((b) => b.isVisible && b.sourceCorner !== b.targetCorner).length;
  const maxCorner = (Object.entries(softmax) as [CornerDimension, number][]).sort((a, b) => b[1] - a[1])[0];
  if (crossCornerVisible > 18 && maxCorner[1] < 0.28) {
    return 'Space';
  }
  return maxCorner[0];
}

// Step the 4-Corner Native Swarm + 5x64 NSNF (Micro -> Meso -> Macro execution contract, Spec §5)
export function stepNsnfField(
  state: NsnfFieldState,
  stimulusSignal: number[], // 4-dim stimulus vector from user contact or LLM feedback
  targetTier?: 1 | 2 | 3 | 4 | 5,
): NsnfFieldState {
  const t0 = performance.now();
  const tier = targetTier ?? state.tier;
  const nextTick = state.tick + 1;
  const budget = TIER_BUDGETS[tier];
  let totalMacs = 0;

  const s0 = stimulusSignal[0] ?? 0.5;
  const s1 = stimulusSignal[1] ?? 0.5;
  const s2 = stimulusSignal[2] ?? 0.5;
  const s3 = stimulusSignal[3] ?? 0.5;

  // 1. Update sparse trainable neural cells (Micro stage)
  const activeLimit = Math.min(state.cells.length, budget.maxActiveSlots);
  const nextCells = state.cells.map((cell, idx) => {
    if (idx >= activeLimit) return cell;
    let cur = cell;
    for (let r = 0; r < budget.messageRounds; r++) {
      const res = forwardNeuralCell(cur, [s0, s1, s2, s3], 0.18);
      cur = res.nextCell;
      totalMacs += res.macs;
    }
    return cur;
  });

  // 2. Update Dual-Swarm particles (Swarm A PSO bit-shift/XOR + Swarm B GA geometry/attractor)
  const nextParticles: SwarmParticle[] = state.particles.map((p, idx) => {
    const cornerAnchor = CORNER_COORDS[p.corner];
    const centerPoint = { x: 300, y: 210 };
    const matchedCell = nextCells.find((c) => c.dimension === p.corner && c.gate === p.address.gate);
    const cellSignal = matchedCell?.lastOutput ?? p.activation;

    // Bit-shift / XOR locomotion on Swarm A, geometric attraction toward diamond center when visible on Swarm B
    const shiftedBitState =
      p.swarmType === 'SwarmA_PSO'
        ? (((p.bitState32 << 1) | (p.bitState32 >>> 31)) ^ ((nextTick * 2654435761) >>> 0)) >>> 0
        : (p.bitState32 ^ ((Math.round(cellSignal * 255) & 0xff) << 8)) >>> 0;

    const pullCenter = p.isVisible ? 0.045 : 0.015;
    const pullCorner = 0.06;
    const swirlAngle = (nextTick * 0.25 + idx * 0.7) % (Math.PI * 2);
    const nx =
      p.x +
      (cornerAnchor.x - p.x) * pullCorner +
      (centerPoint.x - p.x) * pullCenter * cellSignal +
      Math.cos(swirlAngle) * (2.6 + s0 * 3);
    const ny =
      p.y +
      (cornerAnchor.y - p.y) * pullCorner +
      (centerPoint.y - p.y) * pullCenter * cellSignal +
      Math.sin(swirlAngle) * (2.6 + s1 * 3);

    const clampedX = Number(Math.max(44, Math.min(556, nx)).toFixed(1));
    const clampedY = Number(Math.max(40, Math.min(380, ny)).toFixed(1));
    const nextActivation = Number(
      Math.min(0.99, Math.max(0.08, p.activation * 0.65 + cellSignal * 0.35)).toFixed(3),
    );

    const nextHex = `0x${fnv1aHash(`${shiftedBitState}:${nextTick}`).slice(0, 6).toUpperCase()}`;

    return {
      ...p,
      bitState32: shiftedBitState,
      hexCode: nextHex,
      x: clampedX,
      y: clampedY,
      vx: Number((clampedX - p.x).toFixed(2)),
      vy: Number((clampedY - p.y).toFixed(2)),
      activation: nextActivation,
    };
  });

  // 3. Meso stage: emergent 9 centers via mesh-level frequency priors + 4 diamond connectors
  const emergentCenters = computeEmergentCenters(nextParticles);
  const diamondConnectors = computeDiamondConnectors(nextParticles, nextTick);

  // 4. Macro stage: D5 observer softmax + Space coherence + self/other differentiation
  const observerSoftmax = computeCornerSoftmax(nextParticles);
  const leadingDimension = resolveLeadingDimension(observerSoftmax, state.bonds);
  const avgConnector =
    diamondConnectors.reduce((s, d) => s + d.computedIntensity, 0) / diamondConnectors.length;
  const selfOtherDifferentiation = Number(
    Math.min(0.99, Math.max(0.05, Math.abs(s0 - s2) * 0.6 + avgConnector * 0.4)).toFixed(3),
  );
  const emergentSpaceCoherence = Number(
    Math.min(0.99, avgConnector * 0.72 + selfOtherDifferentiation * 0.28).toFixed(3),
  );

  // Recompute activation masks respecting sparse tier budget
  const activationMasks: Record<Dimension, [number, number]> = {
    Movement: [0, 0],
    Evolution: [0, 0],
    Being: [0, 0],
    Design: [0, 0],
    Space: [0, 0],
  };
  nextCells.slice(0, activeLimit).forEach((c) => {
    activationMasks[c.dimension] = setMaskBit(activationMasks[c.dimension], c.gate - 1);
  });

  const activeSlotCount = (Object.keys(activationMasks) as Dimension[]).reduce(
    (sum, d) => sum + countMaskBits(activationMasks[d]),
    0,
  );

  const latencyMs = Number(Math.max(0.05, performance.now() - t0).toFixed(3));

  return {
    ...state,
    tick: nextTick,
    tier,
    activationMasks,
    activeSlotCount,
    leadingDimension,
    observerSoftmax,
    emergentSpaceCoherence,
    selfOtherDifferentiation,
    diamondConnectors,
    emergentCenters,
    particles: nextParticles,
    cells: nextCells,
    lastMacs: totalMacs,
    lastLatencyMs: latencyMs,
  };
}
