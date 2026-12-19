import React, { useState } from 'react';
import { Download, RotateCcw, Save } from 'lucide-react';
import { ProvenanceRecord, StateSnapshot } from '../types/synthia';

interface ProvenanceViewProps {
  journal: ProvenanceRecord[];
  snapshots: StateSnapshot[];
  onSaveSnapshot: () => void;
  onRestoreSnapshot: (snapshot: StateSnapshot) => void;
  onExportBundle: () => void;
}

export const ProvenanceView: React.FC<ProvenanceViewProps> = ({
  journal,
  snapshots,
  onSaveSnapshot,
  onRestoreSnapshot,
  onExportBundle,
}) => {
  const [statusFilter, setStatusFilter] = useState<'ALL' | ProvenanceRecord['status']>('ALL');

  const filteredJournal =
    statusFilter === 'ALL' ? journal : journal.filter((r) => r.status === statusFilter);

  return (
    <div className="space-y-6">
      {/* Snapshots & Deterministic Replay Controls */}
      <section className="bg-white border border-slate-200 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Durable Snapshots & Deterministic Replay (Spec §8 / §11)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Persisted locally in browser storage with content hash verification. Landed history is append-only and never overwritten.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSaveSnapshot}
              className="inline-flex items-center gap-1.5 bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              <Save className="w-3.5 h-3.5" />
              Save Snapshot
            </button>
            <button
              type="button"
              onClick={onExportBundle}
              className="inline-flex items-center gap-1.5 border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Export JSON
            </button>
          </div>
        </div>

        {snapshots.length === 0 ? (
          <div className="py-6 text-center text-xs text-slate-500">
            No snapshots saved yet. Click &ldquo;Save Snapshot&rdquo; to checkpoint the current constitution, swarm state, and quantized model lineage.
          </div>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-medium">
                  <th className="py-2 pr-3 font-mono">Snapshot ID</th>
                  <th className="py-2 px-3 font-mono">Tick / Tier</th>
                  <th className="py-2 px-3 font-mono">Constitution</th>
                  <th className="py-2 px-3 font-mono">State Hash</th>
                  <th className="py-2 px-3 font-mono">Events</th>
                  <th className="py-2 pl-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {snapshots.map((snap) => (
                  <tr key={snap.snapshotId} className="hover:bg-slate-50">
                    <td className="py-2 pr-3 font-semibold text-slate-900">{snap.snapshotId}</td>
                    <td className="py-2 px-3 text-slate-700">
                      T={snap.tick} · Tier {snap.tier} ({snap.activeSlotCount} slots)
                    </td>
                    <td className="py-2 px-3 text-slate-700">{snap.constitutionFingerprint}</td>
                    <td className="py-2 px-3 text-blue-700">{snap.stateHash}</td>
                    <td className="py-2 px-3 text-slate-600">{snap.provenanceLength}</td>
                    <td className="py-2 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => onRestoreSnapshot(snap)}
                        className="inline-flex items-center gap-1 border border-slate-300 bg-white px-2.5 py-1 font-sans text-xs font-medium text-slate-800 hover:bg-slate-100"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Restore
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Append-Only Provenance-Aware Event & Fallback Journal (Part I §9 & Spec §46) */}
      <section className="bg-white border border-slate-200 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Append-Only Provenance & Error Journal (Part I §9)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Every operation, DMSA rejection, fallback rule, investigation, and weight update is logged with parent provenance linkage.
            </p>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1">
            {(['ALL', 'OK', 'INVESTIGATING', 'ERROR', 'FALLBACK'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 text-xs font-mono transition-colors ${
                  statusFilter === st
                    ? 'bg-white text-slate-900 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 overflow-x-auto max-h-[520px] overflow-y-auto">
          <table className="w-full text-xs text-left">
            <thead className="sticky top-0 bg-white border-b border-slate-200 text-slate-500 font-medium">
              <tr>
                <th className="py-2 pr-2 font-mono">Seq</th>
                <th className="py-2 px-2">Operation & Unit</th>
                <th className="py-2 px-2">Dim / Label</th>
                <th className="py-2 px-2 font-mono">Status</th>
                <th className="py-2 pl-2">Result / Error / Fallback Provenance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[...filteredJournal].reverse().map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50 align-top">
                  <td className="py-2 pr-2 font-mono tabular-nums text-slate-500 whitespace-nowrap">
                    #{rec.sequence}
                  </td>
                  <td className="py-2 px-2">
                    <div className="font-mono font-semibold text-slate-900">{rec.operation}</div>
                    <div className="text-[11px] text-slate-500">
                      {rec.responsibleUnit} · parent: {rec.parentId ?? 'root'}
                    </div>
                  </td>
                  <td className="py-2 px-2 whitespace-nowrap">
                    <div className="text-slate-800">{rec.dimensionalFrame}</div>
                    <div className="text-[11px] font-mono text-slate-500">{rec.evidenceLabel}</div>
                  </td>
                  <td className="py-2 px-2 font-mono font-semibold whitespace-nowrap">
                    <span
                      className={
                        rec.status === 'OK'
                          ? 'text-emerald-700'
                          : rec.status === 'ERROR'
                            ? 'text-rose-700'
                            : 'text-amber-700'
                      }
                    >
                      {rec.status}
                    </span>
                  </td>
                  <td className="py-2 pl-2 text-slate-700">
                    <div>{rec.resultSummary}</div>
                    {rec.errorEncountered && (
                      <div className="mt-1 font-mono text-rose-800">Error: {rec.errorEncountered}</div>
                    )}
                    {rec.fallbackRule && (
                      <div className="mt-1 font-mono text-amber-800">
                        Fallback: {rec.fallbackRule} ({rec.fallbackReason})
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
