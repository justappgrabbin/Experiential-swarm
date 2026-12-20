import React from 'react';
import { FlaskConical } from 'lucide-react';
import {
  BenchmarkComparison,
  CapabilityLedgerEntry,
  HypothesisRecord,
  VerificationTestResult,
} from '../types/synthia';

interface ExperimentsViewProps {
  testResults: VerificationTestResult[];
  benchmark: BenchmarkComparison | null;
  hypotheses: HypothesisRecord[];
  capabilityLedger: CapabilityLedgerEntry[];
  onRunVerificationSuite: () => void;
}

export const ExperimentsView: React.FC<ExperimentsViewProps> = ({
  testResults,
  benchmark,
  hypotheses,
  capabilityLedger,
  onRunVerificationSuite,
}) => {
  const passedCount = testResults.filter((t) => t.passed).length;

  return (
    <div className="space-y-6">
      {/* Verification Suite Header & Trigger */}
      <section className="bg-white border border-slate-200 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Executable Verification Suite & Comparative Benchmarks
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Runs live in-browser assertions across V05-02 Yijing invariants, strict DMSA rejection, SPEC-2 Klein compliance, Base partition privacy, Bantu concord, sparse vs. dense MACs, and Spec §73 address ablations.
            </p>
          </div>
          <button
            type="button"
            onClick={onRunVerificationSuite}
            className="inline-flex items-center gap-2 bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Run Verification Suite
          </button>
        </div>

        {/* Benchmark Summary Strip */}
        {benchmark && (
          <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <div className="text-xs text-slate-500">Verification Pass Rate</div>
              <div className="mt-1 text-2xl font-mono font-semibold tabular-nums text-emerald-700">
                {passedCount} / {testResults.length}
              </div>
              <div className="text-xs text-slate-500">Live browser assertions</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Sparse vs Dense MAC Reduction</div>
              <div className="mt-1 text-2xl font-mono font-semibold tabular-nums text-blue-700">
                {benchmark.macReductionPct}%
              </div>
              <div className="text-xs font-mono text-slate-500">
                {benchmark.sparseMacs} vs {benchmark.denseMacs} MACs
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Active Slot Ratio</div>
              <div className="mt-1 text-2xl font-mono font-semibold tabular-nums text-slate-900">
                {benchmark.sparseActiveSlots} / {benchmark.denseActiveSlots}
              </div>
              <div className="text-xs font-mono text-slate-500">Tier {benchmark.sparseTier} sparse budget</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Address Omitted Divergence</div>
              <div className="mt-1 text-2xl font-mono font-semibold tabular-nums text-slate-900">
                {benchmark.addressOmittedDivergence}%
              </div>
              <div className="text-xs font-mono text-slate-500">
                Shuffled Δ: {benchmark.addressShuffledDivergence}%
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Quantized Model Footprint</div>
              <div className="mt-1 text-2xl font-mono font-semibold tabular-nums text-slate-900">
                {benchmark.modelFootprintKb} KB
              </div>
              <div className="text-xs font-mono text-slate-500">
                {benchmark.precisionBytesPerParam} B/param
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Executable Test Results Table */}
      <section className="bg-white border border-slate-200 p-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">Verification Assertions</h3>
          <span className="text-xs font-mono text-slate-500">
            {testResults.length > 0 ? `${passedCount} passed · ${testResults.length - passedCount} failed` : 'Not executed yet'}
          </span>
        </div>

        {testResults.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Select &ldquo;Run Verification Suite&rdquo; above to execute live assertions and collect benchmark measurements.
          </div>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-medium">
                  <th className="py-2 pr-3 font-mono">ID</th>
                  <th className="py-2 px-3">Spec Ref</th>
                  <th className="py-2 px-3">Verification Test</th>
                  <th className="py-2 px-3">Status</th>
                  <th className="py-2 px-3 font-mono">Time</th>
                  <th className="py-2 pl-3">Observed Evidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {testResults.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900 whitespace-nowrap">{t.id}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-500 whitespace-nowrap">{t.specRef}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-slate-900">{t.name}</div>
                      <div className="text-slate-500 mt-0.5">{t.assertionSummary}</div>
                    </td>
                    <td className="py-2.5 px-3 font-mono font-semibold whitespace-nowrap">
                      <span className={t.passed ? 'text-emerald-700' : 'text-rose-700'}>
                        {t.passed ? 'PASS' : 'FAIL'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono tabular-nums text-slate-600 whitespace-nowrap">
                      {t.durationMs} ms
                    </td>
                    <td className="py-2.5 pl-3 font-mono text-slate-700">{t.evidenceDetail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Comparative Sparse vs Dense Visual Bar Chart */}
      {benchmark && (
        <section className="bg-white border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-900 pb-3 border-b border-slate-100">
            Spec §10 & §73 Comparative Profile (Sparse NSNF vs. Dense Baseline & Address Ablations)
          </h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="text-xs font-medium text-slate-700">Compute Cost (Multiply-Accumulate Operations)</div>
              <div className="space-y-2 text-xs font-mono">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-800">Sparse 5×64 Field (Tier {benchmark.sparseTier})</span>
                    <span className="tabular-nums text-blue-700 font-semibold">{benchmark.sparseMacs} MACs</span>
                  </div>
                  <div className="h-3 bg-slate-100 w-full">
                    <div
                      className="h-full bg-blue-600"
                      style={{ width: `${Math.max(4, (benchmark.sparseMacs / Math.max(1, benchmark.denseMacs)) * 100)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-600">Dense Always-Active Baseline (320 slots)</span>
                    <span className="tabular-nums text-slate-700">{benchmark.denseMacs} MACs</span>
                  </div>
                  <div className="h-3 bg-slate-100 w-full">
                    <div className="h-full bg-slate-500 w-full" />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-medium text-slate-700">Spec §73 Address Conditioning Ablation (Token Divergence)</div>
              <div className="space-y-2 text-xs font-mono">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-800">Address Omitted vs Full Intact</span>
                    <span className="tabular-nums text-teal-700 font-semibold">{benchmark.addressOmittedDivergence}% Δ</span>
                  </div>
                  <div className="h-3 bg-slate-100 w-full">
                    <div className="h-full bg-teal-600" style={{ width: `${benchmark.addressOmittedDivergence}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-800">Address Shuffled vs Full Intact</span>
                    <span className="tabular-nums text-amber-700 font-semibold">{benchmark.addressShuffledDivergence}% Δ</span>
                  </div>
                  <div className="h-3 bg-slate-100 w-full">
                    <div className="h-full bg-amber-600" style={{ width: `${benchmark.addressShuffledDivergence}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Formal Hypothesis Registry (Pure Synthia Appendix B) */}
      <section className="bg-white border border-slate-200 p-5">
        <div className="pb-3 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            Formal Hypothesis Registry (Pure Synthia Appendix B)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Distinguishes architectural mechanisms from empirical hypotheses; unresolved items trigger investigation rather than silent rejection.
          </p>
        </div>

        <div className="mt-3 divide-y divide-slate-100">
          {hypotheses.map((h) => (
            <div key={h.id} className="py-3 grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs">
              <div className="lg:col-span-3">
                <div className="font-semibold text-slate-900">{h.code}</div>
                <div className="mt-1 font-mono text-slate-500">
                  {h.evidenceLabel} · status: <span className="text-blue-700 font-semibold">{h.status}</span>
                </div>
              </div>
              <div className="lg:col-span-5 space-y-1">
                <div className="text-slate-800">{h.claim}</div>
                <div className="text-slate-500">Null: {h.nullHypothesis}</div>
              </div>
              <div className="lg:col-span-4 space-y-1 font-mono">
                <div className="text-slate-600">Threshold: {h.threshold}</div>
                <div className="text-slate-900">Observed: {h.observedEvidence}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Capability Status Ledger (Spec §45 & §67) */}
      <section className="bg-white border border-slate-200 p-5">
        <div className="pb-3 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            Capability Status Ledger (Spec §45 & §67)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Honest five-stage rubric separating SPECIFIED, IMPLEMENTED, CONNECTED, TESTED, and USABLE capabilities.
          </p>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-medium">
                <th className="py-2 pr-3">Capability</th>
                <th className="py-2 px-3 font-mono">Stage</th>
                <th className="py-2 px-3 font-mono">Evidence Path</th>
                <th className="py-2 pl-3">Audit Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {capabilityLedger.map((entry) => (
                <tr key={entry.capability}>
                  <td className="py-2 pr-3 font-medium text-slate-900">{entry.capability}</td>
                  <td className="py-2 px-3 font-mono font-semibold whitespace-nowrap">
                    <span
                      className={
                        entry.stage === 'USABLE'
                          ? 'text-emerald-700'
                          : entry.stage === 'SPECIFIED'
                            ? 'text-amber-700'
                            : 'text-blue-700'
                      }
                    >
                      {entry.stage}
                    </span>
                  </td>
                  <td className="py-2 px-3 font-mono text-slate-600 whitespace-nowrap">{entry.evidencePath}</td>
                  <td className="py-2 pl-3 text-slate-600">{entry.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
