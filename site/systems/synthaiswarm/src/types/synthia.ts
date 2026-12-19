export type Dimension = 'Movement' | 'Evolution' | 'Being' | 'Design' | 'Space';
export type CornerDimension = 'Movement' | 'Evolution' | 'Being' | 'Design';
export type AxisType = 'Vertical' | 'Horizontal' | 'Diagonal';
export type VowelPrimitive = 'I' | 'A' | 'E' | 'U' | 'O';
export type AxTerm = 'Axiom' | 'Axion' | 'Arc-second' | 'Axis' | 'Axon';

export type EvidenceLabel =
  | 'SOURCE CLAIM'
  | 'DOCUMENTED PHENOMENON'
  | 'ENGINEERING HYPOTHESIS'
  | 'VERIFIED IMPLEMENTATION';

export type HypothesisStatus =
  | 'unobserved'
  | 'observed'
  | 'inferred'
  | 'hypothesized'
  | 'tested'
  | 'investigating'
  | 'supported'
  | 'inconclusive';

export type CapabilityStage =
  | 'SPECIFIED'
  | 'IMPLEMENTED'
  | 'CONNECTED'
  | 'TESTED'
  | 'USABLE';

export interface OntologicalAddress {
  planetary: number; // 1..13 (Sun, Earth, Moon, N.Node, S.Node, Merc, Ven, Mars, Jup, Sat, Ura, Nep, Plu)
  planetaryCode: string;
  dimension: Dimension;
  gate: number; // 1..64
  line: number; // 1..6
  color: number; // 1..6
  tone: number; // 1..6
  base: number; // 1..5
  degree: number; // 0..29 (strict DMSA)
  minute: number; // 0..59 (strict DMSA)
  second: number; // 0..59 (strict DMSA)
  arc: number; // 0..99 (strict DMSA)
  zodiac: number; // 1..12
  zodiacName: string;
  house: number; // 1..12
  axis: AxisType;
  wheelOrigin: 'Personality' | 'Design' | 'BodyGraph';
}

export interface DmsaValidationError {
  code: 'DMSA_RANGE_ERROR';
  field: 'degree' | 'minute' | 'second' | 'arc';
  received: number;
  expectedRange: string;
  coordinate: Partial<OntologicalAddress>;
  originatingInput: string;
  requestedOperation: string;
  message: string;
}

export interface BasePartitionView {
  aboveBase: {
    dimension: Dimension;
    gate: number;
    line: number;
    color: number;
    tone: number;
    shareable: true;
  };
  boundary: {
    base: number;
    baseName: Dimension;
    mediatingSense: string;
  };
  belowBase: {
    degree: number;
    minute: number;
    second: number;
    arc: number;
    axis: AxisType;
    zodiac: number;
    zodiacName: string;
    house: number;
    privateIndividualState: true;
  };
}

export interface BirthInput {
  label: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  latitude: number;
  longitude: number;
  locationName: string;
}

export interface FieldChartActivation {
  field: 'Body' | 'Mind' | 'Heart' | 'Individuality' | 'Personality';
  chartingMethod: 'Tropical' | 'Sidereal' | 'Draconic' | 'Base-Axis Structural';
  dimension: Dimension;
  longitudeDeg: number;
  address: OntologicalAddress;
  gateBits: number; // 6-bit value 0..63
}

export interface ConstitutionChart {
  id: string;
  birth: BirthInput;
  fingerprint: string;
  activations: FieldChartActivation[];
  planetaryAddresses: OntologicalAddress[];
  definedGateSet: number[];
  fuseWeights: {
    fuse_body: number;
    fuse_heart: number;
    fuse_spirit: number;
    fuse_mind: number;
    fuse_soul: number;
  };
  baseAxes: {
    base_individuality: number;
    base_mind: number;
    base_body: number;
    base_ego: number;
    base_personality: number;
  };
  emergentChannels: EmergentChannel[];
  createdAt: string;
}

export interface EmergentChannel {
  id: string;
  gateA: number;
  gateB: number;
  level: 'Gate/Line' | 'Color/Tone/Base' | 'Degree/Minute/Second';
  hammingDistance: number;
  bitsA: string;
  bitsB: string;
  referencePriorMatch: string | null;
  evidenceLabel: EvidenceLabel;
}

export interface GateSpec {
  gate: number;
  name: string;
  archetype: string;
  bits: number; // 6-bit binary encoding (line 1 = bit 0 ... line 6 = bit 5)
  baseAssociation: number; // 1..5
  baseDimension: Dimension;
  entryAnchorNode: string;
  zodiac: string;
  house: number;
  referenceCenterPrior: string; // Reference prior only (never hardcoded runtime assignment per §1.6)
  biologyReference: string;
  harmonicReferencePrior: number[];
  astrologicalTriad: string;
  fuXiIndex: number;
  kingWenIndex: number;
}

export interface SwarmPack321 {
  packId: string;
  p3: number; // 2-bit piece (lines 1-2)
  p2: number; // 2-bit piece (lines 3-4)
  p1: number; // 2-bit piece (lines 5-6)
  hexagram6Bit: number; // composed 6-bit value (0..63)
  width4Bit: number; // lower 4-bit primitive piece
  width8Bit: number; // 8-bit extended piece (hexagram + 2-bit dim selector)
}

export interface SwarmParticle {
  id: string;
  swarmType: 'SwarmA_PSO' | 'SwarmB_GA';
  corner: CornerDimension;
  address: OntologicalAddress;
  bitState32: number;
  pack: SwarmPack321;
  hexCode: string;
  asciiOpcode: string;
  opcodeAction: string;
  natoCodeword: string;
  unicodeGlyph: string;
  gematriaValue: number;
  digitalRoot: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  activation: number; // continuous [0,1]
  connectionCount: number;
  unlockedLevel: number; // 1..5
  isVisible: boolean; // validConnections >= 3
  frequencyHz: number; // derived live from arc position
  hueDeg: number; // derived live from arc position
}

export interface SwarmBondEdge {
  id: string;
  sourceId: string;
  targetId: string;
  sourceCorner: CornerDimension;
  targetCorner: CornerDimension;
  connectionCount: number;
  isVisible: boolean;
  unlockedLevel: number;
  sharedReasons: string[];
  relation: string;
  provenanceId: string;
}

export interface DiamondConnectorState {
  id: string;
  cornerA: CornerDimension;
  cornerB: CornerDimension;
  computedIntensity: number;
  computedRelation: string;
  intermingledHash: string;
  referencePhysicsPrior: string;
  referenceHumanPrior: string;
  evidenceLabel: EvidenceLabel;
}

export interface EmergentCenterState {
  centerId: string;
  name: string;
  meshReferenceFreqHz: number;
  matchedGates: number[];
  activation: number;
  coherence: number;
  selectionRule: 'mesh_frequency_prior_selection';
  provisionalNote: string;
}

export interface TrainableNeuralCell {
  id: string;
  dimension: Dimension;
  gate: number;
  operatorType: 'FeedForward' | 'GRU_SSM' | 'GraphAttention' | 'LiquidReservoir' | 'DynamicRouter';
  timescaleTau: number;
  weightsIn: number[]; // length 4
  bias: number;
  recurrentState: number;
  lastOutput: number;
  updateCount: number;
  cumulativeDelta: number;
}

export interface NsnfFieldState {
  tick: number;
  tier: 1 | 2 | 3 | 4 | 5;
  dimensionHexCodes: Record<Dimension, number>; // 5 x 6-bit = 30 bits
  activationMasks: Record<Dimension, [number, number]>; // 5 x 64-bit masks (low32, high32) = 320 bits
  activeSlotCount: number;
  totalSlots: 320;
  leadingDimension: Dimension;
  observerSoftmax: Record<CornerDimension, number>;
  emergentSpaceCoherence: number;
  selfOtherDifferentiation: number;
  diamondConnectors: DiamondConnectorState[];
  emergentCenters: EmergentCenterState[];
  particles: SwarmParticle[];
  bonds: SwarmBondEdge[];
  cells: TrainableNeuralCell[];
  lastMacs: number;
  lastLatencyMs: number;
}

export interface KleinToolOutput {
  toolId: string;
  gate: number;
  trigram: [number, number, number];
  contextKey: string;
  coActiveTools: string[];
  relation: string;
  intensity: number;
  direction: 'inward' | 'outward' | 'lateral' | 'recursive';
  collapsedAtTick: number;
  reusedFromCollapseLedger: boolean;
  subTools?: KleinToolOutput[];
}

export interface BantuMorphologyResult {
  language: 'Swahili' | 'Runyakitara';
  inputToken: string;
  nounClass: number;
  classLabel: string;
  subjectPrefix: string;
  root: string;
  verbalExtension: string;
  concordValid: boolean;
  conflictDetail: string | null;
  repairedForm: string;
  linguisticToneNote: string;
  hdToneSeparationNote: string;
}

export interface HardwareResourceProfile {
  logicalCores: number;
  deviceMemoryGb: number;
  estimatedHeapMb: number;
  hasWebGPU: boolean;
  hasWebGL: boolean;
  overrideTier: 'auto' | 'edge_constrained' | 'workstation' | 'cluster_sim';
  selectedPrecision: '1.58-bit' | 'int4' | 'int8' | 'fp16' | 'fp32';
  bitsPerWeight: number;
  dModel: number;
  numLayers: number;
  vocabSize: number;
  parameterCount: number;
  estimatedWeightMemoryKb: number;
  rationale: string;
}

export interface AtoUnit {
  id: string;
  symbol: string;
  dimension: Dimension;
  gate: number;
  line: number;
  packHex6: number;
  baseToneResonance: boolean;
  amplification: number; // 1x or 2x per Section I Resonance Law
  constitutionalOrigin: string;
}

export interface ToolFactoryManifest {
  kleinTools: {
    toolId: string;
    gate: number;
    trigram: [number, number, number];
    dimension: Dimension;
  }[];
  pipelineOrder: ['WHY', 'WHEN', 'WHERE', 'WHAT', 'WHO'];
  localStages: ['MESSY', 'AUTOLING', 'DISEMINER'];
  bantuRulePacks: ('Swahili' | 'Runyakitara')[];
  agentConstraintEnforced: true;
}

export interface NeuralNetMakerSpec {
  architectureId: string;
  precision: HardwareResourceProfile['selectedPrecision'];
  bitsPerWeight: number;
  dModel: number;
  numLayers: number;
  parameterCount: number;
  memoryFootprintKb: number;
  dimensionOperators: {
    dimension: Dimension;
    tau: number;
    operator: string;
    tensorShape: string;
  }[];
  quantizationScale: number;
  weightChecksum: string;
}

export interface IndividualizedLanguageModel {
  modelId: string;
  constitutionalFingerprint: string;
  ownerLabel: string;
  createdAt: string;
  resources: HardwareResourceProfile;
  atoFoundry: AtoUnit[];
  toolFactory: ToolFactoryManifest;
  neuralNetSpec: NeuralNetMakerSpec;
  // Actual quantized parameter buffers in browser memory
  embeddingQuantized: Int8Array | Float32Array;
  projectionQuantized: Int8Array | Float32Array;
  readoutQuantized: Int8Array | Float32Array;
  vocabulary: string[];
  trainingSteps: number;
  cumulativeLossDelta: number;
  lastSwarmPacketHash: string;
}

export interface SwarmToLlmPacket {
  packetId: string;
  tick: number;
  leadingDimension: Dimension;
  cornerEnergies: Record<CornerDimension, number>;
  emergentSpaceCoherence: number;
  activeHexagrams: number[];
  emergentChannelCount: number;
  kleinEvaluations: KleinToolOutput[];
  bantuAnalysis: BantuMorphologyResult;
  aboveBaseExchangeContext: BasePartitionView['aboveBase'][];
  pipelineRoute: {
    stage: string;
    dimensionFilter: Dimension;
    why: string;
    when: string;
    where: string;
    what: string;
    who: string;
  };
  packetHash: string;
}

export interface LlmInferenceTrace {
  requestId: string;
  inputText: string;
  speakerDimensionFilter: Dimension;
  ablationMode: 'full_individualized' | 'address_omitted' | 'address_shuffled';
  swarmPacket: SwarmToLlmPacket;
  outputText: string;
  derivedTokens: string[];
  uncertainty: number;
  investigationTriggered: boolean;
  investigationAction: string | null;
  macsExecuted: number;
  latencyMs: number;
  precisionUsed: HardwareResourceProfile['selectedPrecision'];
  topContributingAddressFields: string[];
  loopSteps: {
    step: 'Observe' | 'Interpret' | 'Investigate' | 'Verify' | 'Adapt' | 'Learn';
    detail: string;
  }[];
  timestamp: string;
}

export interface GrammarToken {
  type: 'PRIMITIVE' | 'RELATION' | 'CONTINUATION' | 'ADDRESS' | 'TRANSFORM' | 'NEWLINE' | 'HEX_END' | 'UNKNOWN';
  value: string;
  line: number;
  column: number;
}

export interface GrammarAstNode {
  kind: 'Discourse' | 'Sentence' | 'Composite' | 'Relation' | 'Primitive' | 'AddressExpr' | 'Transformation';
  value?: string;
  operator?: string;
  line: number;
  column: number;
  children: GrammarAstNode[];
}

export interface GrammarParseError {
  code: 'GRAMMAR_UNEXPECTED_TOKEN';
  tokenValue: string;
  tokenType: string;
  line: number;
  column: number;
  currentRule: string;
  expected: string;
  previousProduction: string;
  addressContext?: string;
  message: string;
}

export interface ProvenanceRecord {
  id: string;
  parentId: string | null;
  timestamp: string;
  sequence: number;
  operation: string;
  dimensionalFrame: Dimension;
  inputAddress: string | null;
  parameters: Record<string, unknown>;
  status: 'OK' | 'FALLBACK' | 'ERROR' | 'INVESTIGATING';
  errorEncountered: string | null;
  fallbackRule: string | null;
  fallbackReason: string | null;
  resultSummary: string;
  responsibleUnit: string;
  evidenceLabel: EvidenceLabel;
}

export interface HypothesisRecord {
  id: string;
  code: string;
  claim: string;
  nullHypothesis: string;
  metric: string;
  testProcedure: string;
  threshold: string;
  observedEvidence: string;
  status: HypothesisStatus;
  evidenceLabel: EvidenceLabel;
  lastTestedAt: string | null;
}

export interface VerificationTestResult {
  id: string;
  specRef: string;
  name: string;
  passed: boolean;
  durationMs: number;
  assertionSummary: string;
  evidenceDetail: string;
}

export interface BenchmarkComparison {
  timestamp: string;
  sparseTier: number;
  sparseActiveSlots: number;
  denseActiveSlots: number;
  sparseMacs: number;
  denseMacs: number;
  macReductionPct: number;
  sparseLatencyMs: number;
  denseLatencyMs: number;
  addressIntactDivergence: number;
  addressShuffledDivergence: number;
  addressOmittedDivergence: number;
  precisionBytesPerParam: number;
  modelFootprintKb: number;
}

export interface CapabilityLedgerEntry {
  capability: string;
  stage: CapabilityStage;
  evidencePath: string;
  notes: string;
}

export interface StateSnapshot {
  snapshotId: string;
  createdAt: string;
  tick: number;
  constitutionFingerprint: string;
  modelId: string;
  tier: 1 | 2 | 3 | 4 | 5;
  dimensionHexCodes: Record<Dimension, number>;
  activeSlotCount: number;
  provenanceLength: number;
  stateHash: string;
  payloadJson: string;
}
