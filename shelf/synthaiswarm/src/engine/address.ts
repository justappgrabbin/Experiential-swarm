import {
  BasePartitionView,
  BirthInput,
  ConstitutionChart,
  Dimension,
  DmsaValidationError,
  EmergentChannel,
  FieldChartActivation,
  OntologicalAddress,
} from '../types/synthia';
import {
  bitsToBinary6,
  deriveAxisFromBase,
  DIMENSION_META,
  GATE_BY_NUMBER,
  hammingDistance6,
  hammingDistanceBits,
  MANDALA_WHEEL_ORDER,
  PLANETARY_OPERATORS,
  ZODIAC_SIGNS,
} from './gates64';

// Deterministic FNV-1a 32-bit hash (BHANTUGH §9)
export function fnv1aHash(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

// Strict DMSA Boundary Validation (Part I §3 — MUST reject out-of-range without silently normalizing)
export function validateDmsa(
  coord: { degree: number; minute: number; second: number; arc: number },
  originatingInput: string,
  requestedOperation: string,
): { ok: true } | { ok: false; error: DmsaValidationError } {
  const checks: Array<{
    field: 'degree' | 'minute' | 'second' | 'arc';
    val: number;
    max: number;
  }> = [
    { field: 'degree', val: coord.degree, max: 29 },
    { field: 'minute', val: coord.minute, max: 59 },
    { field: 'second', val: coord.second, max: 59 },
    { field: 'arc', val: coord.arc, max: 99 },
  ];

  for (const c of checks) {
    if (!Number.isInteger(c.val) || c.val < 0 || c.val > c.max) {
      const error: DmsaValidationError = {
        code: 'DMSA_RANGE_ERROR',
        field: c.field,
        received: c.val,
        expectedRange: `0..${c.max}`,
        coordinate: coord,
        originatingInput,
        requestedOperation,
        message: `DMSA_RANGE_ERROR: ${c.field}=${c.val}; expected 0..${c.max}; address calculation halted before transformation.`,
      };
      return { ok: false, error };
    }
  }
  return { ok: true };
}

// Canonical 13-Coordinate Serializer (Spec §68 & BHANTUGH §18)
export function serializeAddress(addr: OntologicalAddress): string {
  const dimShort = addr.dimension.slice(0, 3).toUpperCase();
  const deg = String(addr.degree).padStart(2, '0');
  const min = String(addr.minute).padStart(2, '0');
  const sec = String(addr.second).padStart(2, '0');
  const arc = String(addr.arc).padStart(2, '0');
  return `${dimShort}.${addr.planetaryCode}.${addr.gate}.${addr.line} | C${addr.color}.T${addr.tone}.B${addr.base} @ ${deg}°${min}'${sec}"+${arc} | ${addr.axis} | ${addr.zodiacName.slice(0, 3).toUpperCase()}.H${addr.house}`;
}

export function serializeCanonicalChain(addr: OntologicalAddress): string {
  return `G${addr.gate}.L${addr.line}.C${addr.color}.T${addr.tone}.B${addr.base} / ${addr.degree}°${addr.minute}'${addr.second}"+${addr.arc} / ${addr.axis} / ${addr.zodiacName} / H${addr.house}`;
}

// Typed Address Parser (Spec §68) with strict DMSA validation
export function parseAddressTuple(
  raw: string,
): { ok: true; address: OntologicalAddress } | { ok: false; error: string; dmsaError?: DmsaValidationError } {
  // Format: planetary.dimension.gate.line.color.tone.base.degree.minute.second.arc.zodiac.house
  const parts = raw.trim().split('.').map((p) => p.trim());
  if (parts.length !== 13) {
    return {
      ok: false,
      error: `ADDRESS_PARSE_ERROR: expected 13 dot-separated coordinates, received ${parts.length} in "${raw}"`,
    };
  }
  const [pStr, dimStr, gStr, lStr, cStr, tStr, bStr, dStr, mStr, sStr, aStr, zStr, hStr] = parts;
  const planetary = Number(pStr);
  const gate = Number(gStr);
  const line = Number(lStr);
  const color = Number(cStr);
  const tone = Number(tStr);
  const base = Number(bStr);
  const degree = Number(dStr);
  const minute = Number(mStr);
  const second = Number(sStr);
  const arc = Number(aStr);
  const zodiac = Number(zStr);
  const house = Number(hStr);

  const validDims: Dimension[] = ['Movement', 'Evolution', 'Being', 'Design', 'Space'];
  const dim = validDims.find((d) => d.toLowerCase() === dimStr.toLowerCase());
  if (!dim) {
    return {
      ok: false,
      error: `ADDRESS_DIMENSION_ERROR: unknown dimension "${dimStr}"; expected Movement|Evolution|Being|Design|Space`,
    };
  }

  const dmsaCheck = validateDmsa({ degree, minute, second, arc }, raw, 'parseAddressTuple');
  if (!dmsaCheck.ok) {
    return { ok: false, error: dmsaCheck.error.message, dmsaError: dmsaCheck.error };
  }

  if (gate < 1 || gate > 64 || line < 1 || line > 6 || color < 1 || color > 6 || tone < 1 || tone > 6 || base < 1 || base > 5) {
    return {
      ok: false,
      error: `ADDRESS_SUBSTRUCTURE_ERROR: gate(1..64)=${gate}, line(1..6)=${line}, color(1..6)=${color}, tone(1..6)=${tone}, base(1..5)=${base}`,
    };
  }

  const zIndex = Math.max(1, Math.min(12, Math.floor(zodiac)));
  const hIndex = Math.max(1, Math.min(12, Math.floor(house)));
  const pIndex = Math.max(1, Math.min(13, Math.floor(planetary)));

  return {
    ok: true,
    address: {
      planetary: pIndex,
      planetaryCode: PLANETARY_OPERATORS[pIndex - 1]?.code ?? 'SUN',
      dimension: dim,
      gate,
      line,
      color,
      tone,
      base,
      degree,
      minute,
      second,
      arc,
      zodiac: zIndex,
      zodiacName: ZODIAC_SIGNS[zIndex - 1] ?? 'Aries',
      house: hIndex,
      axis: deriveAxisFromBase(base),
      wheelOrigin: dim === 'Being' || dim === 'Design' ? 'Design' : 'Personality',
    },
  };
}

// Base Partition Enforcement (Spec §51 & §63): Above Base = shareable contact; Below Base = private individual state
export function partitionAtBase(addr: OntologicalAddress): BasePartitionView {
  const baseDim: Dimension =
    addr.base === 1
      ? 'Movement'
      : addr.base === 2
        ? 'Evolution'
        : addr.base === 3
          ? 'Being'
          : addr.base === 4
            ? 'Design'
            : 'Space';
  return {
    aboveBase: {
      dimension: addr.dimension,
      gate: addr.gate,
      line: addr.line,
      color: addr.color,
      tone: addr.tone,
      shareable: true,
    },
    boundary: {
      base: addr.base,
      baseName: baseDim,
      mediatingSense: DIMENSION_META[baseDim].chain[3] ?? 'Touch',
    },
    belowBase: {
      degree: addr.degree,
      minute: addr.minute,
      second: addr.second,
      arc: addr.arc,
      axis: addr.axis,
      zodiac: addr.zodiac,
      zodiacName: addr.zodiacName,
      house: addr.house,
      privateIndividualState: true,
    },
  };
}

// Holographic Arc Position -> Live Color (Hue) & Sound (Frequency Hz) Derivation (Locked Spec §1.5)
// Both color and sound are computed live from arc position, NEVER stored in a lookup table.
export function deriveArcVisualAndAcoustic(addr: OntologicalAddress): {
  totalArcDegrees: number;
  hueDeg: number;
  frequencyHz: number;
} {
  const signOffset = (addr.zodiac - 1) * 30;
  const totalArcDegrees =
    (signOffset + addr.degree + addr.minute / 60 + addr.second / 3600 + addr.arc / 360000) % 360;
  const hueDeg = Math.round(totalArcDegrees);
  // Circular mapping: 0..360 deg -> 216 Hz .. 540 Hz continuous harmonic circle
  const rad = (totalArcDegrees * Math.PI) / 180;
  const frequencyHz = Number((378 + 162 * Math.sin(rad) + 18 * Math.cos(2 * rad)).toFixed(2));
  return { totalArcDegrees, hueDeg, frequencyHz };
}

// Convert ecliptic longitude (0..360°) to exact 13-coordinate ontological address
// Following Section M: 360° / 64 = 5.625° per Gate; /6 = 0.9375° per Line; /6 Color; /6 Tone; /5 Base
// Following Locked Spec §1.8: House is derived from arc position and scaled by dimension (not fixed historical house menu)
export function longitudeToAddress(
  rawLongitudeDeg: number,
  planetaryId: number,
  dimension: Dimension,
  wheelOrigin: 'Personality' | 'Design' | 'BodyGraph',
): OntologicalAddress {
  const lon = ((rawLongitudeDeg % 360) + 360) % 360;
  const gateSpan = 360 / 64; // 5.625 deg
  // Rave Mandala offset: Gate 25 starts at 358.25° (28°15' Pisces)
  const mandalaLon = (lon + 1.75) % 360;
  const wheelIndex = Math.floor(mandalaLon / gateSpan) % 64;
  const gate = MANDALA_WHEEL_ORDER[wheelIndex] ?? 1;

  const withinGate = mandalaLon - wheelIndex * gateSpan;
  const lineSpan = gateSpan / 6;
  const line = Math.min(6, Math.floor(withinGate / lineSpan) + 1);

  const withinLine = withinGate - (line - 1) * lineSpan;
  const colorSpan = lineSpan / 6;
  const color = Math.min(6, Math.floor(withinLine / colorSpan) + 1);

  const withinColor = withinLine - (color - 1) * colorSpan;
  const toneSpan = colorSpan / 6;
  const tone = Math.min(6, Math.floor(withinColor / toneSpan) + 1);

  const withinTone = withinColor - (tone - 1) * toneSpan;
  const baseSpan = toneSpan / 5;
  const base = Math.min(5, Math.floor(withinTone / baseSpan) + 1);

  const zodiacIndex = Math.floor(lon / 30) % 12; // 0..11
  const degInSign = lon - zodiacIndex * 30;
  const degree = Math.min(29, Math.floor(degInSign));
  const remMin = (degInSign - degree) * 60;
  const minute = Math.min(59, Math.floor(remMin));
  const remSec = (remMin - minute) * 60;
  const second = Math.min(59, Math.floor(remSec));
  const arc = Math.min(99, Math.floor((remSec - second) * 100));

  // Comparable/scalable lattice House derivation scaled by dimension ID (Locked Spec §1.8)
  const dimId = DIMENSION_META[dimension].id;
  const house = ((Math.floor(lon / 30) + dimId - 1) % 12) + 1;

  const planetary = PLANETARY_OPERATORS[(planetaryId - 1) % PLANETARY_OPERATORS.length];
  return {
    planetary: planetary.id,
    planetaryCode: planetary.code,
    dimension,
    gate,
    line,
    color,
    tone,
    base,
    degree,
    minute,
    second,
    arc,
    zodiac: zodiacIndex + 1,
    zodiacName: ZODIAC_SIGNS[zodiacIndex] ?? 'Aries',
    house,
    axis: deriveAxisFromBase(base),
    wheelOrigin,
  };
}

// Julian Day calculation from YYYY-MM-DD and HH:MM UTC
function computeJulianDay(dateStr: string, timeStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm] = timeStr.split(':').map(Number);
  const year = Number.isFinite(y) ? y : 1990;
  let month = Number.isFinite(m) ? m : 6;
  const day = Number.isFinite(d) ? d : 15;
  const hour = (Number.isFinite(hh) ? hh : 12) + (Number.isFinite(mm) ? mm : 0) / 60;

  let adjYear = year;
  if (month <= 2) {
    adjYear -= 1;
    month += 12;
  }
  const A = Math.floor(adjYear / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (adjYear + 4716)) + Math.floor(30.6001 * (month + 1)) + day + hour / 24 + B - 1524.5;
}

// Mean planetary ecliptic longitudes (deterministic astronomical ephemeris model)
function computePlanetaryLongitudes(jd: number, geoLon: number): number[] {
  const d = jd - 2451545.0; // Days since J2000.0
  const sunMean = (280.460 + 0.9856474 * d) % 360;
  const sunAnom = ((357.528 + 0.9856003 * d) * Math.PI) / 180;
  const sun = (sunMean + 1.915 * Math.sin(sunAnom) + 0.020 * Math.sin(2 * sunAnom) + 360) % 360;
  const earth = (sun + 180) % 360;
  const moon = (218.316 + 13.176396 * d + 6.289 * Math.sin(((134.963 + 13.064993 * d) * Math.PI) / 180) + 360) % 360;
  const northNode = (125.0445 - 0.05295377 * d + 36000) % 360;
  const southNode = (northNode + 180) % 360;
  const mercury = (sun + 18 * Math.sin(((252.25 + 4.09233445 * d) * Math.PI) / 180) + 360) % 360;
  const venus = (sun + 38 * Math.sin(((181.98 + 1.60213034 * d) * Math.PI) / 180) + 360) % 360;
  const mars = (355.43 + 0.524033 * d + 10.69 * Math.sin(((19.37 + 0.52402 * d) * Math.PI) / 180) + 360) % 360;
  const jupiter = (34.35 + 0.083091 * d + 5.55 * Math.sin(((20.02 + 0.08308 * d) * Math.PI) / 180) + 360) % 360;
  const saturn = (50.08 + 0.033459 * d + 6.4 * Math.sin(((317.02 + 0.03344 * d) * Math.PI) / 180) + 360) % 360;
  const uranus = (314.05 + 0.011731 * d + 360) % 360;
  const neptune = (304.35 + 0.005981 * d + 360) % 360;
  const pluto = (238.93 + 0.003978 * d + geoLon * 0.001 + 360) % 360;

  return [sun, earth, moon, northNode, southNode, mercury, venus, mars, jupiter, saturn, uranus, neptune, pluto];
}

// Multi-Level Hamming-Distance-1 Channel Emergence (Locked Spec §2)
// Checked independently at Gate/Line, Color/Tone/Base, and Degree/Minute/Second. NEVER hardcoded 36-channel existence!
export function detectEmergentChannels(addresses: OntologicalAddress[]): EmergentChannel[] {
  const channels: EmergentChannel[] = [];
  const seen = new Set<string>();

  for (let i = 0; i < addresses.length; i++) {
    for (let j = i + 1; j < addresses.length; j++) {
      const a = addresses[i];
      const b = addresses[j];
      if (a.gate === b.gate) continue;

      const gateA = GATE_BY_NUMBER[a.gate];
      const gateB = GATE_BY_NUMBER[b.gate];
      if (!gateA || !gateB) continue;

      const isPriorMatch =
        gateA.harmonicReferencePrior.includes(b.gate) || gateB.harmonicReferencePrior.includes(a.gate);
      const refLabel = isPriorMatch ? `Reference prior ${Math.min(a.gate, b.gate)}-${Math.max(a.gate, b.gate)}` : null;

      // Level 1: Gate/Line 6-bit Hamming distance === 1
      const hdGate = hammingDistance6(gateA.bits, gateB.bits);
      if (hdGate === 1) {
        const key = `GL:${Math.min(a.gate, b.gate)}-${Math.max(a.gate, b.gate)}`;
        if (!seen.has(key)) {
          seen.add(key);
          channels.push({
            id: key,
            gateA: a.gate,
            gateB: b.gate,
            level: 'Gate/Line',
            hammingDistance: 1,
            bitsA: bitsToBinary6(gateA.bits),
            bitsB: bitsToBinary6(gateB.bits),
            referencePriorMatch: refLabel,
            evidenceLabel: 'ENGINEERING HYPOTHESIS',
          });
        }
      }

      // Level 2: Color/Tone/Base packed bitfield Hamming distance === 1
      const ctbA = ((a.color - 1) << 6) | ((a.tone - 1) << 3) | (a.base - 1);
      const ctbB = ((b.color - 1) << 6) | ((b.tone - 1) << 3) | (b.base - 1);
      if (hammingDistanceBits(ctbA, ctbB) === 1) {
        const key = `CTB:${Math.min(a.gate, b.gate)}-${Math.max(a.gate, b.gate)}`;
        if (!seen.has(key)) {
          seen.add(key);
          channels.push({
            id: key,
            gateA: a.gate,
            gateB: b.gate,
            level: 'Color/Tone/Base',
            hammingDistance: 1,
            bitsA: ctbA.toString(2).padStart(9, '0'),
            bitsB: ctbB.toString(2).padStart(9, '0'),
            referencePriorMatch: refLabel,
            evidenceLabel: 'ENGINEERING HYPOTHESIS',
          });
        }
      }

      // Level 3: Degree/Minute/Second fine arc Hamming distance === 1
      const dmsA = ((a.degree & 0x1f) << 12) | ((a.minute & 0x3f) << 6) | (a.second & 0x3f);
      const dmsB = ((b.degree & 0x1f) << 12) | ((b.minute & 0x3f) << 6) | (b.second & 0x3f);
      if (hammingDistanceBits(dmsA, dmsB) === 1) {
        const key = `DMS:${Math.min(a.gate, b.gate)}-${Math.max(a.gate, b.gate)}`;
        if (!seen.has(key)) {
          seen.add(key);
          channels.push({
            id: key,
            gateA: a.gate,
            gateB: b.gate,
            level: 'Degree/Minute/Second',
            hammingDistance: 1,
            bitsA: dmsA.toString(2).padStart(17, '0'),
            bitsB: dmsB.toString(2).padStart(17, '0'),
            referencePriorMatch: refLabel,
            evidenceLabel: 'ENGINEERING HYPOTHESIS',
          });
        }
      }
    }
  }

  return channels;
}

// Compute complete user Constitution Chart from Birth Data (Part I §1, II.5 §1.1 & §1.3)
export function calculateConstitutionChart(birth: BirthInput): ConstitutionChart {
  const jdPersonality = computeJulianDay(birth.date, birth.time);
  // Design calculation: ~88° solar arc prior (~88.6 days before birth)
  const jdDesign = jdPersonality - 88.6;

  const pLons = computePlanetaryLongitudes(jdPersonality, birth.longitude);
  const dLons = computePlanetaryLongitudes(jdDesign, birth.longitude);

  // Lahiri Ayanamsa precession (~23.85° at J2000 + 0.01397°/yr)
  const yearsSinceJ2000 = (jdPersonality - 2451545.0) / 365.25;
  const ayanamsa = 23.85 + 0.01397 * yearsSinceJ2000;

  // 1. Body (Tropical Design Sun)
  const bodyLon = dLons[0];
  // 2. Mind (Sidereal Personality Sun)
  const mindLon = (pLons[0] - ayanamsa + 360) % 360;
  // 3. Heart (Draconic Personality Sun relative to North Node)
  const heartLon = (pLons[0] - pLons[3] + 360) % 360;
  // 4. Individuality (Base-axis structural from Personality Earth + Latitude phase)
  const indivLon = (pLons[1] + Math.abs(birth.latitude) * 0.5 + 360) % 360;
  // 5. Personality (Base-axis structural from Personality Sun)
  const persLon = pLons[0];

  const activations: FieldChartActivation[] = [
    {
      field: 'Body',
      chartingMethod: 'Tropical',
      dimension: 'Being',
      longitudeDeg: Number(bodyLon.toFixed(4)),
      address: longitudeToAddress(bodyLon, 1, 'Being', 'Design'),
      gateBits: GATE_BY_NUMBER[longitudeToAddress(bodyLon, 1, 'Being', 'Design').gate].bits,
    },
    {
      field: 'Mind',
      chartingMethod: 'Sidereal',
      dimension: 'Evolution',
      longitudeDeg: Number(mindLon.toFixed(4)),
      address: longitudeToAddress(mindLon, 1, 'Evolution', 'Personality'),
      gateBits: GATE_BY_NUMBER[longitudeToAddress(mindLon, 1, 'Evolution', 'Personality').gate].bits,
    },
    {
      field: 'Heart',
      chartingMethod: 'Draconic',
      dimension: 'Design',
      longitudeDeg: Number(heartLon.toFixed(4)),
      address: longitudeToAddress(heartLon, 1, 'Design', 'Design'),
      gateBits: GATE_BY_NUMBER[longitudeToAddress(heartLon, 1, 'Design', 'Design').gate].bits,
    },
    {
      field: 'Individuality',
      chartingMethod: 'Base-Axis Structural',
      dimension: 'Movement',
      longitudeDeg: Number(indivLon.toFixed(4)),
      address: longitudeToAddress(indivLon, 2, 'Movement', 'BodyGraph'),
      gateBits: GATE_BY_NUMBER[longitudeToAddress(indivLon, 2, 'Movement', 'BodyGraph').gate].bits,
    },
    {
      field: 'Personality',
      chartingMethod: 'Base-Axis Structural',
      dimension: 'Space',
      longitudeDeg: Number(persLon.toFixed(4)),
      address: longitudeToAddress(persLon, 1, 'Space', 'Personality'),
      gateBits: GATE_BY_NUMBER[longitudeToAddress(persLon, 1, 'Space', 'Personality').gate].bits,
    },
  ];

  // Full 26 planetary activations (13 Personality + 13 Design) mapped across the 4 corners
  const cornerCycle: Dimension[] = ['Movement', 'Evolution', 'Being', 'Design'];
  const planetaryAddresses: OntologicalAddress[] = [];
  pLons.forEach((lon, idx) => {
    planetaryAddresses.push(
      longitudeToAddress(lon, idx + 1, cornerCycle[idx % 4], 'Personality'),
    );
  });
  dLons.forEach((lon, idx) => {
    planetaryAddresses.push(
      longitudeToAddress(lon, idx + 1, cornerCycle[(idx + 2) % 4], 'Design'),
    );
  });

  const allAddrs = [...activations.map((a) => a.address), ...planetaryAddresses];
  const definedGateSet = Array.from(new Set(allAddrs.map((a) => a.gate))).sort((a, b) => a - b);
  const emergentChannels = detectEmergentChannels(allAddrs);

  const fingerprintSource = `${birth.date}|${birth.time}|${birth.latitude.toFixed(3)}|${birth.longitude.toFixed(3)}|${definedGateSet.join(',')}`;
  const fingerprint = `SYN-${fnv1aHash(fingerprintSource).toUpperCase()}`;

  return {
    id: `chart_${fnv1aHash(fingerprintSource)}`,
    birth,
    fingerprint,
    activations,
    planetaryAddresses,
    definedGateSet,
    // Explicitly namespaced FUSE weights vs Base axes (Locked Spec §1.3)
    fuseWeights: {
      fuse_body: 0.3,
      fuse_heart: 0.28,
      fuse_spirit: 0.2,
      fuse_mind: 0.12,
      fuse_soul: 0.1,
    },
    baseAxes: {
      base_individuality: activations[3].address.base,
      base_mind: activations[1].address.base,
      base_body: activations[0].address.base,
      base_ego: activations[2].address.base,
      base_personality: activations[4].address.base,
    },
    emergentChannels,
    createdAt: new Date().toISOString(),
  };
}
