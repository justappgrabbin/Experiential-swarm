/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BenchmarkComparison,
  BirthInput,
  ConstitutionChart,
  Dimension,
  DmsaValidationError,
  HardwareResourceProfile,
  HypothesisRecord,
  IndividualizedLanguageModel,
  LlmInferenceTrace,
  NsnfFieldState,
  ProvenanceRecord,
  StateSnapshot,
  VerificationTestResult,
} from './types/synthia';
import { calculateConstitutionChart, fnv1aHash } from './engine/address';
import { KleinToolEngine } from './engine/kleinAndBantu';
import { initializeNsnfField, stepNsnfField, updateNeuralCell } from './engine/swarmAndField';
import {
  applyModelFeedbackUpdate,
  compileIndividualizedModel,
  runSwarmConnectedInference,
} from './engine/modelMaker';
import {
  createInitialHypotheses,
  getCapabilityStatusLedger,
  runExecutableVerificationSuite,
} from './engine/experiments';
import { SwarmFieldView } from './components/SwarmFieldView';
import { ModelMakerView } from './components/ModelMakerView';
import { OntologyGrammarView } from './components/OntologyGrammarView';
import { ExperimentsView } from './components/ExperimentsView';
import { ProvenanceView } from './components/ProvenanceView';

type LabTab = 'swarm' | 'model' | 'ontology' | 'experiments' | 'provenance';

const STORAGE_SNAPSHOTS_KEY = 'synthia_lab_snapshots_v1';

const DEFAULT_BIRTH: BirthInput = {
  label: 'Subject Alpha',
  date: '1991-07-19',
  time: '14:22',
  latitude: 37.7749,
  longitude: -122.4194,
  locationName: 'San Francisco, CA',
};

function loadSavedSnapshots(): StateSnapshot[] {
  try {
    const raw = localStorage.getItem(STORAGE_SNAPSHOTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<LabTab>('swarm');
  const kleinEngineRef = useRef<KleinToolEngine>(new KleinToolEngine());

  const [chart, setChart] = useState<ConstitutionChart>(() => calculateConstitutionChart(DEFAULT_BIRTH));
  const [field, setField] = useState<NsnfFieldState>(() => initializeNsnfField(chart, 3));
  const [model, setModel] = useState<IndividualizedLanguageModel>(() => compileIndividualizedModel(chart, 'auto'));
  const [lastTrace, setLastTrace] = useState<LlmInferenceTrace | null>(null);
  const [testResults, setTestResults] = useState<VerificationTestResult[]>([]);
  const [benchmark, setBenchmark] = useState<BenchmarkComparison | null>(null);
  const [hypotheses, setHypotheses] = useState<HypothesisRecord[]>(() => createInitialHypotheses());
  const [snapshots, setSnapshots] = useState<StateSnapshot[]>(() => loadSavedSnapshots());

  const [journal, setJournal] = useState<ProvenanceRecord[]>(() => [
    {
      id: 'prov_1',
      parentId: null,
      timestamp: new Date().toISOString(),
      sequence: 1,
      operation: 'SYSTEM_INITIALIZATION',
      dimensionalFrame: 'Space',
      inputAddress: chart.fingerprint,
      parameters: {
        definedGates: chart.definedGateSet.length,
        modelId: model.modelId,
        precision: model.resources.selectedPrecision,
      },
      status: 'OK',
      errorEncountered: null,
      fallbackRule: null,
      fallbackReason: null,
      resultSummary: `Initialized 4-corner native swarm (24 dual-swarm particles, 5x64 NSNF Tier 3) connected to single Model Maker LLM ${model.modelId} (${model.resources.selectedPrecision}).`,
      responsibleUnit: 'SynthiaRuntime',
      evidenceLabel: 'VERIFIED IMPLEMENTATION',
    },
  ]);

  const appendProvenance = (
    entry: Omit<ProvenanceRecord, 'id' | 'parentId' | 'timestamp' | 'sequence'>,
  ) => {
    setJournal((prev) => {
      const seq = prev.length + 1;
      const parentId = prev[prev.length - 1]?.id ?? null;
      return [
        ...prev,
        {
          ...entry,
          id: `prov_${seq}`,
          parentId,
          sequence: seq,
          timestamp: new Date().toISOString(),
        },
      ];
    });
  };

  // Run an initial contact pass on first mount so the readout trace is live immediately
  useEffect(() => {
    const initial = runSwarmConnectedInference(
      model,
      chart,
      field,
      kleinEngineRef.current,
      'kitabu kinasoma movement structure memory form',
      'Movement',
      'full_individualized',
      'Swahili',
    );
    setLastTrace(initial.trace);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStepSwarm = (tierOverride?: 1 | 2 | 3 | 4 | 5) => {
    const stim = [
      0.45 + ((field.tick * 7) % 10) * 0.04,
      0.52 + ((field.tick * 3) % 10) * 0.03,
      0.48 + ((field.tick * 5) % 10) * 0.04,
      0.5 + ((field.tick * 11) % 10) * 0.03,
    ];
    const nextField = stepNsnfField(field, stim, tierOverride);
    setField(nextField);
    appendProvenance({
      operation: 'SWARM_FIELD_STEP',
      dimensionalFrame: nextField.leadingDimension,
      inputAddress: chart.fingerprint,
      parameters: { tick: nextField.tick, tier: nextField.tier, macs: nextField.lastMacs },
      status: 'OK',
      errorEncountered: null,
      fallbackRule: null,
      fallbackReason: null,
      resultSummary: `Tick ${nextField.tick}: leading=${nextField.leadingDimension}, activeSlots=${nextField.activeSlotCount}/320, SpaceCoherence=${(nextField.emergentSpaceCoherence * 100).toFixed(1)}%.`,
      responsibleUnit: 'NsnfSwarmEngine',
      evidenceLabel: 'VERIFIED IMPLEMENTATION',
    });
  };

  const handleChangeTier = (tier: 1 | 2 | 3 | 4 | 5) => {
    handleStepSwarm(tier);
  };

  const handleRunContact = (
    text: string,
    speakerDimension: Dimension,
    ablationMode: LlmInferenceTrace['ablationMode'],
    bantuLanguage: 'Swahili' | 'Runyakitara',
  ) => {
    const res = runSwarmConnectedInference(
      model,
      chart,
      field,
      kleinEngineRef.current,
      text,
      speakerDimension,
      ablationMode,
      bantuLanguage,
    );
    setLastTrace(res.trace);

    // Bidirectional feedback: LLM output stimulus updates the 4-corner native swarm
    const escalatedTier = res.trace.investigationTriggered
      ? (Math.min(5, field.tier + 1) as 1 | 2 | 3 | 4 | 5)
      : field.tier;
    const nextField = stepNsnfField(field, res.stimulusForSwarm, escalatedTier);
    setField(nextField);
    setModel((prev) => ({
      ...prev,
      lastSwarmPacketHash: res.trace.swarmPacket.packetHash,
    }));

    appendProvenance({
      operation: 'SWARM_TO_ILM_CONTACT',
      dimensionalFrame: speakerDimension,
      inputAddress: res.trace.swarmPacket.packetId,
      parameters: {
        ablationMode,
        bantuLanguage,
        uncertainty: res.trace.uncertainty,
        macs: res.trace.macsExecuted,
      },
      status: res.trace.investigationTriggered ? 'INVESTIGATING' : 'OK',
      errorEncountered: null,
      fallbackRule: null,
      fallbackReason: null,
      resultSummary: `ILM ${model.modelId} (${model.resources.selectedPrecision}) produced [${res.trace.derivedTokens.slice(0, 4).join(', ')}]; u=${res.trace.uncertainty}; swarm stepped to T=${nextField.tick}.`,
      responsibleUnit: model.modelId,
      evidenceLabel: 'ENGINEERING HYPOTHESIS',
    });
  };

  const handleApplyFeedback = (reward: 1 | -1, targetToken: string) => {
    const { updatedModel, weightDeltaL1 } = applyModelFeedbackUpdate(model, reward, targetToken);
    setModel(updatedModel);

    // Also update the active NSNF trainable neural cells (Spec §7 & §21)
    setField((prev) => ({
      ...prev,
      cells: prev.cells.map((c, idx) =>
        idx < 8 ? updateNeuralCell(c, [0.6, 0.5, 0.55, 0.65], reward > 0 ? 0.85 : 0.25) : c,
      ),
    }));

    appendProvenance({
      operation: 'ONLINE_FEEDBACK_UPDATE',
      dimensionalFrame: field.leadingDimension,
      inputAddress: updatedModel.neuralNetSpec.weightChecksum,
      parameters: { reward, targetToken, weightDeltaL1 },
      status: 'OK',
      errorEncountered: null,
      fallbackRule: null,
      fallbackReason: null,
      resultSummary: `Applied ${reward > 0 ? 'reinforcement' : 'correction'} for "${targetToken}": quantized weight ΔL1=${weightDeltaL1}, new checksum ${updatedModel.neuralNetSpec.weightChecksum}.`,
      responsibleUnit: 'NeuralNetMaker',
      evidenceLabel: 'VERIFIED IMPLEMENTATION',
    });
  };

  const handleResetField = () => {
    const fresh = initializeNsnfField(chart, field.tier);
    setField(fresh);
    appendProvenance({
      operation: 'SWARM_FIELD_RESET',
      dimensionalFrame: 'Space',
      inputAddress: chart.fingerprint,
      parameters: { tier: fresh.tier },
      status: 'OK',
      errorEncountered: null,
      fallbackRule: null,
      fallbackReason: null,
      resultSummary: `Reset 4-corner native swarm to Tick 1 from constitution ${chart.fingerprint}.`,
      responsibleUnit: 'NsnfSwarmEngine',
      evidenceLabel: 'VERIFIED IMPLEMENTATION',
    });
  };

  const handleInitializeConstitution = (birth: BirthInput) => {
    const newChart = calculateConstitutionChart(birth);
    const newField = initializeNsnfField(newChart, field.tier);
    const newModel = compileIndividualizedModel(newChart, model.resources.overrideTier);
    kleinEngineRef.current.clearLedger();

    setChart(newChart);
    setField(newField);
    setModel(newModel);

    const freshPass = runSwarmConnectedInference(
      newModel,
      newChart,
      newField,
      kleinEngineRef.current,
      'kitabu kinasoma movement structure memory form',
      'Movement',
      'full_individualized',
      'Swahili',
    );
    setLastTrace(freshPass.trace);

    appendProvenance({
      operation: 'CONSTITUTION_INITIALIZED',
      dimensionalFrame: 'Being',
      inputAddress: newChart.fingerprint,
      parameters: { label: birth.label, date: birth.date, time: birth.time, modelId: newModel.modelId },
      status: 'OK',
      errorEncountered: null,
      fallbackRule: null,
      fallbackReason: null,
      resultSummary: `Calculated constitutional chart ${newChart.fingerprint} (${newChart.definedGateSet.length} gates) and compiled individualized LLM ${newModel.modelId}.`,
      responsibleUnit: 'ModelMaker',
      evidenceLabel: 'VERIFIED IMPLEMENTATION',
    });
  };

  const handleChangeResourceTier = (overrideTier: HardwareResourceProfile['overrideTier']) => {
    const recompiled = compileIndividualizedModel(chart, overrideTier);
    setModel(recompiled);
    appendProvenance({
      operation: 'MODEL_MAKER_RESOURCE_REALLOCATION',
      dimensionalFrame: 'Design',
      inputAddress: recompiled.modelId,
      parameters: {
        overrideTier,
        precision: recompiled.resources.selectedPrecision,
        dModel: recompiled.resources.dModel,
        footprintKb: recompiled.neuralNetSpec.memoryFootprintKb,
      },
      status: 'OK',
      errorEncountered: null,
      fallbackRule: null,
      fallbackReason: null,
      resultSummary: `Recompiled single individualized LLM to ${recompiled.resources.selectedPrecision} (d=${recompiled.resources.dModel}, ${recompiled.neuralNetSpec.memoryFootprintKb} KB).`,
      responsibleUnit: 'ModelMaker',
      evidenceLabel: 'VERIFIED IMPLEMENTATION',
    });
  };

  const handleLogDmsaError = (err: DmsaValidationError) => {
    appendProvenance({
      operation: 'DMSA_BOUNDARY_VALIDATION',
      dimensionalFrame: 'Being',
      inputAddress: err.originatingInput,
      parameters: { field: err.field, received: err.received, expected: err.expectedRange },
      status: 'ERROR',
      errorEncountered: err.message,
      fallbackRule: 'HALT_BEFORE_TRANSFORMATION',
      fallbackReason: 'Part I §3 prohibits silent normalization or wrapping of out-of-range DMSA coordinates.',
      resultSummary: `Rejected invalid coordinate (${err.field}=${err.received}); calculation halted cleanly.`,
      responsibleUnit: 'AddressValidator',
      evidenceLabel: 'VERIFIED IMPLEMENTATION',
    });
  };

  const handleRunVerificationSuite = () => {
    const { results, benchmark: bench } = runExecutableVerificationSuite(chart, field, model);
    setTestResults(results);
    setBenchmark(bench);

    const now = new Date().toISOString();
    const byId = Object.fromEntries(results.map((r) => [r.id, r]));

    // Update formal hypothesis registry statuses with actual observed test results
    setHypotheses((prev) =>
      prev.map((h) => {
        if (h.id === 'H1') {
          const ok = byId['SPEC-2']?.passed;
          return {
            ...h,
            status: ok ? 'supported' : 'investigating',
            observedEvidence: byId['SPEC-2']?.evidenceDetail ?? h.observedEvidence,
            lastTestedAt: now,
          };
        }
        if (h.id === 'H2') {
          const ok = byId['V05-02']?.passed && byId['V05-03']?.passed;
          return {
            ...h,
            status: ok ? 'supported' : 'investigating',
            observedEvidence: `${byId['V05-02']?.evidenceDetail ?? ''} ${byId['V05-03']?.evidenceDetail ?? ''}`,
            lastTestedAt: now,
          };
        }
        if (h.id === 'H3') {
          const ok = bench.addressOmittedDivergence > 0 || bench.addressShuffledDivergence > 0;
          return {
            ...h,
            status: ok ? 'supported' : 'investigating',
            observedEvidence: `Omitted Δ=${bench.addressOmittedDivergence}%, Shuffled Δ=${bench.addressShuffledDivergence}%`,
            lastTestedAt: now,
          };
        }
        if (h.id === 'H4') {
          const ok = bench.macReductionPct >= 40;
          return {
            ...h,
            status: ok ? 'supported' : 'investigating',
            observedEvidence: `${bench.macReductionPct}% MAC reduction (${bench.sparseActiveSlots}/${bench.denseActiveSlots} active slots)`,
            lastTestedAt: now,
          };
        }
        if (h.id === 'H5') {
          const ok = byId['T-BANTU']?.passed;
          return {
            ...h,
            status: ok ? 'supported' : 'investigating',
            observedEvidence: byId['T-BANTU']?.evidenceDetail ?? h.observedEvidence,
            lastTestedAt: now,
          };
        }
        if (h.id === 'H6') {
          const ok = byId['T-MODEL-MAKER']?.passed && byId['T-BASE']?.passed;
          return {
            ...h,
            status: ok ? 'supported' : 'investigating',
            observedEvidence: `${byId['T-MODEL-MAKER']?.evidenceDetail ?? ''} · ${byId['T-BASE']?.evidenceDetail ?? ''}`,
            lastTestedAt: now,
          };
        }
        return h;
      }),
    );

    const passed = results.filter((r) => r.passed).length;
    appendProvenance({
      operation: 'VERIFICATION_SUITE_EXECUTED',
      dimensionalFrame: 'Evolution',
      inputAddress: chart.fingerprint,
      parameters: { passed, total: results.length, macReductionPct: bench.macReductionPct },
      status: passed === results.length ? 'OK' : 'INVESTIGATING',
      errorEncountered: passed === results.length ? null : `${results.length - passed} assertion(s) require investigation`,
      fallbackRule: null,
      fallbackReason: null,
      resultSummary: `Executed ${results.length} verification tests: ${passed}/${results.length} passed; sparse MAC reduction ${bench.macReductionPct}%.`,
      responsibleUnit: 'ExperimentRunner',
      evidenceLabel: 'VERIFIED IMPLEMENTATION',
    });
  };

  const handleSaveSnapshot = () => {
    const payload = {
      birth: chart.birth,
      tier: field.tier,
      tick: field.tick,
      overrideTier: model.resources.overrideTier,
      dimensionHexCodes: field.dimensionHexCodes,
    };
    const payloadJson = JSON.stringify(payload);
    const stateHash = fnv1aHash(`${payloadJson}:${field.emergentSpaceCoherence}`);
    const snap: StateSnapshot = {
      snapshotId: `snap_${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      tick: field.tick,
      constitutionFingerprint: chart.fingerprint,
      modelId: model.modelId,
      tier: field.tier,
      dimensionHexCodes: field.dimensionHexCodes,
      activeSlotCount: field.activeSlotCount,
      provenanceLength: journal.length,
      stateHash,
      payloadJson,
    };
    const next = [snap, ...snapshots].slice(0, 12);
    setSnapshots(next);
    try {
      localStorage.setItem(STORAGE_SNAPSHOTS_KEY, JSON.stringify(next));
    } catch {
      // ignore quota error
    }
    appendProvenance({
      operation: 'SNAPSHOT_CHECKPOINT',
      dimensionalFrame: 'Evolution',
      inputAddress: snap.snapshotId,
      parameters: { stateHash, tick: snap.tick },
      status: 'OK',
      errorEncountered: null,
      fallbackRule: null,
      fallbackReason: null,
      resultSummary: `Saved durable snapshot ${snap.snapshotId} (hash ${stateHash}) at Tick ${snap.tick}.`,
      responsibleUnit: 'StateStore',
      evidenceLabel: 'VERIFIED IMPLEMENTATION',
    });
  };

  const handleRestoreSnapshot = (snap: StateSnapshot) => {
    try {
      const parsed = JSON.parse(snap.payloadJson) as {
        birth: BirthInput;
        tier: 1 | 2 | 3 | 4 | 5;
        overrideTier: HardwareResourceProfile['overrideTier'];
      };
      const restoredChart = calculateConstitutionChart(parsed.birth);
      const restoredField = initializeNsnfField(restoredChart, parsed.tier);
      const restoredModel = compileIndividualizedModel(restoredChart, parsed.overrideTier);
      setChart(restoredChart);
      setField(restoredField);
      setModel(restoredModel);
      appendProvenance({
        operation: 'SNAPSHOT_RESTORE_REPLAY',
        dimensionalFrame: 'Evolution',
        inputAddress: snap.snapshotId,
        parameters: { restoredHash: snap.stateHash, constitution: restoredChart.fingerprint },
        status: 'OK',
        errorEncountered: null,
        fallbackRule: null,
        fallbackReason: null,
        resultSummary: `Restored constitution ${restoredChart.fingerprint} and Model Maker LLM ${restoredModel.modelId} from ${snap.snapshotId}.`,
        responsibleUnit: 'StateStore',
        evidenceLabel: 'VERIFIED IMPLEMENTATION',
      });
    } catch (err) {
      appendProvenance({
        operation: 'SNAPSHOT_RESTORE_REPLAY',
        dimensionalFrame: 'Evolution',
        inputAddress: snap.snapshotId,
        parameters: {},
        status: 'ERROR',
        errorEncountered: String(err),
        fallbackRule: 'RETAIN_CURRENT_STATE',
        fallbackReason: 'Snapshot payload malformed',
        resultSummary: `Failed to restore snapshot ${snap.snapshotId}; retained current state cleanly.`,
        responsibleUnit: 'StateStore',
        evidenceLabel: 'VERIFIED IMPLEMENTATION',
      });
    }
  };

  const handleExportBundle = () => {
    const bundle = {
      exportedAt: new Date().toISOString(),
      constitution: chart,
      fieldSummary: {
        tick: field.tick,
        tier: field.tier,
        leadingDimension: field.leadingDimension,
        activeSlotCount: field.activeSlotCount,
        emergentSpaceCoherence: field.emergentSpaceCoherence,
      },
      modelSpec: {
        modelId: model.modelId,
        resources: model.resources,
        atoCount: model.atoFoundry.length,
        neuralNetSpec: model.neuralNetSpec,
        trainingSteps: model.trainingSteps,
      },
      verificationResults: testResults,
      benchmark,
      provenanceJournal: journal,
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `synthia-lab-trace-${chart.fingerprint.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const capabilityLedger = useMemo(
    () =>
      getCapabilityStatusLedger(
        testResults.length > 0,
        testResults.length > 0 && testResults.every((r) => r.passed),
      ),
    [testResults],
  );

  const navItems: Array<{ id: LabTab; label: string }> = [
    { id: 'swarm', label: 'Swarm Field' },
    { id: 'model', label: 'Model Maker' },
    { id: 'ontology', label: 'Ontology' },
    { id: 'experiments', label: 'Experiments' },
    { id: 'provenance', label: 'Provenance' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Synthia Lab
          </span>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="flex items-center gap-6 overflow-x-auto" aria-label="Primary workbench views">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-blue-600 text-slate-900'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleStepSwarm()}
              className="bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              Step Swarm
            </button>
          </div>
        </div>
      </header>

      {/* Main Experimental Workbench Container */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-6 py-6">
        {activeTab === 'swarm' && (
          <SwarmFieldView
            chart={chart}
            field={field}
            model={model}
            lastTrace={lastTrace}
            onStepSwarm={handleStepSwarm}
            onChangeTier={handleChangeTier}
            onRunContact={handleRunContact}
            onApplyFeedback={handleApplyFeedback}
            onResetField={handleResetField}
          />
        )}

        {activeTab === 'model' && (
          <ModelMakerView
            chart={chart}
            model={model}
            onChangeResourceTier={handleChangeResourceTier}
            onRecompileModel={() => handleChangeResourceTier(model.resources.overrideTier)}
          />
        )}

        {activeTab === 'ontology' && (
          <OntologyGrammarView
            chart={chart}
            onInitializeConstitution={handleInitializeConstitution}
            onLogDmsaError={handleLogDmsaError}
          />
        )}

        {activeTab === 'experiments' && (
          <ExperimentsView
            testResults={testResults}
            benchmark={benchmark}
            hypotheses={hypotheses}
            capabilityLedger={capabilityLedger}
            onRunVerificationSuite={handleRunVerificationSuite}
          />
        )}

        {activeTab === 'provenance' && (
          <ProvenanceView
            journal={journal}
            snapshots={snapshots}
            onSaveSnapshot={handleSaveSnapshot}
            onRestoreSnapshot={handleRestoreSnapshot}
            onExportBundle={handleExportBundle}
          />
        )}
      </main>
    </div>
  );
}
