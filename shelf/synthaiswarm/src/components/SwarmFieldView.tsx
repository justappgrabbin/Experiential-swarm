import React, { useState } from 'react';
import { Play, RotateCcw, Send, ThumbsDown, ThumbsUp } from 'lucide-react';
import {
  ConstitutionChart,
  CornerDimension,
  Dimension,
  IndividualizedLanguageModel,
  LlmInferenceTrace,
  NsnfFieldState,
  SwarmParticle,
} from '../types/synthia';
import { serializeAddress } from '../engine/address';
import { DIMENSION_META, GATE_BY_NUMBER } from '../engine/gates64';
import { CORNER_COORDS, isMaskBitSet, TIER_BUDGETS } from '../engine/swarmAndField';

interface SwarmFieldViewProps {
  chart: ConstitutionChart;
  field: NsnfFieldState;
  model: IndividualizedLanguageModel;
  lastTrace: LlmInferenceTrace | null;
  onStepSwarm: (tier?: 1 | 2 | 3 | 4 | 5) => void;
  onChangeTier: (tier: 1 | 2 | 3 | 4 | 5) => void;
  onRunContact: (
    text: string,
    speakerDimension: Dimension,
    ablationMode: LlmInferenceTrace['ablationMode'],
    bantuLanguage: 'Swahili' | 'Runyakitara',
  ) => void;
  onApplyFeedback: (reward: 1 | -1, targetToken: string) => void;
  onResetField: () => void;
}

const ALL_DIMS: Dimension[] = ['Movement', 'Evolution', 'Being', 'Design', 'Space'];
const CORNERS: CornerDimension[] = ['Evolution', 'Design', 'Being', 'Movement'];

export const SwarmFieldView: React.FC<SwarmFieldViewProps> = ({
  chart,
  field,
  model,
  lastTrace,
  onStepSwarm,
  onChangeTier,
  onRunContact,
  onApplyFeedback,
  onResetField,
}) => {
  const [selectedParticleId, setSelectedParticleId] = useState<string>(field.particles[0]?.id ?? '');
  const [contactInput, setContactInput] = useState<string>('kitabu kinasoma movement structure memory form');
  const [speakerDim, setSpeakerDim] = useState<Dimension>('Movement');
  const [ablationMode, setAblationMode] = useState<LlmInferenceTrace['ablationMode']>('full_individualized');
  const [bantuLang, setBantuLang] = useState<'Swahili' | 'Runyakitara'>('Swahili');
  const [showSubthresholdBonds, setShowSubthresholdBonds] = useState<boolean>(false);

  const selectedParticle: SwarmParticle | undefined =
    field.particles.find((p) => p.id === selectedParticleId) ?? field.particles[0];

  const visibleBonds = field.bonds.filter((b) => (showSubthresholdBonds ? true : b.isVisible));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    onRunContact(contactInput, speakerDim, ablationMode, bantuLang);
  };

  return (
    <div className="space-y-6">
      {/* Top Quantitative Instrument Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="text-xs font-medium text-slate-500">Swarm Tick / Leading</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-mono font-semibold tabular-nums text-slate-900">
              {field.tick}
            </span>
            <span className="text-xs font-mono text-blue-700">{field.leadingDimension}</span>
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            {DIMENSION_META[field.leadingDimension].keynote} · {DIMENSION_META[field.leadingDimension].axWord}
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-slate-500">Sparse Active Slots</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-2xl font-mono font-semibold tabular-nums text-slate-900">
              {field.activeSlotCount}
            </span>
            <span className="text-xs font-mono text-slate-500">/ 320</span>
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            Tier {field.tier} · {field.lastMacs} MACs
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-slate-500">Emergent Space Coherence</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-2xl font-mono font-semibold tabular-nums text-slate-900">
              {(field.emergentSpaceCoherence * 100).toFixed(1)}
            </span>
            <span className="text-xs font-mono text-slate-500">%</span>
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            Self/Other Δ {field.selfOtherDifferentiation.toFixed(2)}
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-slate-500">Visible Harmonic Bonds</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-2xl font-mono font-semibold tabular-nums text-slate-900">
              {field.bonds.filter((b) => b.isVisible).length}
            </span>
            <span className="text-xs font-mono text-slate-500">/ {field.bonds.length}</span>
          </div>
          <div className="mt-0.5 text-xs text-slate-500">
            Threshold ≥ 3 · {chart.emergentChannels.length} Hamming-1 ch
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-slate-500">Connected Single LLM</div>
          <div className="mt-1 text-sm font-mono font-semibold text-slate-900 truncate" title={model.modelId}>
            {model.modelId}
          </div>
          <div className="mt-0.5 text-xs font-mono text-slate-500">
            {model.resources.selectedPrecision} · {model.neuralNetSpec.memoryFootprintKb} KB
          </div>
        </div>
      </div>

      {/* Main Asymmetric Split: Left Controls & Contact Loop | Right 4-Corner Diamond + Single LLM Topology */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Control Column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Contact Execution Form */}
          <section className="bg-white border border-slate-200 p-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h2 className="text-sm font-semibold text-slate-900">Contact & Swarm-to-LLM Probe</h2>
              <span className="text-xs font-mono text-slate-500">Local Control</span>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Contact Input (MESSY Front Door)
                </label>
                <textarea
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  rows={2}
                  className="w-full border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                  placeholder="Enter contact text or Bantu phrase (e.g. kitabu kinasoma movement)..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Speaker Dimension Filter
                  </label>
                  <select
                    value={speakerDim}
                    onChange={(e) => setSpeakerDim(e.target.value as Dimension)}
                    className="w-full border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {ALL_DIMS.map((d) => (
                      <option key={d} value={d}>
                        {d} ({DIMENSION_META[d].vowel})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Bantu Concord Pack
                  </label>
                  <select
                    value={bantuLang}
                    onChange={(e) => setBantuLang(e.target.value as 'Swahili' | 'Runyakitara')}
                    className="w-full border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="Swahili">Swahili</option>
                    <option value="Runyakitara">Runyakitara</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Spec §73 Address Condition (Ablation Control)
                </label>
                <select
                  value={ablationMode}
                  onChange={(e) => setAblationMode(e.target.value as LlmInferenceTrace['ablationMode'])}
                  className="w-full border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  <option value="full_individualized">Full Individualized Address (Intact)</option>
                  <option value="address_omitted">Address Omitted (Context-Only Baseline)</option>
                  <option value="address_shuffled">Address Shuffled (Perturbed Control)</option>
                </select>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" />
                  Run Contact Pass
                </button>
                <button
                  type="button"
                  onClick={() => onStepSwarm()}
                  className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  Step
                </button>
                <button
                  type="button"
                  onClick={onResetField}
                  title="Reset Swarm Field"
                  className="inline-flex items-center justify-center border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </section>

          {/* Sparse Compute Tier Controls */}
          <section className="bg-white border border-slate-200 p-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h2 className="text-sm font-semibold text-slate-900">Sparse Activation Tier (Spec §6)</h2>
              <span className="text-xs font-mono text-slate-500">
                Budget ≤ {TIER_BUDGETS[field.tier].maxActiveSlots} slots
              </span>
            </div>

            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {([1, 2, 3, 4, 5] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => onChangeTier(t)}
                  className={`py-2 text-xs font-mono font-medium border transition-colors ${
                    field.tier === t
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  T{t}
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-xs text-slate-600">
              {TIER_BUDGETS[field.tier].label} · {TIER_BUDGETS[field.tier].messageRounds} message-passing rounds
            </p>

            {/* 4-Corner Observer Softmax Weights */}
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
              <div className="text-xs font-medium text-slate-700">D5 Observer Softmax Over 4 Corners</div>
              {CORNERS.map((c) => {
                const pct = field.observerSoftmax[c] * 100;
                return (
                  <div key={c} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-700">
                        {c} <span className="text-slate-400">/ {DIMENSION_META[c].micro}</span>
                      </span>
                      <span className="font-mono tabular-nums text-slate-900">{pct.toFixed(1)}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full transition-all duration-150"
                        style={{ width: `${pct}%`, backgroundColor: DIMENSION_META[c].colorHex }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Selected Swarm Particle Inspector */}
          {selectedParticle && (
            <section className="bg-white border border-slate-200 p-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-sm font-semibold text-slate-900">Particle Inspector</h2>
                <span className="text-xs font-mono text-slate-500">
                  {selectedParticle.swarmType === 'SwarmA_PSO' ? 'Swarm A · PSO' : 'Swarm B · GA'}
                </span>
              </div>

              <div className="mt-3 space-y-2 text-xs">
                <div className="font-mono text-slate-900 bg-slate-50 border border-slate-200 p-2 break-all">
                  {serializeAddress(selectedParticle.address)}
                </div>

                <div className="grid grid-cols-2 gap-y-1.5 gap-x-3 pt-1">
                  <div>
                    <span className="text-slate-500">Corner:</span>{' '}
                    <span className="font-medium text-slate-900">{selectedParticle.corner}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Visibility:</span>{' '}
                    <span className={selectedParticle.isVisible ? 'font-medium text-emerald-700' : 'text-slate-600'}>
                      {selectedParticle.isVisible ? `Visible (L${selectedParticle.unlockedLevel})` : `Latent (${selectedParticle.connectionCount}/3)`}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">3-2-1 Pack:</span>{' '}
                    <span className="font-mono text-slate-900">
                      [{selectedParticle.pack.p1.toString(2).padStart(2, '0')},
                      {selectedParticle.pack.p2.toString(2).padStart(2, '0')},
                      {selectedParticle.pack.p3.toString(2).padStart(2, '0')}] → 6b:{selectedParticle.pack.hexagram6Bit.toString(2).padStart(6, '0')}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Widths:</span>{' '}
                    <span className="font-mono text-slate-900">
                      4b:0x{selectedParticle.pack.width4Bit.toString(16).toUpperCase()} / 8b:0x{selectedParticle.pack.width8Bit.toString(16).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Opcode / NATO:</span>{' '}
                    <span className="font-mono text-slate-900">
                      {selectedParticle.asciiOpcode} ({selectedParticle.opcodeAction}) · {selectedParticle.natoCodeword}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Glyph / Gem:</span>{' '}
                    <span className="font-mono text-slate-900">
                      {selectedParticle.unicodeGlyph} · {selectedParticle.gematriaValue} (root {selectedParticle.digitalRoot})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Arc Freq / Hue:</span>{' '}
                    <span className="font-mono text-slate-900">
                      {selectedParticle.frequencyHz} Hz · {selectedParticle.hueDeg}°
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Hex State:</span>{' '}
                    <span className="font-mono text-slate-900">{selectedParticle.hexCode}</span>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Right Main Stage: 4-Corner Diamond + Emergent Space + Connected Single LLM */}
        <div className="lg:col-span-8 space-y-6">
          <section className="bg-white border border-slate-200 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Four-Corner Native Swarm & Single Individualized Language Model Bridge
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Four dimensional corners compute locally inside the swarm; Space emerges at center; swarm connects to one Model Maker LLM.
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSubthresholdBonds}
                  onChange={(e) => setShowSubthresholdBonds(e.target.checked)}
                  className="accent-blue-600"
                />
                Show sub-threshold bonds (&lt;3)
              </label>
            </div>

            {/* Interactive SVG Topology Viewport */}
            <div className="mt-4 bg-slate-50 border border-slate-200 overflow-x-auto">
              <svg
                viewBox="0 0 840 420"
                className="w-full h-auto min-w-[640px] cursor-crosshair select-none"
                role="img"
                aria-label="Four-corner native swarm diamond connected to the single individualized language model"
              >
                {/* Subtle laboratory grid */}
                <defs>
                  <pattern id="lab-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="840" height="420" fill="url(#lab-grid)" />

                {/* Emergent Diamond Edge-Connectors (Locked Spec §3.1) */}
                {field.diamondConnectors.map((edge) => {
                  const a = CORNER_COORDS[edge.cornerA];
                  const b = CORNER_COORDS[edge.cornerB];
                  const mx = (a.x + b.x) / 2;
                  const my = (a.y + b.y) / 2;
                  return (
                    <g key={edge.id}>
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke="#94a3b8"
                        strokeWidth={1 + edge.computedIntensity * 2}
                        strokeDasharray="4 3"
                      />
                      <rect
                        x={mx - 58}
                        y={my - 14}
                        width={116}
                        height={28}
                        fill="#ffffff"
                        stroke="#cbd5e1"
                        strokeWidth="1"
                      />
                      <text
                        x={mx}
                        y={my - 2}
                        textAnchor="middle"
                        className="fill-slate-800 text-[9px] font-mono font-semibold"
                      >
                        {edge.computedRelation} ({edge.computedIntensity.toFixed(2)})
                      </text>
                      <text
                        x={mx}
                        y={my + 9}
                        textAnchor="middle"
                        className="fill-slate-500 text-[8px] font-mono"
                      >
                        ref: {edge.referencePhysicsPrior}/{edge.referenceHumanPrior}
                      </text>
                    </g>
                  );
                })}

                {/* Visible Harmonic Bonds between Swarm Particles */}
                {visibleBonds.slice(0, 70).map((bond) => {
                  const s = field.particles.find((p) => p.id === bond.sourceId);
                  const t = field.particles.find((p) => p.id === bond.targetId);
                  if (!s || !t) return null;
                  return (
                    <line
                      key={bond.id}
                      x1={s.x}
                      y1={s.y}
                      x2={t.x}
                      y2={t.y}
                      stroke={bond.isVisible ? '#2563eb' : '#cbd5e1'}
                      strokeOpacity={bond.isVisible ? 0.32 : 0.25}
                      strokeWidth={bond.isVisible ? 1.2 : 0.7}
                    />
                  );
                })}

                {/* Bidirectional Swarm -> Single Individualized LLM Conduit */}
                <line
                  x1={345}
                  y1={210}
                  x2={615}
                  y2={210}
                  stroke="#2563eb"
                  strokeWidth="2.5"
                />
                <polygon points="615,210 605,204 605,216" fill="#2563eb" />
                <polygon points="345,210 355,204 355,216" fill="#0d9488" />
                <rect x={422} y={182} width={144} height={22} fill="#ffffff" stroke="#93c5fd" strokeWidth="1" />
                <text x={494} y={196} textAnchor="middle" className="fill-blue-800 text-[9px] font-mono font-semibold">
                  4-Corner Swarm Packet ↔
                </text>
                <text x={494} y={226} textAnchor="middle" className="fill-slate-600 text-[8.5px] font-mono">
                  Above-Base Exchange Only (§51)
                </text>

                {/* Emergent Space at Diamond Center (Not a 5th Corner!) */}
                <circle
                  cx={300}
                  cy={210}
                  r={44}
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <text x={300} y={202} textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold">
                  Emergent Space
                </text>
                <text x={300} y={214} textAnchor="middle" className="fill-slate-500 text-[8.5px] font-mono">
                  Personality · Axon
                </text>
                <text x={300} y={226} textAnchor="middle" className="fill-blue-700 text-[9px] font-mono font-semibold">
                  Coh {(field.emergentSpaceCoherence * 100).toFixed(0)}%
                </text>

                {/* Four Native Swarm Corner Hubs */}
                {CORNERS.map((corner) => {
                  const pt = CORNER_COORDS[corner];
                  const meta = DIMENSION_META[corner];
                  const isLead = field.leadingDimension === corner;
                  return (
                    <g key={corner}>
                      <rect
                        x={pt.x - 62}
                        y={pt.y - 24}
                        width={124}
                        height={48}
                        fill="#ffffff"
                        stroke={isLead ? '#2563eb' : meta.colorHex}
                        strokeWidth={isLead ? 2.2 : 1.2}
                      />
                      <text x={pt.x} y={pt.y - 7} textAnchor="middle" className="fill-slate-900 text-[10.5px] font-semibold">
                        {corner} ({meta.vowel})
                      </text>
                      <text x={pt.x} y={pt.y + 5} textAnchor="middle" className="fill-slate-600 text-[8.5px] font-mono">
                        {meta.micro} · {meta.axWord}
                      </text>
                      <text x={pt.x} y={pt.y + 17} textAnchor="middle" className="fill-slate-500 text-[8px] font-mono">
                        w={(field.observerSoftmax[corner] * 100).toFixed(1)}% · τ={meta.timescaleTau}
                      </text>
                    </g>
                  );
                })}

                {/* Dual-Swarm Particles (Clickable) */}
                {field.particles.map((p) => {
                  const isSelected = selectedParticle?.id === p.id;
                  const meta = DIMENSION_META[p.corner];
                  return (
                    <g
                      key={p.id}
                      onClick={() => setSelectedParticleId(p.id)}
                      className="cursor-pointer"
                    >
                      {p.swarmType === 'SwarmA_PSO' ? (
                        <rect
                          x={p.x - 6}
                          y={p.y - 6}
                          width={12}
                          height={12}
                          fill={p.isVisible ? meta.colorHex : '#ffffff'}
                          stroke={isSelected ? '#0f172a' : meta.colorHex}
                          strokeWidth={isSelected ? 2.5 : 1.2}
                        />
                      ) : (
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={6.5}
                          fill={p.isVisible ? meta.colorHex : '#ffffff'}
                          stroke={isSelected ? '#0f172a' : meta.colorHex}
                          strokeWidth={isSelected ? 2.5 : 1.2}
                        />
                      )}
                      <text
                        x={p.x}
                        y={p.y + 3}
                        textAnchor="middle"
                        className={`text-[7.5px] font-mono font-semibold pointer-events-none ${
                          p.isVisible ? 'fill-white' : 'fill-slate-800'
                        }`}
                      >
                        {p.address.gate}
                      </text>
                    </g>
                  );
                })}

                {/* Single Individualized Language Model Box (Amendment) */}
                <g>
                  <rect
                    x={618}
                    y={64}
                    width={204}
                    height={292}
                    fill="#ffffff"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                  <rect x={618} y={64} width={204} height={32} fill="#0f172a" />
                  <text x={720} y={84} textAnchor="middle" className="fill-white text-[10.5px] font-semibold">
                    Single Individualized LLM
                  </text>

                  <text x={630} y={114} className="fill-slate-500 text-[8.5px] font-mono">
                    ID: {model.modelId}
                  </text>
                  <text x={630} y={128} className="fill-slate-800 text-[9px] font-mono font-semibold">
                    Constitution: {model.constitutionalFingerprint}
                  </text>
                  <text x={630} y={142} className="fill-blue-700 text-[9px] font-mono">
                    Precision: {model.resources.selectedPrecision} · d={model.neuralNetSpec.dModel}
                  </text>
                  <text x={630} y={156} className="fill-slate-600 text-[8.5px] font-mono">
                    Params: {model.neuralNetSpec.parameterCount.toLocaleString()} ({model.neuralNetSpec.memoryFootprintKb} KB)
                  </text>

                  {/* Co-producing subsystems inside Model Maker */}
                  <line x1={630} y1={170} x2={810} y2={170} stroke="#e2e8f0" strokeWidth="1" />
                  <text x={630} y={186} className="fill-slate-900 text-[9.5px] font-semibold">
                    Model Maker Subsystems
                  </text>

                  <rect x={630} y={196} width={180} height={36} fill="#f8fafc" stroke="#cbd5e1" />
                  <text x={638} y={211} className="fill-slate-900 text-[9px] font-semibold">
                    ATO Foundry
                  </text>
                  <text x={638} y={224} className="fill-slate-600 text-[8px] font-mono">
                    {model.atoFoundry.length} constitutional ATOs (Agent §5)
                  </text>

                  <rect x={630} y={240} width={180} height={36} fill="#f8fafc" stroke="#cbd5e1" />
                  <text x={638} y={255} className="fill-slate-900 text-[9px] font-semibold">
                    Tool Factory
                  </text>
                  <text x={638} y={268} className="fill-slate-600 text-[8px] font-mono">
                    {model.toolFactory.kleinTools.length} Klein trigrams · Bantu packs
                  </text>

                  <rect x={630} y={284} width={180} height={36} fill="#f8fafc" stroke="#cbd5e1" />
                  <text x={638} y={299} className="fill-slate-900 text-[9px] font-semibold">
                    Neural Net Maker
                  </text>
                  <text x={638} y={312} className="fill-slate-600 text-[8px] font-mono">
                    {model.neuralNetSpec.weightChecksum} · Δ={model.cumulativeLossDelta}
                  </text>

                  <text x={630} y={342} className="fill-slate-500 text-[8px] font-mono">
                    Updates: {model.trainingSteps} · Vocab: {model.vocabulary.length}
                  </text>
                </g>
              </svg>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Square nodes = Swarm A (PSO Logic) · Circle nodes = Swarm B (GA Form) · Filled = Visible (≥3 bonds)</span>
              <span>Click any particle node to inspect its 13-coordinate address</span>
            </div>
          </section>

          {/* Latest Swarm -> Single LLM Inference Trace & Feedback Loop */}
          {lastTrace && (
            <section className="bg-white border border-slate-200 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Individualized Model Readout & Observe→Learn Trace
                  </h2>
                  <div className="text-xs font-mono text-slate-500 mt-0.5">
                    {lastTrace.requestId} · {lastTrace.precisionUsed} · {lastTrace.macsExecuted.toLocaleString()} MACs · {lastTrace.latencyMs} ms · u={lastTrace.uncertainty}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onApplyFeedback(1, lastTrace.derivedTokens[0] ?? 'movement')}
                    className="inline-flex items-center gap-1.5 border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800 hover:bg-emerald-100 transition-colors whitespace-nowrap"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Verify & Reinforce
                  </button>
                  <button
                    type="button"
                    onClick={() => onApplyFeedback(-1, lastTrace.derivedTokens[0] ?? 'movement')}
                    className="inline-flex items-center gap-1.5 border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-100 transition-colors whitespace-nowrap"
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                    Correct & Update Weights
                  </button>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-3.5 text-sm leading-relaxed text-slate-900">
                {lastTrace.outputText}
              </div>

              {lastTrace.investigationTriggered && lastTrace.investigationAction && (
                <div className="border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                  <span className="font-semibold">Investigation Active (Uncertainty ≠ Rejection):</span>{' '}
                  {lastTrace.investigationAction}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <div className="font-semibold text-slate-800">Attributable Address Contributors (Spec §68)</div>
                  <ul className="space-y-1 font-mono text-slate-700">
                    {lastTrace.topContributingAddressFields.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1.5">
                  <div className="font-semibold text-slate-800">AUTOLING Route (WHY → WHEN → WHERE → WHAT → WHO)</div>
                  <div className="space-y-0.5 text-slate-700">
                    <div><span className="font-mono text-slate-500">WHY:</span> {lastTrace.swarmPacket.pipelineRoute.why}</div>
                    <div><span className="font-mono text-slate-500">WHAT:</span> {lastTrace.swarmPacket.pipelineRoute.what}</div>
                    <div><span className="font-mono text-slate-500">WHO:</span> {lastTrace.swarmPacket.pipelineRoute.who}</div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <div className="text-xs font-semibold text-slate-800 mb-2">
                  Observe → Interpret → Investigate → Verify → Adapt → Learn
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {lastTrace.loopSteps.map((ls) => (
                    <div key={ls.step} className="bg-slate-50 border border-slate-200 p-2.5">
                      <div className="text-xs font-mono font-semibold text-blue-700">{ls.step}</div>
                      <div className="text-xs text-slate-700 mt-1">{ls.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Bottom Instrumentation: 5 x 64 NSNF Activation Matrix + Emergent 9 Centers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 5 x 64 Gate Slot Heatmap */}
        <section className="lg:col-span-7 bg-white border border-slate-200 p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                5 × 64 Nested State-Space Neural Field (320-Bit Activation Masks)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                State identifiers (30 bits) and 64-bit activation masks (320 bits) remain strictly separate from weights & topology (Spec §3).
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-600">
              {field.activeSlotCount} active / 320
            </span>
          </div>

          <div className="mt-4 space-y-2.5 overflow-x-auto">
            {ALL_DIMS.map((dim) => {
              const mask = field.activationMasks[dim];
              const hexCode = field.dimensionHexCodes[dim];
              return (
                <div key={dim} className="flex items-center gap-3 min-w-[540px]">
                  <div className="w-24 shrink-0">
                    <div className="text-xs font-semibold text-slate-800">{dim}</div>
                    <div className="text-[11px] font-mono text-slate-500">
                      6b:{hexCode.toString(2).padStart(6, '0')}
                    </div>
                  </div>
                  <div className="grid grid-cols-32 gap-[2px] flex-1">
                    {Array.from({ length: 64 }, (_, i) => {
                      const active = isMaskBitSet(mask, i);
                      const gateNum = i + 1;
                      const gName = GATE_BY_NUMBER[gateNum]?.name ?? '';
                      return (
                        <div
                          key={i}
                          title={`${dim} · Gate ${gateNum} (${gName}) · ${active ? 'ACTIVE' : 'Dormant'}`}
                          className={`h-3.5 transition-colors ${
                            active ? 'bg-blue-600' : 'bg-slate-100 border border-slate-200/70'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Emergent 9 Centers (Mesh Frequency Prior Selection — Locked Spec §1.6) */}
        <section className="lg:col-span-5 bg-white border border-slate-200 p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Emergent Nine Centers (Mesh Prior Selection)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Computed live by arc-frequency proximity to mesh priors (Locked Spec §1.6 · provisional).
              </p>
            </div>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-medium">
                  <th className="py-1.5 pr-2">Center</th>
                  <th className="py-1.5 px-2 font-mono">Prior Hz</th>
                  <th className="py-1.5 px-2 font-mono">Act</th>
                  <th className="py-1.5 px-2 font-mono">Coh</th>
                  <th className="py-1.5 pl-2">Selected Gates</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {field.emergentCenters.map((c) => (
                  <tr key={c.centerId} className="hover:bg-slate-50">
                    <td className="py-1.5 pr-2 font-sans font-medium text-slate-800">{c.name}</td>
                    <td className="py-1.5 px-2 text-slate-600">{c.meshReferenceFreqHz.toFixed(0)}</td>
                    <td className="py-1.5 px-2 text-slate-900">{c.activation.toFixed(2)}</td>
                    <td className="py-1.5 px-2 text-blue-700">{(c.coherence * 100).toFixed(0)}%</td>
                    <td className="py-1.5 pl-2 text-slate-600">
                      {c.matchedGates.length > 0 ? c.matchedGates.slice(0, 5).join(', ') : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
