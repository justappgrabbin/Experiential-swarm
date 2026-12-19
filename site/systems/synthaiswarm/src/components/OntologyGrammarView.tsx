import React, { useState } from 'react';
import {
  BirthInput,
  ConstitutionChart,
  DmsaValidationError,
} from '../types/synthia';
import {
  parseAddressTuple,
  partitionAtBase,
  serializeAddress,
  serializeCanonicalChain,
  validateDmsa,
} from '../engine/address';
import {
  bitsToBinary6,
  exchangeTrigrams,
  flipLines,
  GATE_BY_BITS,
  GATE_BY_NUMBER,
  GATES_64,
  invertComplement,
  nuclearHexagram,
  reverseVertical,
} from '../engine/gates64';
import { parseRecursiveDiscourse } from '../engine/grammarParser';
import { analyzeBantuConcord } from '../engine/kleinAndBantu';

interface OntologyGrammarViewProps {
  chart: ConstitutionChart;
  onInitializeConstitution: (birth: BirthInput) => void;
  onLogDmsaError: (err: DmsaValidationError) => void;
}

export const OntologyGrammarView: React.FC<OntologyGrammarViewProps> = ({
  chart,
  onInitializeConstitution,
  onLogDmsaError,
}) => {
  // Birth Constitution Form
  const [label, setLabel] = useState(chart.birth.label);
  const [date, setDate] = useState(chart.birth.date);
  const [time, setTime] = useState(chart.birth.time);
  const [locationName, setLocationName] = useState(chart.birth.locationName);
  const [latitude, setLatitude] = useState(String(chart.birth.latitude));
  const [longitude, setLongitude] = useState(String(chart.birth.longitude));

  // DMSA & 13-Coordinate Parser Tester
  const [rawTuple, setRawTuple] = useState('1.Movement.25.2.4.3.1.14.22.45.12.1.3');
  const [tupleResult, setTupleResult] = useState<string>('');
  const [dmsaTestError, setDmsaTestError] = useState<DmsaValidationError | null>(null);

  // 64-Gate Yijing Operator Lab
  const [selectedGate, setSelectedGate] = useState<number>(chart.activations[0]?.address.gate ?? 25);
  const [flipLineNum, setFlipLineNum] = useState<number>(1);

  // Recursive Multi-Line Discourse Parser Console
  const [discourseText, setDiscourseText] = useState<string>(
    'G25.L2 -> MOVEMENT\n+ FLIP G51.L3\n=> EMERGENT_COHERENCE',
  );

  // Bantu Concord Tester
  const [bantuLang, setBantuLang] = useState<'Swahili' | 'Runyakitara'>('Swahili');
  const [bantuPhrase, setBantuPhrase] = useState<string>('kitabu anasoma');

  const handleInitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onInitializeConstitution({
      label: label.trim() || 'Subject A',
      date,
      time,
      locationName: locationName.trim() || 'Custom Coordinates',
      latitude: Number(latitude) || 0,
      longitude: Number(longitude) || 0,
    });
  };

  const handleParseTuple = () => {
    const res = parseAddressTuple(rawTuple);
    if (res.ok) {
      setDmsaTestError(null);
      setTupleResult(serializeAddress(res.address));
    } else {
      setTupleResult(res.error);
      if (res.dmsaError) {
        setDmsaTestError(res.dmsaError);
        onLogDmsaError(res.dmsaError);
      }
    }
  };

  const handleTriggerInvalidDmsa = () => {
    const check = validateDmsa(
      { degree: 14, minute: 22, second: 67, arc: 12 },
      '1.Movement.25.2.4.3.1.14.22.67.12.1.3',
      'manual_boundary_assertion',
    );
    setRawTuple('1.Movement.25.2.4.3.1.14.22.67.12.1.3');
    if (!check.ok) {
      setDmsaTestError(check.error);
      setTupleResult(check.error.message);
      onLogDmsaError(check.error);
    }
  };

  const gateObj = GATE_BY_NUMBER[selectedGate] ?? GATES_64[0];
  const flippedBits = flipLines(gateObj.bits, [flipLineNum]);
  const invertedBits = invertComplement(gateObj.bits);
  const reversedBits = reverseVertical(gateObj.bits);
  const exchangedBits = exchangeTrigrams(gateObj.bits);
  const nuclearBits = nuclearHexagram(gateObj.bits);

  const grammarResult = parseRecursiveDiscourse(discourseText);
  const bantuResult = analyzeBantuConcord(bantuLang, bantuPhrase);
  const primaryPartition = partitionAtBase(chart.activations[0].address);

  return (
    <div className="space-y-6">
      {/* Row 1: User Constitution Initialization & 5 Hardcoded Fields */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white border border-slate-200 p-5">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-900">
              User Constitutional Initialization (Part I §1)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Birth date, exact time, and location instantiate the user's position within the pre-existing ontology and recompile the individualized LLM.
            </p>
          </div>

          <form onSubmit={handleInitSubmit} className="mt-4 space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Subject Label</label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="w-full border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Birth Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-slate-300 px-2.5 py-1.5 text-xs font-mono text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Birth Time (UTC)</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full border border-slate-300 px-2.5 py-1.5 text-xs font-mono text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Location Name</label>
              <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                className="w-full border border-slate-300 px-3 py-1.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Latitude</label>
                <input
                  type="number"
                  step="0.001"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  className="w-full border border-slate-300 px-2.5 py-1.5 text-xs font-mono text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Longitude</label>
                <input
                  type="number"
                  step="0.001"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  className="w-full border border-slate-300 px-2.5 py-1.5 text-xs font-mono text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Initialize Constitution & Rebuild Swarm + Model
            </button>
          </form>
        </section>

        {/* Five Hardcoded Fields + Namespaced Base vs FUSE Schema + Base Partition */}
        <section className="lg:col-span-7 bg-white border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Five Hardcoded Constitutional Fields (Locked Spec §1.1 & §1.3)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Fingerprint {chart.fingerprint} · {chart.definedGateSet.length} defined gates · {chart.emergentChannels.length} live Hamming-1 channels
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-medium">
                  <th className="py-1.5 pr-2">Field</th>
                  <th className="py-1.5 px-2">Method</th>
                  <th className="py-1.5 px-2">Dim</th>
                  <th className="py-1.5 px-2 font-mono">Lon°</th>
                  <th className="py-1.5 pl-2 font-mono">Canonical Address Chain</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {chart.activations.map((act) => (
                  <tr key={act.field}>
                    <td className="py-2 pr-2 font-sans font-semibold text-slate-900">{act.field}</td>
                    <td className="py-2 px-2 font-sans text-slate-600">{act.chartingMethod}</td>
                    <td className="py-2 px-2 font-sans text-blue-700">{act.dimension}</td>
                    <td className="py-2 px-2 text-slate-700">{act.longitudeDeg.toFixed(2)}°</td>
                    <td className="py-2 pl-2 text-slate-800">{serializeCanonicalChain(act.address)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Base Partition Inspector */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-50 border border-slate-200 p-3">
              <div className="font-semibold text-emerald-800">Above Base (Shareable Exchange)</div>
              <div className="mt-1 font-mono text-slate-800">
                Gate {primaryPartition.aboveBase.gate}.{primaryPartition.aboveBase.line} · C{primaryPartition.aboveBase.color}.T{primaryPartition.aboveBase.tone}
              </div>
              <div className="mt-1 text-slate-500">Transmitted in SwarmToLlmPacket</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-3">
              <div className="font-semibold text-blue-800">Base Boundary Mediator</div>
              <div className="mt-1 font-mono text-slate-900">
                Base {primaryPartition.boundary.base} ({primaryPartition.boundary.baseName})
              </div>
              <div className="mt-1 text-slate-500">Sense: {primaryPartition.boundary.mediatingSense}</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-3">
              <div className="font-semibold text-slate-900">Below Base (Private State)</div>
              <div className="mt-1 font-mono text-slate-800">
                {primaryPartition.belowBase.degree}°{primaryPartition.belowBase.minute}&apos;{primaryPartition.belowBase.second}&quot;+{primaryPartition.belowBase.arc} · {primaryPartition.belowBase.zodiacName} H{primaryPartition.belowBase.house}
              </div>
              <div className="mt-1 text-slate-500">Held privately; blocked from sharing (§63)</div>
            </div>
          </div>
        </section>
      </div>

      {/* Row 2: DMSA Validator & 64-Gate Deterministic Yijing Operator Lab */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Strict DMSA Validator */}
        <section className="lg:col-span-5 bg-white border border-slate-200 p-5 space-y-3">
          <div className="pb-3 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-900">
              13-Coordinate Parser & Strict DMSA Boundary Validator
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Enforces 0≤deg≤29, 0≤min≤59, 0≤sec≤59, 0≤arc≤99. Rejects invalid inputs with DMSA_RANGE_ERROR (Part I §3).
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-700">
              13-Tuple (planetary.dim.gate.line.color.tone.base.deg.min.sec.arc.zodiac.house)
            </label>
            <input
              type="text"
              value={rawTuple}
              onChange={(e) => setRawTuple(e.target.value)}
              className="w-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-mono text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleParseTuple}
                className="bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                Parse & Validate
              </button>
              <button
                type="button"
                onClick={handleTriggerInvalidDmsa}
                className="border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-800 hover:bg-rose-100 transition-colors"
              >
                Test Invalid (second=67)
              </button>
            </div>
          </div>

          {tupleResult && (
            <div
              className={`p-3 border text-xs font-mono ${
                dmsaTestError
                  ? 'border-rose-300 bg-rose-50 text-rose-900'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-900'
              }`}
            >
              {tupleResult}
            </div>
          )}
        </section>

        {/* 64-Gate Yijing 6-Bit Operator Workbench */}
        <section className="lg:col-span-7 bg-white border border-slate-200 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                64-Gate Ontology & Deterministic 6-Bit Yijing Operators (Spec §36 / V05-02)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Line 1 = bit 0 (bottom) to Line 6 = bit 5 (top). King Wen, Fu Xi, and HD indices kept explicitly separate.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedGate}
                onChange={(e) => setSelectedGate(Number(e.target.value))}
                className="border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-mono text-slate-900"
              >
                {GATES_64.map((g) => (
                  <option key={g.gate} value={g.gate}>
                    Gate {g.gate} — {g.name}
                  </option>
                ))}
              </select>
              <select
                value={flipLineNum}
                onChange={(e) => setFlipLineNum(Number(e.target.value))}
                className="border border-slate-300 bg-white px-2 py-1.5 text-xs font-mono text-slate-900"
              >
                {[1, 2, 3, 4, 5, 6].map((l) => (
                  <option key={l} value={l}>
                    Flip Line {l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-50 border border-slate-200 p-3 space-y-1.5">
              <div className="font-semibold text-slate-900">
                Gate {gateObj.gate}: {gateObj.name}
              </div>
              <div className="text-slate-600">{gateObj.archetype}</div>
              <div className="font-mono text-slate-800 pt-1">
                6-Bit: {bitsToBinary6(gateObj.bits)} · Fu Xi #{gateObj.fuXiIndex} · King Wen #{gateObj.kingWenIndex}
              </div>
              <div className="text-slate-600">
                Base {gateObj.baseAssociation} ({gateObj.baseDimension}) · Entry: {gateObj.entryAnchorNode}
              </div>
              <div className="text-slate-500">
                Ref Prior Center: {gateObj.referenceCenterPrior} ({gateObj.biologyReference}) · Harmonic Prior: {gateObj.harmonicReferencePrior.join(', ')}
              </div>
            </div>

            <div className="space-y-1.5 font-mono">
              {[
                { op: `Bit-Flip Line ${flipLineNum}`, bits: flippedBits },
                { op: 'Invert (Complement)', bits: invertedBits },
                { op: 'Reverse Vertical Order', bits: reversedBits },
                { op: 'Exchange Upper/Lower Trigrams', bits: exchangedBits },
                { op: 'Nuclear [2,3,4,3,4,5]', bits: nuclearBits },
              ].map((row) => {
                const targetGate = GATE_BY_BITS[row.bits];
                return (
                  <div
                    key={row.op}
                    className="flex items-center justify-between border border-slate-200 px-2.5 py-1.5 bg-white"
                  >
                    <span className="font-sans text-slate-700">{row.op}</span>
                    <span className="text-slate-900">
                      {bitsToBinary6(row.bits)} → <span className="text-blue-700 font-semibold">Gate {targetGate?.gate ?? '?'}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Row 3: Recursive Multi-Line Discourse Parser & Bantu Relational Morphology Kernel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recursive Multi-Line Grammar Parser (Part I §8) */}
        <section className="lg:col-span-6 bg-white border border-slate-200 p-5 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Recursive Multi-Line Grammar Parser (Part I §8)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Newlines participate in multi-line continuations; unexpected tokens raise explicit line:col errors.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDiscourseText('G25.L2 -> MOVEMENT\n+ HEX_END')}
              className="border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-800 hover:bg-rose-100 whitespace-nowrap"
            >
              Inject HEX_END Error
            </button>
          </div>

          <textarea
            value={discourseText}
            onChange={(e) => setDiscourseText(e.target.value)}
            rows={4}
            className="w-full border border-slate-300 bg-slate-50 p-3 text-xs font-mono text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
          />

          {grammarResult.ok ? (
            <div className="bg-slate-50 border border-slate-200 p-3 text-xs font-mono space-y-1.5">
              <div className="text-emerald-700 font-semibold">
                PARSED OK · {grammarResult.tokens.length} tokens · {grammarResult.multiLineContinuations} multi-line continuations
              </div>
              <pre className="overflow-x-auto text-[11px] text-slate-700 max-h-40">
                {JSON.stringify(grammarResult.ast, null, 2)}
              </pre>
            </div>
          ) : (
            <div className="border border-rose-300 bg-rose-50 p-3 text-xs font-mono text-rose-900 space-y-1">
              <div className="font-semibold">{grammarResult.error.code}</div>
              <div>{grammarResult.error.message}</div>
            </div>
          )}
        </section>

        {/* Bantu Relational Morphology Kernel (Spec §30 / §42 / §61) */}
        <section className="lg:col-span-6 bg-white border border-slate-200 p-5 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Bantu Relational Morphology Kernel (Spec §42 / §61)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Language-specific concord verification (Swahili & Runyakitara) with strict Tone separation.
              </p>
            </div>
            <select
              value={bantuLang}
              onChange={(e) => {
                const lang = e.target.value as 'Swahili' | 'Runyakitara';
                setBantuLang(lang);
                setBantuPhrase(lang === 'Swahili' ? 'kitabu anasoma' : 'ekitabo arisoma');
              }}
              className="border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-900"
            >
              <option value="Swahili">Swahili Pack</option>
              <option value="Runyakitara">Runyakitara Pack</option>
            </select>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={bantuPhrase}
              onChange={(e) => setBantuPhrase(e.target.value)}
              className="flex-1 border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-mono text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setBantuPhrase(bantuLang === 'Swahili' ? 'kitabu kinasoma' : 'ekitabo kirisoma')}
              className="border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              Load Valid Pair
            </button>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-3 text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900">{bantuResult.classLabel}</span>
              <span
                className={`font-mono font-semibold ${
                  bantuResult.concordValid ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {bantuResult.concordValid ? 'CONCORD VALID' : 'CONCORD CONFLICT DETECTED'}
              </span>
            </div>
            <div className="font-mono text-slate-700">
              Root: -{bantuResult.root} · Required Subject Prefix: {bantuResult.subjectPrefix} · Ext: {bantuResult.verbalExtension}
            </div>
            {bantuResult.conflictDetail && (
              <div className="text-amber-900 bg-amber-50 border border-amber-200 p-2">
                {bantuResult.conflictDetail} → Repaired: <span className="font-mono font-semibold">{bantuResult.repairedForm}</span>
              </div>
            )}
            <div className="text-slate-600 pt-1 border-t border-slate-200">
              <div>{bantuResult.linguisticToneNote}</div>
              <div className="text-slate-500 mt-0.5">{bantuResult.hdToneSeparationNote}</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
