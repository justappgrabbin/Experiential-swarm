import { AxisType, Dimension, GateSpec } from '../types/synthia';

// Classical 5-Dimension Structural Map (Parts I & II + BHANTUGH)
export const DIMENSION_META: Record<
  Dimension,
  {
    id: number;
    micro: string;
    nature: string;
    chain: string[];
    keynote: string;
    vowel: 'I' | 'A' | 'E' | 'U' | 'O';
    axWord: string;
    fiveW_RulesAndSyntax: string;
    fiveW_LockedSpec: string;
    crystalAnchor: string;
    sequenceName: string;
    timescaleTau: number;
    operatorType: 'FeedForward' | 'GRU_SSM' | 'GraphAttention' | 'LiquidReservoir' | 'DynamicRouter';
    colorHex: string;
  }
> = {
  Movement: {
    id: 1,
    micro: 'Individuality',
    nature: 'Energy',
    chain: ['Movement', 'Energy', 'Creation', 'Seeing', 'Landscape', 'Environment'],
    keynote: 'I Define',
    vowel: 'I',
    axWord: 'Axiom',
    fiveW_RulesAndSyntax: 'WHEN',
    fiveW_LockedSpec: 'WHERE',
    crystalAnchor: 'Magnetic Monopole (Attractor / Channel)',
    sequenceName: 'Fu Xi (Binary)',
    timescaleTau: 1.8,
    operatorType: 'LiquidReservoir',
    colorHex: '#2563EB',
  },
  Evolution: {
    id: 2,
    micro: 'The Mind',
    nature: 'Gravity',
    chain: ['Evolution', 'Gravity', 'Memory', 'Taste', 'Love', 'Light'],
    keynote: 'I Remember',
    vowel: 'A',
    axWord: 'Axion',
    fiveW_RulesAndSyntax: 'WHAT',
    fiveW_LockedSpec: 'WHAT',
    crystalAnchor: 'Personality Crystal',
    sequenceName: 'Mawangdui (Matrix)',
    timescaleTau: 0.9,
    operatorType: 'GraphAttention',
    colorHex: '#0D9488',
  },
  Being: {
    id: 3,
    micro: 'The Body',
    nature: 'Matter',
    chain: ['Being', 'Matter', 'Touch', 'Sex', 'Survival'],
    keynote: 'I Am',
    vowel: 'E',
    axWord: 'Arc-second',
    fiveW_RulesAndSyntax: 'WHERE',
    fiveW_LockedSpec: 'WHEN',
    crystalAnchor: 'Design Crystal / The Atom',
    sequenceName: 'Eight Palaces / Taiji',
    timescaleTau: 0.25,
    operatorType: 'FeedForward',
    colorHex: '#B45309',
  },
  Design: {
    id: 4,
    micro: 'The Ego',
    nature: 'Structure',
    chain: ['Design', 'Structure', 'Progress', 'Smell', 'Life', 'Art'],
    keynote: 'I Design',
    vowel: 'U',
    axWord: 'Axis',
    fiveW_RulesAndSyntax: 'WHY',
    fiveW_LockedSpec: 'WHY',
    crystalAnchor: 'Design Crystal',
    sequenceName: 'AST Structural Parse',
    timescaleTau: 0.55,
    operatorType: 'GRU_SSM',
    colorHex: '#7C3AED',
  },
  Space: {
    id: 5,
    micro: 'Personality',
    nature: 'Form',
    chain: ['Space', 'Form', 'Illusion', 'Hearing', 'Music', 'Freedom'],
    keynote: 'I Think',
    vowel: 'O',
    axWord: 'Axon',
    fiveW_RulesAndSyntax: 'WHO',
    fiveW_LockedSpec: 'WHO',
    crystalAnchor: 'Emergent Center (Diamond Interplay)',
    sequenceName: 'King Wen (Output)',
    timescaleTau: 1.0,
    operatorType: 'DynamicRouter',
    colorHex: '#0F172A',
  },
};

export const ZODIAC_SIGNS = [
  'Aries',
  'Taurus',
  'Gemini',
  'Cancer',
  'Leo',
  'Virgo',
  'Libra',
  'Scorpio',
  'Sagittarius',
  'Capricorn',
  'Aquarius',
  'Pisces',
] as const;

export const PLANETARY_OPERATORS = [
  { id: 1, code: 'SUN', name: 'Sun' },
  { id: 2, code: 'ERT', name: 'Earth' },
  { id: 3, code: 'MON', name: 'Moon' },
  { id: 4, code: 'NND', name: 'North Node' },
  { id: 5, code: 'SND', name: 'South Node' },
  { id: 6, code: 'MER', name: 'Mercury' },
  { id: 7, code: 'VEN', name: 'Venus' },
  { id: 8, code: 'MAR', name: 'Mars' },
  { id: 9, code: 'JUP', name: 'Jupiter' },
  { id: 10, code: 'SAT', name: 'Saturn' },
  { id: 11, code: 'URA', name: 'Uranus' },
  { id: 12, code: 'NEP', name: 'Neptune' },
  { id: 13, code: 'PLU', name: 'Pluto' },
] as const;

// Rave Mandala wheel order starting at 28°15'00" Pisces -> Aries (Gate 25) or Gate 41 at 2°00' Aquarius
// Standard 64-gate Rave Mandala order starting from 0° Aries (~Gate 25 line 2/3)
export const MANDALA_WHEEL_ORDER: number[] = [
  25, 17, 21, 51, 42, 3, 27, 24, 2, 23, 8, 20, 16, 35, 45, 12,
  15, 52, 39, 53, 62, 56, 31, 33, 7, 4, 29, 59, 40, 64, 47, 6,
  46, 18, 48, 57, 32, 50, 28, 44, 1, 43, 14, 34, 9, 5, 26, 11,
  10, 58, 38, 54, 61, 60, 41, 19, 13, 49, 30, 55, 37, 63, 22, 36,
];

// Authentic King Wen 6-bit binary values (bit 0 = bottom line 1, bit 5 = top line 6; 1 = Yang, 0 = Yin)
export const KING_WEN_BITS: Record<number, number> = {
  1: 0b111111, 2: 0b000000, 3: 0b010001, 4: 0b100010, 5: 0b010111, 6: 0b111010, 7: 0b000010, 8: 0b010000,
  9: 0b110111, 10: 0b111011, 11: 0b000111, 12: 0b111000, 13: 0b111101, 14: 0b101111, 15: 0b000100, 16: 0b001000,
  17: 0b011001, 18: 0b100110, 19: 0b000011, 20: 0b110000, 21: 0b101001, 22: 0b100101, 23: 0b100000, 24: 0b000001,
  25: 0b111001, 26: 0b100111, 27: 0b100001, 28: 0b011110, 29: 0b010010, 30: 0b101101, 31: 0b011100, 32: 0b001110,
  33: 0b111100, 34: 0b001111, 35: 0b101000, 36: 0b000101, 37: 0b110101, 38: 0b101011, 39: 0b010100, 40: 0b001010,
  41: 0b100011, 42: 0b110001, 43: 0b011111, 44: 0b111110, 45: 0b011000, 46: 0b000110, 47: 0b011010, 48: 0b010110,
  49: 0b011101, 50: 0b101110, 51: 0b001001, 52: 0b100100, 53: 0b110100, 54: 0b001011, 55: 0b001101, 56: 0b101100,
  57: 0b110110, 58: 0b011011, 59: 0b110010, 60: 0b010011, 61: 0b110011, 62: 0b001100, 63: 0b010101, 64: 0b101010,
};

const BASE_TO_DIM: Record<number, Dimension> = {
  1: 'Movement',
  2: 'Evolution',
  3: 'Being',
  4: 'Design',
  5: 'Space',
};

type RawGateRow = [
  number, // gate
  string, // name
  string, // archetype
  number, // baseAssociation (1..5)
  string, // entryAnchorNode
  string, // zodiac
  number, // house
  string, // referenceCenterPrior
  string, // biologyReference
  number[], // harmonicReferencePrior
  string, // astrologicalTriad
];

const RAW_GATES_64: RawGateRow[] = [
  [1, 'The Creative', 'Self-Expression / Originality', 1, 'Creation', 'Scorpio', 8, 'G Center', 'Liver', [8], 'Transcendence, Sex, Death/Regeneration'],
  [2, 'The Receptive', 'Direction / Receptivity', 1, 'Landscape', 'Taurus', 2, 'G Center', 'Liver', [14], 'Materialism, Practicality, Inertia'],
  [3, 'Difficulty at Beginning', 'Ordering / Mutation', 4, 'Structure', 'Taurus', 2, 'Sacral', 'Ovaries/Testes', [60], 'Desire/Will, Impulse, Materialism'],
  [4, 'Youthful Folly', 'Formulization / Logic', 2, 'Memory', 'Leo', 5, 'Ajna', 'Pituitary', [63], 'Self-expression, Pleasure, Authority'],
  [5, 'Waiting', 'Rhythms / Natural Timing', 5, 'Rhythm / Timing', 'Sagittarius', 9, 'Sacral', 'Ovaries/Testes', [15], 'Philosophy, Religion, Idealism'],
  [6, 'Conflict', 'Friction / Boundaries', 3, 'Sex / Survival', 'Virgo', 6, 'Solar Plexus', 'Kidney/Pancreas', [59], 'Mental Detail, Service, Judgment'],
  [7, 'The Army', 'Direction of the Collective', 1, 'Orientation', 'Leo', 5, 'G Center', 'Liver', [31], 'Self-expression, Pleasure, Authority'],
  [8, 'Holding Together', 'Contribution / Expression', 1, 'Seeing', 'Taurus', 2, 'Throat', 'Thyroid', [1], 'Materialism, Changeability, Expansion'],
  [9, 'Small Taming', 'Focus / Detail', 4, 'Structure', 'Sagittarius', 9, 'Sacral', 'Ovaries/Testes', [52], 'Philosophy, Religion, Idealism'],
  [10, 'Treading', 'Behavior / Self-Love', 3, 'Being', 'Capricorn', 10, 'G Center', 'Liver', [20, 34, 57], 'Philosophy, Ambition, Status'],
  [11, 'Peace', 'Ideas / Harmony', 5, 'Illusion / Form', 'Sagittarius', 9, 'Ajna', 'Pituitary', [56], 'Philosophy, Religion, Idealism'],
  [12, 'Standstill', 'Caution / Articulation', 5, 'Hearing / Music', 'Gemini', 3, 'Throat', 'Thyroid', [22], 'Changeability, Duality, Expansion'],
  [13, 'The Listener', 'Listening / Memory', 2, 'Memory', 'Aquarius', 11, 'G Center', 'Liver', [33], 'Science, Humanitarianism, Music'],
  [14, 'Possessions in Great Measure', 'Power Skills / Resources', 4, 'Progress', 'Sagittarius', 9, 'Sacral', 'Ovaries/Testes', [2], 'Transcendence, Philosophy, Idealism'],
  [15, 'Modesty', 'Extremes / Rhythm', 5, 'Rhythm', 'Gemini', 3, 'G Center', 'Liver', [5], 'Changeability, Sensitivity, Home/Family'],
  [16, 'Enthusiasm', 'Selectivity / Skill', 5, 'Music / Expression', 'Aries', 1, 'Throat', 'Thyroid', [48], 'Changeability, Duality, Expansion'],
  [17, 'Following', 'Opinions / Future Vision', 2, 'Gravity', 'Aries', 1, 'Ajna', 'Pituitary', [62], 'Desire, Will, Impulse/Courage'],
  [18, 'Work on Spoilt', 'Correction / Editing', 4, 'Structure / Decay', 'Libra', 7, 'Splenic', 'Spleen/Lymph', [58], 'Comparison, Appreciation, Evaluation'],
  [19, 'Approach', 'Wanting / Synthesis', 3, 'Touch', 'Aquarius', 11, 'Root', 'Adrenals', [49], 'Science, Humanitarianism, Music'],
  [20, 'Contemplation', 'Presence / Now', 1, 'Environment', 'Gemini', 3, 'Throat', 'Thyroid', [10, 34, 57], 'Changeability, Duality, Expansion'],
  [21, 'Biting Through', 'Control / Authority', 4, 'Structure', 'Aries', 1, 'Heart (Ego)', 'Thymus', [45], 'Desire, Will, Impulse/Courage'],
  [22, 'Grace', 'Openness / Emotional Art', 5, 'Music / Form', 'Pisces', 12, 'Solar Plexus', 'Kidney/Pancreas', [12], 'Openness, Devotion, Conflict'],
  [23, 'Splitting Apart', 'Assimilation / Clarity', 2, 'Light', 'Taurus', 2, 'Throat', 'Thyroid', [43], 'Materialism, Practicality, Inertia'],
  [24, 'Returning', 'Rationalization / Memory', 2, 'Memory', 'Taurus', 2, 'Ajna', 'Pituitary', [61], 'Materialism, Practicality, Inertia'],
  [25, 'Innocence', 'Spirit / Universal Love', 2, 'Love', 'Aries', 1, 'G Center', 'Liver', [51], 'Openness, Desire/Will, Courage'],
  [26, 'Taming Power of Great', 'Egoist / Trickster', 4, 'Life / Art', 'Sagittarius', 9, 'Heart (Ego)', 'Thymus', [44], 'Philosophy, Religion, Idealism'],
  [27, 'Nourishment', 'Caring / Preservation', 3, 'Survival', 'Aries', 1, 'Sacral', 'Ovaries/Testes', [50], 'Materialism, Practicality, Inertia'],
  [28, 'Great Preponderance', 'Struggle / Purpose', 3, 'Survival', 'Scorpio', 8, 'Splenic', 'Spleen/Lymph', [38], 'Transcendence, Sex, Death/Regeneration'],
  [29, 'The Abysmal', 'Commitment / Perseverance', 3, 'Matter', 'Virgo', 6, 'Sacral', 'Ovaries/Testes', [46], 'Self-expression, Service, Judgment'],
  [30, 'Clinging Fire', 'Passion / Desires', 5, 'Fantasy / Form', 'Aquarius', 11, 'Solar Plexus', 'Kidney/Pancreas', [41], 'Science, Openness, Devotion'],
  [31, 'Leading', 'Influence / Voice', 1, 'Orientation', 'Virgo', 6, 'Throat', 'Thyroid', [7], 'Self-expression, Pleasure, Authority'],
  [32, 'Duration', 'Continuity / Preservation', 4, 'Continuity', 'Libra', 7, 'Splenic', 'Spleen/Lymph', [54], 'Comparison, Appreciation, Evaluation'],
  [33, 'Retreat', 'Retrospect / Privacy', 2, 'Memory', 'Leo', 5, 'Throat', 'Thyroid', [13], 'Self-expression, Pleasure, Authority'],
  [34, 'Power of Great', 'Power / Pure Force', 3, 'Matter / Body', 'Sagittarius', 9, 'Sacral', 'Ovaries/Testes', [10, 20, 57], 'Philosophy, Religion, Idealism'],
  [35, 'Progress', 'Change / Experience', 4, 'Progress', 'Gemini', 3, 'Throat', 'Thyroid', [36], 'Changeability, Duality, Expansion'],
  [36, 'Darkening of Light', 'Crisis / Humanity', 5, 'Illusion', 'Pisces', 12, 'Solar Plexus', 'Kidney/Pancreas', [35], 'Openness, Devotion, Conflict'],
  [37, 'Family', 'Friendship / Community', 3, 'Touch', 'Pisces', 12, 'Solar Plexus', 'Kidney/Pancreas', [40], 'Openness, Devotion, Conflict'],
  [38, 'Opposition', 'Fighter / Integrity', 3, 'Survival', 'Capricorn', 10, 'Root', 'Adrenals', [28], 'Ambition, Government, Status'],
  [39, 'Obstruction', 'Provocation / Energy', 1, 'Energy', 'Cancer', 4, 'Root', 'Adrenals', [55], 'Receptivity, Sensitivity, Home/Family'],
  [40, 'Deliverance', 'Aloneness / Willingness', 4, 'Ego / Structure', 'Virgo', 6, 'Heart (Ego)', 'Thymus', [37], 'Mental Detail, Service, Judgment'],
  [41, 'Decrease', 'Contraction / Fantasy', 5, 'Fantasy', 'Aquarius', 11, 'Root', 'Adrenals', [30], 'Science, Humanitarianism, Music'],
  [42, 'Increase', 'Growth / Completion', 4, 'Growth', 'Aries', 1, 'Sacral', 'Ovaries/Testes', [53], 'Desire, Will, Impulse/Courage'],
  [43, 'Insight', 'Breakthrough / Insight', 2, 'Light', 'Taurus', 2, 'Ajna', 'Pituitary', [23], 'Transcendence, Sex, Death/Regeneration'],
  [44, 'Coming to Meet', 'Alertness / Patterns', 4, 'Smell / Structure', 'Scorpio', 8, 'Splenic', 'Spleen/Lymph', [26], 'Transcendence, Sex, Death/Regeneration'],
  [45, 'Gathering Together', 'Gatherer / Dominance', 4, 'Manifestation', 'Gemini', 3, 'Throat', 'Thyroid', [21], 'Changeability, Duality, Expansion'],
  [46, 'Pushing Upward', 'Determination / Body', 3, 'Biology / Body', 'Virgo', 6, 'G Center', 'Liver', [29], 'Service, Comparison, Appreciation'],
  [47, 'Oppression', 'Realization / Mind', 2, 'Memory', 'Virgo', 6, 'Ajna', 'Pituitary', [64], 'Mental Detail, Service, Judgment'],
  [48, 'The Well', 'Depth / Solutions', 4, 'Structure', 'Libra', 7, 'Splenic', 'Spleen/Lymph', [16], 'Comparison, Appreciation, Evaluation'],
  [49, 'Revolution', 'Principles / Rejection', 3, 'Survival', 'Aquarius', 11, 'Solar Plexus', 'Kidney/Pancreas', [19], 'Science, Humanitarianism, Music'],
  [50, 'The Cauldron', 'Values / Responsibility', 4, 'Structure', 'Libra', 7, 'Splenic', 'Spleen/Lymph', [27], 'Comparison, Transcendence, Sex'],
  [51, 'The Arousing', 'Shock / Initiation', 1, 'Energy', 'Aries', 1, 'Heart (Ego)', 'Thymus', [25], 'Desire, Will, Impulse/Courage'],
  [52, 'Keeping Still', 'Stillness / Concentration', 4, 'Structure', 'Cancer', 4, 'Root', 'Adrenals', [9], 'Receptivity, Sensitivity, Home/Family'],
  [53, 'Development', 'Development / Beginnings', 4, 'Progress', 'Cancer', 4, 'Root', 'Adrenals', [42], 'Receptivity, Sensitivity, Home/Family'],
  [54, 'Marrying Maiden', 'Ambition / Drive', 4, 'Manifestation', 'Capricorn', 10, 'Root', 'Adrenals', [32], 'Ambition, Government, Status'],
  [55, 'Abundance', 'Spirit / Emotional Wave', 5, 'Music / Freedom', 'Pisces', 12, 'Solar Plexus', 'Kidney/Pancreas', [39], 'Openness, Devotion, Conflict'],
  [56, 'The Wanderer', 'Stimulation / Storytelling', 5, 'Fantasy / Illusion', 'Leo', 5, 'Throat', 'Thyroid', [11], 'Sensitivity, Self-expression, Pleasure'],
  [57, 'Gentle', 'Intuitive Clarity', 4, 'Smell', 'Libra', 7, 'Splenic', 'Spleen/Lymph', [10, 20, 34], 'Comparison, Appreciation, Evaluation'],
  [58, 'Joyous', 'Vitality / Joy', 3, 'Biology', 'Capricorn', 10, 'Root', 'Adrenals', [18], 'Ambition, Government, Status'],
  [59, 'Dispersion', 'Intimacy / Sex', 3, 'Sex', 'Virgo', 6, 'Sacral', 'Ovaries/Testes', [6], 'Mental Detail, Service, Judgment'],
  [60, 'Limitation', 'Acceptance / Limitation', 1, 'Limitation', 'Capricorn', 10, 'Root', 'Adrenals', [3], 'Ambition, Science, Humanitarianism'],
  [61, 'Inner Truth', 'Mystery / Truth', 2, 'Light', 'Capricorn', 10, 'Head', 'Pineal', [24], 'Ambition, Government, Status'],
  [62, 'Small Preponderance', 'Details / Precision', 5, 'Form', 'Cancer', 4, 'Throat', 'Thyroid', [17], 'Receptivity, Sensitivity, Home/Family'],
  [63, 'After Completion', 'Doubt / Inquiry', 2, 'Gravity', 'Pisces', 12, 'Head', 'Pineal', [4], 'Openness, Devotion, Conflict'],
  [64, 'Before Completion', 'Confusion / Abstract', 2, 'Memory', 'Virgo', 6, 'Head', 'Pineal', [47], 'Mental Detail, Service, Judgment'],
];

export const GATES_64: GateSpec[] = RAW_GATES_64.map((row) => {
  const bits = KING_WEN_BITS[row[0]] ?? 0;
  return {
    gate: row[0],
    name: row[1],
    archetype: row[2],
    bits,
    baseAssociation: row[3],
    baseDimension: BASE_TO_DIM[row[3]] ?? 'Being',
    entryAnchorNode: row[4],
    zodiac: row[5],
    house: row[6],
    referenceCenterPrior: row[7],
    biologyReference: row[8],
    harmonicReferencePrior: row[9],
    astrologicalTriad: row[10],
    fuXiIndex: bits,
    kingWenIndex: row[0],
  };
});

export const GATE_BY_NUMBER: Record<number, GateSpec> = Object.fromEntries(
  GATES_64.map((g) => [g.gate, g]),
);

export const GATE_BY_BITS: Record<number, GateSpec> = Object.fromEntries(
  GATES_64.map((g) => [g.bits, g]),
);

// --- Deterministic 6-Bit Yijing Operators (Spec §36 & V05-02) ---
// Bit 0 = Line 1 (bottom), Bit 5 = Line 6 (top)

export function bitsToBinary6(bits: number): string {
  return (bits & 0x3f).toString(2).padStart(6, '0');
}

export function flipLines(bits: number, lines1To6: number[]): number {
  let out = bits & 0x3f;
  for (const line of lines1To6) {
    if (line >= 1 && line <= 6) {
      out ^= 1 << (line - 1);
    }
  }
  return out & 0x3f;
}

export function invertComplement(bits: number): number {
  return (~bits) & 0x3f;
}

export function reverseVertical(bits: number): number {
  let out = 0;
  for (let i = 0; i < 6; i++) {
    const bit = (bits >> i) & 1;
    out |= bit << (5 - i);
  }
  return out & 0x3f;
}

export function exchangeTrigrams(bits: number): number {
  const lower = bits & 0x07;
  const upper = (bits >> 3) & 0x07;
  return ((lower << 3) | upper) & 0x3f;
}

// Nuclear hexagram from original lines [2, 3, 4, 3, 4, 5] bottom to top (1-indexed -> 0-indexed [1,2,3,2,3,4])
export function nuclearHexagram(bits: number): number {
  const indices = [1, 2, 3, 2, 3, 4];
  let out = 0;
  for (let pos = 0; pos < 6; pos++) {
    const srcBit = (bits >> indices[pos]) & 1;
    out |= srcBit << pos;
  }
  return out & 0x3f;
}

export function hammingDistance6(a: number, b: number): number {
  let x = (a ^ b) & 0x3f;
  let count = 0;
  while (x > 0) {
    count += x & 1;
    x >>= 1;
  }
  return count;
}

export function hammingDistanceBits(a: number, b: number): number {
  let x = (a ^ b) >>> 0;
  let count = 0;
  while (x > 0) {
    count += x & 1;
    x >>>= 1;
  }
  return count;
}

// --- Section I & J Compatibility Matrices (Consciousness Causal Graph Spec) ---
export const BASE_TONE_RESONANCE: Record<number, { resonantTone: number; sense: string }> = {
  1: { resonantTone: 3, sense: 'Outer Vision / Seeing' }, // Movement
  2: { resonantTone: 2, sense: 'Taste' }, // Evolution
  3: { resonantTone: 6, sense: 'Touch / Hearing' }, // Being
  4: { resonantTone: 1, sense: 'Smell' }, // Design
  5: { resonantTone: 6, sense: 'Hearing / Music' }, // Space
};

export const TONE_COLOR_INTERLOCK: Record<
  number,
  { compatible: number[]; incompatible: number[]; framing: string }
> = {
  1: { compatible: [1, 2], incompatible: [6], framing: 'Splenic Instinct / Immediate Survival' },
  2: { compatible: [1, 2], incompatible: [4], framing: 'Splenic Discrimination / Trial Taste' },
  3: { compatible: [3, 4], incompatible: [1], framing: 'Ajna Outer Focus / Objective Execution' },
  4: { compatible: [3, 4], incompatible: [5], framing: 'Ajna Inner Vision / Contemplative Mind' },
  5: { compatible: [4, 5], incompatible: [2], framing: 'Solar Plexus Discernment / Emotional Weight' },
  6: { compatible: [5, 6], incompatible: [1], framing: 'Solar Plexus Resonance / Synthesis' },
};

export function evaluateBaseToneColor(base: number, tone: number, color: number): {
  valid: boolean;
  resonantAnchor: boolean;
  amplification: number;
  framing: string;
  conflictReason: string | null;
} {
  const baseRule = BASE_TONE_RESONANCE[base] ?? BASE_TONE_RESONANCE[1];
  const toneRule = TONE_COLOR_INTERLOCK[tone] ?? TONE_COLOR_INTERLOCK[1];
  const resonantAnchor = baseRule.resonantTone === tone;
  const incompatible = toneRule.incompatible.includes(color);
  return {
    valid: !incompatible,
    resonantAnchor,
    amplification: resonantAnchor ? 2 : 1,
    framing: toneRule.framing,
    conflictReason: incompatible
      ? `Tone ${tone} conflicts with Color ${color} (${toneRule.framing})`
      : null,
  };
}

export function deriveAxisFromBase(base: number): AxisType {
  if (base === 1 || base === 3) return 'Vertical';
  if (base === 2 || base === 5) return 'Horizontal';
  return 'Diagonal';
}

// 9 Emergent Center Mesh-Level Reference Frequency Priors (Hz) — per Locked Spec §1.6
// Centers are NEVER hardcoded as a gate lookup; gates select against these mesh priors live.
export const MESH_CENTER_FREQUENCY_PRIORS: {
  id: string;
  name: string;
  refFreqHz: number;
  harmonicBandHz: number;
}[] = [
  { id: 'head', name: 'Head', refFreqHz: 528.0, harmonicBandHz: 42 },
  { id: 'ajna', name: 'Ajna', refFreqHz: 486.0, harmonicBandHz: 40 },
  { id: 'throat', name: 'Throat', refFreqHz: 440.0, harmonicBandHz: 44 },
  { id: 'g_center', name: 'G Center', refFreqHz: 396.0, harmonicBandHz: 42 },
  { id: 'heart_ego', name: 'Heart (Ego)', refFreqHz: 360.0, harmonicBandHz: 36 },
  { id: 'splenic', name: 'Splenic', refFreqHz: 324.0, harmonicBandHz: 38 },
  { id: 'sacral', name: 'Sacral', refFreqHz: 288.0, harmonicBandHz: 40 },
  { id: 'solar_plexus', name: 'Solar Plexus', refFreqHz: 256.0, harmonicBandHz: 38 },
  { id: 'root', name: 'Root', refFreqHz: 216.0, harmonicBandHz: 44 },
];
