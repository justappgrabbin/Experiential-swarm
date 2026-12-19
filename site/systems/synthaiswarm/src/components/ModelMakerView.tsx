import React from 'react';
import { Cpu, RefreshCw } from 'lucide-react';
import {
  ConstitutionChart,
  HardwareResourceProfile,
  IndividualizedLanguageModel,
} from '../types/synthia';

interface ModelMakerViewProps {
  chart: ConstitutionChart;
  model: IndividualizedLanguageModel;
  onChangeResourceTier: (tier: HardwareResourceProfile['overrideTier']) => void;
  onRecompileModel: () => void;
}

const RESOURCE_TIERS: Array<{
  id: HardwareResourceProfile['overrideTier'];
  label: string;
  desc: string;
}> = [
  { id: 'auto', label: 'Auto-Detect Hardware', desc: 'Reads actual browser cores, memory & WebGPU/WebGL' },
  { id: 'edge_constrained', label: 'Edge Constrained (1.58-bit)', desc: 'Ternary {-1,0,+1} weights · d=32 · 2 layers' },
  { id: 'workstation', label: 'Workstation CPU (Int8)', desc: 'Symmetric Int8 quantization · d=64 · 4 layers' },
  { id: 'cluster_sim', label: 'WebGPU / High-RAM (FP16)', desc: 'Half-precision FP16 · d=128 · 6 layers' },
];

export const ModelMakerView: React.FC<ModelMakerViewProps> = ({
  chart,
  model,
  onChangeResourceTier,
  onRecompileModel,
}) => {
  const res = model.resources;

  // Sample first 24 quantized projection weights to verify real in-memory typed array values
  const weightSample = Array.from(model.projectionQuantized.slice(0, 24));

  return (
    <div className="space-y-6">
      {/* Amendment Architecture Header Summary */}
      <section className="bg-white border border-slate-200 p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <h2 className="text-base font-semibold text-slate-900">
              Model Maker — Single Individualized Language Model Compiler
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              Replaces the four separate corner LLMs with one individualized language model uniquely attributed to{' '}
              <span className="font-medium text-slate-900">{chart.birth.label}</span> ({model.constitutionalFingerprint}).
              Co-produced by the ATO Foundry, Tool Factory, and Neural Net Maker, with model size and numerical precision scaled to available computational resources.
            </p>
          </div>
          <button
            type="button"
            onClick={onRecompileModel}
            className="inline-flex items-center gap-2 bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Recompile Model
          </button>
        </div>

        {/* Quantitative Metrics Strip */}
        <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div>
            <div className="text-xs text-slate-500">Model Identifier</div>
            <div className="mt-1 text-sm font-mono font-semibold text-slate-900 truncate">{model.modelId}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Numerical Precision</div>
            <div className="mt-1 text-lg font-mono font-semibold text-blue-700">{res.selectedPrecision}</div>
            <div className="text-[11px] font-mono text-slate-500">{res.bitsPerWeight} bits / weight</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Model Size</div>
            <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-slate-900">
              {(model.neuralNetSpec.parameterCount / 1000).toFixed(1)}K
            </div>
            <div className="text-[11px] font-mono text-slate-500">d={res.dModel} · {res.numLayers} layers</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Weight Footprint</div>
            <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-slate-900">
              {model.neuralNetSpec.memoryFootprintKb} KB
            </div>
            <div className="text-[11px] font-mono text-slate-500">In-browser typed arrays</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Weight Checksum</div>
            <div className="mt-1 text-sm font-mono font-semibold text-slate-900">{model.neuralNetSpec.weightChecksum}</div>
            <div className="text-[11px] font-mono text-slate-500">{model.trainingSteps} feedback updates</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Cumulative Weight ΔL1</div>
            <div className="mt-1 text-lg font-mono font-semibold tabular-nums text-emerald-700">
              {model.cumulativeLossDelta.toFixed(4)}
            </div>
            <div className="text-[11px] font-mono text-slate-500">Verified online adaptation</div>
          </div>
        </div>
      </section>

      {/* Computational Resource Probe & Allocation Envelope */}
      <section className="bg-white border border-slate-200 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-900">
              Computational Resource Probe & Precision Allocation
            </h3>
          </div>
          <div className="text-xs font-mono text-slate-600">
            Cores: {res.logicalCores} · RAM: ~{res.deviceMemoryGb} GB · Heap: {res.estimatedHeapMb} MB · WebGPU: {res.hasWebGPU ? 'Yes' : 'No'} · WebGL: {res.hasWebGL ? 'Yes' : 'No'}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3">
          {RESOURCE_TIERS.map((tier) => {
            const active = res.overrideTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onChangeResourceTier(tier.id)}
                className={`text-left p-3 border transition-colors ${
                  active
                    ? 'border-blue-600 bg-blue-50/50'
                    : 'border-slate-200 bg-slate-50 hover:border-slate-400'
                }`}
              >
                <div className={`text-xs font-semibold ${active ? 'text-blue-800' : 'text-slate-900'}`}>
                  {tier.label}
                </div>
                <div className="mt-1 text-xs text-slate-600">{tier.desc}</div>
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-slate-600 font-mono bg-slate-50 border border-slate-200 px-3 py-2">
          Allocation Rationale: {res.rationale}
        </p>
      </section>

      {/* Three Co-Producing Subsystems Grid: ATO Foundry | Tool Factory | Neural Net Maker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1. ATO Foundry */}
        <section className="bg-white border border-slate-200 p-5 flex flex-col">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">01. ATO Foundry</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Constitutional atomic operators grounded strictly in {chart.birth.label}'s chart (Agent Constraint §5).
            </p>
          </div>

          <div className="mt-3 overflow-y-auto max-h-80 divide-y divide-slate-100">
            {model.atoFoundry.map((ato) => (
              <div key={ato.id} className="py-2 flex items-start justify-between gap-2 text-xs">
                <div>
                  <div className="font-mono font-semibold text-slate-900">
                    {ato.symbol} · Gate {ato.gate}.{ato.line}{' '}
                    <span className="font-sans font-normal text-slate-500">({ato.dimension})</span>
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">{ato.constitutionalOrigin}</div>
                </div>
                <div className="text-right font-mono shrink-0">
                  <div className="text-slate-700">{ato.packHex6.toString(2).padStart(6, '0')}</div>
                  <div className={ato.baseToneResonance ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                    {ato.amplification}x {ato.baseToneResonance ? 'Resonant' : 'Std'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Tool Factory */}
        <section className="bg-white border border-slate-200 p-5 flex flex-col">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">02. Tool Factory</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              SPEC-2 Klein Tool trigrams, local MESSY→AUTOLING→DISEMINER pipeline, and Bantu concord packs.
            </p>
          </div>

          <div className="mt-3 space-y-3 text-xs">
            <div className="bg-slate-50 border border-slate-200 p-2.5 space-y-1 font-mono">
              <div>Pipeline: {model.toolFactory.localStages.join(' → ')}</div>
              <div>Routing Order: {model.toolFactory.pipelineOrder.join(' → ')}</div>
              <div>Bantu Packs: {model.toolFactory.bantuRulePacks.join(' · ')}</div>
              <div className="text-emerald-700">Agent Constraint §5: Enforced (defined gates only)</div>
            </div>

            <div className="overflow-y-auto max-h-56 divide-y divide-slate-100">
              {model.toolFactory.kleinTools.map((kt) => (
                <div key={kt.toolId} className="py-1.5 flex items-center justify-between font-mono">
                  <span className="text-slate-900 font-medium">{kt.toolId}</span>
                  <span className="text-slate-500">
                    Gate {kt.gate} · trigram [{kt.trigram.join('')}] · {kt.dimension}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Neural Net Maker */}
        <section className="bg-white border border-slate-200 p-5 flex flex-col">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">03. Neural Net Maker</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              5D coupled state-space tensor architecture compiled to live browser typed-array weights.
            </p>
          </div>

          <div className="mt-3 space-y-3 text-xs">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-1 pr-2">Dim</th>
                  <th className="py-1 px-2 font-mono">τ</th>
                  <th className="py-1 px-2">Operator</th>
                  <th className="py-1 pl-2 font-mono">Tensor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {model.neuralNetSpec.dimensionOperators.map((op) => (
                  <tr key={op.dimension}>
                    <td className="py-1.5 pr-2 font-sans font-medium text-slate-900">{op.dimension}</td>
                    <td className="py-1.5 px-2 text-slate-600">{op.tau}</td>
                    <td className="py-1.5 px-2 font-sans text-slate-700">{op.operator}</td>
                    <td className="py-1.5 pl-2 text-blue-700">{op.tensorShape}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="pt-2 border-t border-slate-100">
              <div className="text-xs font-medium text-slate-700 mb-1.5">
                Live Quantized Weight Tensor Slice ({model.projectionQuantized.constructor.name}[0..23])
              </div>
              <div className="grid grid-cols-6 gap-1 font-mono text-[11px] tabular-nums">
                {weightSample.map((v, i) => (
                  <div
                    key={i}
                    className="bg-slate-50 border border-slate-200 px-1.5 py-1 text-center text-slate-800"
                  >
                    {Number.isInteger(v) ? v : v.toFixed(2)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
