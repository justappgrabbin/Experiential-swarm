package com.example.swarm.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.swarm.data.CycleEventEntity
import com.example.swarm.data.DescendantEntity
import com.example.swarm.data.ExperimentRecordEntity
import com.example.swarm.data.SnapshotEntity
import com.example.swarm.data.SwarmDatabase
import com.example.swarm.data.SwarmRepository
import com.example.swarm.data.toDomain
import com.example.swarm.hdc.HexagramDifferentiator
import com.example.swarm.hdc.Hypervector
import com.example.swarm.hdc.ScaleLevel
import com.example.swarm.hdc.SimilarityMatch
import com.example.swarm.knowledge.EquationProbeResult
import com.example.swarm.knowledge.ExtractedKnowledge
import com.example.swarm.knowledge.KnowledgeExtractor
import com.example.swarm.knowledge.KnowledgeSourceType
import com.example.swarm.knowledge.RagFetchResult
import com.example.swarm.knowledge.RagNetworkClient
import com.example.swarm.primitives.PrimitiveKind
import com.example.swarm.swarm.AuthorizationBounds
import com.example.swarm.swarm.CycleStage
import com.example.swarm.swarm.DescendantRunReport
import com.example.swarm.swarm.MorphogenicAnalysis
import com.example.swarm.swarm.SelfTestReport
import com.example.swarm.swarm.SwarmEngine
import com.example.swarm.swarm.SwarmUnitState
import com.example.swarm.swarm.TargetArchitectureSpec
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlin.math.cos
import kotlin.math.sin

enum class HdcOp(val label: String) {
    BIND("XOR Bind (A ⊗ B)"),
    BUNDLE("Bundle (A + B)"),
    PERMUTE("Permute ρ(A, 3)"),
    SCALAR("Scalar Level (0.72)")
}

data class HdcSandboxState(
    val seedA: String = "kalman_state",
    val seedB: String = "pid_feedback",
    val op: HdcOp = HdcOp.BIND,
    val vecA: Hypervector = Hypervector.fromSeed("kalman_state"),
    val vecB: Hypervector = Hypervector.fromSeed("pid_feedback"),
    val resultVec: Hypervector = Hypervector.fromSeed("kalman_state").bind(Hypervector.fromSeed("pid_feedback")),
    val simToA: Double = 0.0,
    val simToB: Double = 0.0,
    val resultDensity: Double = 0.5
)

data class SwarmUiState(
    val isBootstrapping: Boolean = true,
    val currentStage: CycleStage = CycleStage.OBSERVE,
    val cycleCount: Int = 0,
    val isAutonomousRunning: Boolean = false,
    val selectedUnitId: String? = null,
    val freeEnergy: Double = 0.42,
    val curiosity: Double = 0.50,
    val lastCpuMicros: Long = 120L,
    val freeEnergyHistory: List<Double> = listOf(0.84, 0.72, 0.61, 0.53, 0.46, 0.42),
    val hebbianSnapshot: List<List<Double>> = emptyList(),
    val qScores: Map<PrimitiveKind, Double> = emptyMap(),
    val memoryUsedKb: Int = 18,
    val selectedSpecId: String = TargetArchitectureSpec.presets().first().id,
    val morphAnalysis: MorphogenicAnalysis? = null,
    val isMorphing: Boolean = false,
    val activeDescendant: DescendantEntity? = null,
    val descendantReport: DescendantRunReport? = null,
    val ragQuery: String = "hyperdimensional computing",
    val isRagLoading: Boolean = false,
    val ragStatusMessage: String? = null,
    val analogyMatches: List<SimilarityMatch> = emptyList(),
    val equationProbe: EquationProbeResult? = null,
    val hdcSandbox: HdcSandboxState = HdcSandboxState(),
    val bounds: AuthorizationBounds = AuthorizationBounds(),
    val selfTestReport: SelfTestReport? = null
)

class SwarmViewModel(application: Application) : AndroidViewModel(application) {
    private val dao = SwarmDatabase.getInstance(application).swarmDao()
    private val repository = SwarmRepository(dao)
    private val engine = SwarmEngine(repository)
    private val ragClient = RagNetworkClient()

    private val _uiState = MutableStateFlow(SwarmUiState())
    val uiState: StateFlow<SwarmUiState> = _uiState.asStateFlow()

    val units: StateFlow<List<SwarmUnitState>> = repository.unitsFlow
        .map { list -> list.map { SwarmUnitState.fromEntity(it) } }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val knowledge: StateFlow<List<ExtractedKnowledge>> = repository.knowledgeFlow
        .map { list -> list.map { it.toDomain() } }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val experiments: StateFlow<List<ExperimentRecordEntity>> = repository.experimentsFlow
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val descendants: StateFlow<List<DescendantEntity>> = repository.descendantsFlow
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val cycleEvents: StateFlow<List<CycleEventEntity>> = repository.cycleEventsFlow
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val snapshots: StateFlow<List<SnapshotEntity>> = repository.snapshotsFlow
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    private var autoLoopJob: Job? = null

    init {
        viewModelScope.launch {
            val initialUnits = engine.bootstrap()
            val initialAnalysis = engine.morphForArchitecture(TargetArchitectureSpec.presets().first())
            refreshEngineTelemetry(initialUnits.size)
            _uiState.update {
                it.copy(
                    isBootstrapping = false,
                    selectedUnitId = initialUnits.firstOrNull()?.id,
                    morphAnalysis = initialAnalysis
                )
            }
            computeHdcOperation("kalman_state", "pid_feedback", HdcOp.BIND)
            runVsaAnalogy("seed_kalman_filter", "prim_KALMAN_1D", "seed_pid_autopoiesis")
            probeEquation("y[t] = (x[t] + x[t-1]) / 2", "2, 4, 8")
        }
    }

    fun stepCycle() {
        viewModelScope.launch {
            val currentUnits = units.value.ifEmpty { engine.bootstrap() }
            val currentKnowledge = knowledge.value
            val updated = engine.executeScientificCycle(
                units = currentUnits,
                knowledge = currentKnowledge,
                bounds = _uiState.value.bounds,
                advanceFullCycle = true
            )
            refreshEngineTelemetry(updated.size)
        }
    }

    fun toggleAutonomousLoop() {
        if (_uiState.value.isAutonomousRunning) {
            autoLoopJob?.cancel()
            autoLoopJob = null
            _uiState.update { it.copy(isAutonomousRunning = false) }
            return
        }
        _uiState.update { it.copy(isAutonomousRunning = true) }
        autoLoopJob = viewModelScope.launch {
            while (isActive) {
                val currentUnits = units.value.ifEmpty { engine.bootstrap() }
                val updated = engine.executeScientificCycle(
                    units = currentUnits,
                    knowledge = knowledge.value,
                    bounds = _uiState.value.bounds,
                    advanceFullCycle = true
                )
                refreshEngineTelemetry(updated.size)
                delay(1800L)
            }
        }
    }

    fun selectUnit(unitId: String) {
        _uiState.update { it.copy(selectedUnitId = unitId) }
    }

    fun replicateSelectedUnit(unitId: String) {
        viewModelScope.launch {
            val current = units.value.toMutableList()
            val parent = current.find { it.id == unitId } ?: return@launch
            if (current.size >= _uiState.value.bounds.maxSwarmUnits) {
                _uiState.update {
                    it.copy(ragStatusMessage = "Unit cap (${it.bounds.maxSwarmUnits}) reached under authorization bounds.")
                }
                return@launch
            }
            val nextIdx = current.size + 1
            val nextRole = com.example.swarm.swarm.UnitRole.entries[nextIdx % com.example.swarm.swarm.UnitRole.entries.size]
            val angle = nextIdx * 2.39996
            val radius = 0.30f
            val childId = "unit_g${parent.generation + 1}_$nextIdx"
            val cx = (0.5f + radius * cos(angle).toFloat()).coerceIn(0.14f, 0.86f)
            val cy = (0.5f + radius * sin(angle).toFloat()).coerceIn(0.14f, 0.86f)
            val childMem = parent.localMemory.bind(Hypervector.fromSeed("role::${nextRole.name}"))
            val hex = HexagramDifferentiator.differentiate(childMem, _uiState.value.freeEnergy, engine.cycleCounter)
            val childOnto = HexagramDifferentiator.buildAddress(
                domain = parent.primitives.firstOrNull()?.domain ?: "Morphogenesis",
                memory = childMem,
                freeEnergy = _uiState.value.freeEnergy,
                energy = 0.80,
                cycle = engine.cycleCounter,
                posX = cx,
                posY = cy,
                scale = ScaleLevel.SUBSYSTEM,
                generation = parent.generation + 1,
                unitTag = childId
            ).format()
            val child = SwarmUnitState(
                id = childId,
                ontologicalAddress = childOnto,
                label = "${nextRole.badge}-$nextIdx",
                role = nextRole,
                generation = parent.generation + 1,
                energy = 0.80,
                fitness = (parent.fitness * 0.95).coerceIn(0.45, 0.99),
                localMemory = childMem,
                primitives = parent.primitives,
                relationships = mapOf(parent.id to 0.94),
                cyclesCompleted = 0,
                reproductionsCount = 0,
                posX = cx,
                posY = cy,
                hexagramNumber = hex.number,
                hexagramName = hex.name
            )
            val updatedParent = parent.copy(
                energy = (parent.energy - 0.14).coerceAtLeast(0.35),
                reproductionsCount = parent.reproductionsCount + 1,
                relationships = parent.relationships + (childId to 0.94)
            )
            val nextList = current.map { if (it.id == parent.id) updatedParent else it } + child
            repository.saveUnits(nextList.map { it.toEntity() })
            repository.logCycleEvent(
                CycleEventEntity(
                    cycleNumber = engine.cycleCounter,
                    stage = CycleStage.REPRODUCE.label,
                    summary = "Manual autopoietic bud: ${child.label}",
                    detail = "Inherited VSA memory from ${parent.label} -> ${child.ontologicalAddress}",
                    isFailure = false
                )
            )
            refreshEngineTelemetry(nextList.size)
            _uiState.update { it.copy(selectedUnitId = childId) }
        }
    }

    fun analyzeTargetArchitecture(spec: TargetArchitectureSpec) {
        viewModelScope.launch {
            _uiState.update { it.copy(selectedSpecId = spec.id, isMorphing = true) }
            val learnedEqs = knowledge.value
                .filter { it.validationStatus != com.example.swarm.knowledge.ValidationStatus.REJECTED }
                .flatMap { it.equations }
            val analysis = engine.morphForArchitecture(spec, learnedEqs)
            _uiState.update { it.copy(morphAnalysis = analysis, isMorphing = false) }
            refreshEngineTelemetry(units.value.size)
        }
    }

    fun analyzeCustomArchitecture(title: String, rawSpecText: String) {
        val customSpec = TargetArchitectureSpec.customFromSpec(title, rawSpecText)
        analyzeTargetArchitecture(customSpec)
    }

    fun instantiateDescendantFromAnalysis() {
        viewModelScope.launch {
            val analysis = _uiState.value.morphAnalysis ?: return@launch
            val parent = units.value.maxByOrNull { it.fitness } ?: return@launch
            val entity = engine.instantiateDescendant(analysis, parent)
            val report = engine.runDescendantIndependently(entity)
            _uiState.update {
                it.copy(
                    activeDescendant = entity,
                    descendantReport = report
                )
            }
        }
    }

    fun openDescendantRunner(descendant: DescendantEntity) {
        viewModelScope.launch {
            val report = engine.runDescendantIndependently(descendant)
            _uiState.update {
                it.copy(
                    activeDescendant = descendant,
                    descendantReport = report
                )
            }
        }
    }

    fun closeDescendantRunner() {
        _uiState.update { it.copy(activeDescendant = null, descendantReport = null) }
    }

    fun executeActiveDescendant(customCsv: String?, onlineAdapt: Boolean) {
        viewModelScope.launch {
            val desc = _uiState.value.activeDescendant ?: return@launch
            val report = engine.runDescendantIndependently(desc, customCsv, onlineAdapt)
            val refreshed = descendants.value.find { it.id == desc.id } ?: desc
            _uiState.update {
                it.copy(
                    activeDescendant = refreshed,
                    descendantReport = report
                )
            }
        }
    }

    fun removeDescendant(id: String) {
        viewModelScope.launch {
            repository.deleteDescendant(id)
            if (_uiState.value.activeDescendant?.id == id) {
                _uiState.update { it.copy(activeDescendant = null, descendantReport = null) }
            }
        }
    }

    fun updateRagQuery(query: String) {
        _uiState.update { it.copy(ragQuery = query) }
    }

    fun acquireFromArxiv(query: String) {
        if (!_uiState.value.bounds.allowNetworkRag) {
            _uiState.update { it.copy(ragStatusMessage = "Network RAG disabled by Authorization Bounds (offline mode).") }
            return
        }
        viewModelScope.launch {
            _uiState.update { it.copy(isRagLoading = true, ragStatusMessage = "Querying arXiv Atom API…") }
            when (val res = ragClient.searchArxiv(query.ifBlank { "hyperdimensional computing" })) {
                is RagFetchResult.Success -> {
                    repository.saveKnowledge(res.items)
                    engine.populateVsaMemory(knowledge.value + res.items)
                    refreshEngineTelemetry(units.value.size)
                    _uiState.update {
                        it.copy(
                            isRagLoading = false,
                            ragStatusMessage = "Ingested & validated ${res.items.size} arXiv mechanisms."
                        )
                    }
                }
                is RagFetchResult.OfflineOrError -> {
                    _uiState.update {
                        it.copy(
                            isRagLoading = false,
                            ragStatusMessage = "${res.message}. Offline corpus remains active."
                        )
                    }
                }
            }
        }
    }

    fun acquireFromGitHub(query: String) {
        if (!_uiState.value.bounds.allowNetworkRag) {
            _uiState.update { it.copy(ragStatusMessage = "Network RAG disabled by Authorization Bounds (offline mode).") }
            return
        }
        viewModelScope.launch {
            _uiState.update { it.copy(isRagLoading = true, ragStatusMessage = "Querying GitHub Search API…") }
            when (val res = ragClient.searchGitHub(query.ifBlank { "hyperdimensional computing" })) {
                is RagFetchResult.Success -> {
                    repository.saveKnowledge(res.items)
                    engine.populateVsaMemory(knowledge.value + res.items)
                    refreshEngineTelemetry(units.value.size)
                    _uiState.update {
                        it.copy(
                            isRagLoading = false,
                            ragStatusMessage = "Extracted primitives from ${res.items.size} GitHub repositories."
                        )
                    }
                }
                is RagFetchResult.OfflineOrError -> {
                    _uiState.update {
                        it.copy(
                            isRagLoading = false,
                            ragStatusMessage = "${res.message}. Offline corpus remains active."
                        )
                    }
                }
            }
        }
    }

    fun ingestLocalText(title: String, rawText: String) {
        viewModelScope.launch {
            val extracted = KnowledgeExtractor.extractAndValidate(
                id = "local_${System.currentTimeMillis() % 100000}",
                title = title.ifBlank { "Imported Artifact" },
                sourceType = KnowledgeSourceType.LOCAL_FILE,
                sourceRef = "local://saf-document",
                rawText = rawText
            )
            repository.saveKnowledge(listOf(extracted))
            engine.populateVsaMemory(knowledge.value + extracted)
            refreshEngineTelemetry(units.value.size)
            _uiState.update {
                it.copy(
                    ragStatusMessage = "Ingested \"${extracted.title}\" -> ${extracted.mappedPrimitives.size} primitives (${extracted.validationStatus.name})."
                )
            }
        }
    }

    fun runVsaAnalogy(idA: String, idB: String, idC: String) {
        val matches = engine.vsaMemory.solveAnalogy(idA, idB, idC, topK = 4)
        _uiState.update { it.copy(analogyMatches = matches) }
    }

    fun probeEquation(equation: String, csvInput: String) {
        val parsed = csvInput.split(",", " ", ";")
            .mapNotNull { it.trim().toDoubleOrNull() }
            .ifEmpty { listOf(2.0, 4.0, 8.0) }
            .toDoubleArray()
        val result = KnowledgeExtractor.probeEquation(equation, parsed)
        _uiState.update { it.copy(equationProbe = result) }
    }

    fun computeHdcOperation(seedA: String, seedB: String, op: HdcOp) {
        val cleanA = seedA.ifBlank { "alpha" }
        val cleanB = seedB.ifBlank { "beta" }
        val vecA = Hypervector.fromSeed(cleanA)
        val vecB = Hypervector.fromSeed(cleanB)
        val result = when (op) {
            HdcOp.BIND -> vecA.bind(vecB)
            HdcOp.BUNDLE -> Hypervector.bundle(listOf(vecA, vecB), "sandbox_${cleanA}_$cleanB")
            HdcOp.PERMUTE -> vecA.permute(3)
            HdcOp.SCALAR -> Hypervector.encodeScalar(0.72, 0.0, 1.0, namespace = cleanA)
        }
        _uiState.update {
            it.copy(
                hdcSandbox = HdcSandboxState(
                    seedA = cleanA,
                    seedB = cleanB,
                    op = op,
                    vecA = vecA,
                    vecB = vecB,
                    resultVec = result,
                    simToA = result.similarity(vecA),
                    simToB = result.similarity(vecB),
                    resultDensity = result.density()
                )
            )
        }
    }

    fun updateBounds(bounds: AuthorizationBounds) {
        _uiState.update { it.copy(bounds = bounds) }
    }

    fun createSnapshot(label: String) {
        viewModelScope.launch {
            val currentUnits = units.value.map { it.toEntity() }
            repository.saveSnapshot(
                label = label.ifBlank { "Manual Checkpoint c${engine.cycleCounter}" },
                cycleNumber = engine.cycleCounter,
                units = currentUnits,
                knowledgeCount = knowledge.value.size,
                descendantCount = descendants.value.size
            )
        }
    }

    fun rollbackToSnapshot(snapshot: SnapshotEntity) {
        viewModelScope.launch {
            val restored = repository.restoreUnitsFromSnapshot(snapshot)
            repository.logCycleEvent(
                CycleEventEntity(
                    cycleNumber = engine.cycleCounter,
                    stage = "Rollback",
                    summary = "Rolled back substrate to ${snapshot.label}",
                    detail = "Restored ${restored.size} units cleanly without losing knowledge corpus.",
                    isFailure = false
                )
            )
            refreshEngineTelemetry(restored.size)
        }
    }

    fun runSelfTests() {
        viewModelScope.launch {
            val report = engine.runVerificationSuite(descendants.value)
            _uiState.update { it.copy(selfTestReport = report) }
        }
    }

    private fun refreshEngineTelemetry(unitCount: Int) {
        val memKb = ((unitCount * Hypervector.WORD_COUNT * 8) + engine.vsaMemory.totalBytes()) / 1024
        val hebb = engine.hebbianMatrix.weights.map { row -> row.toList() }
        _uiState.update {
            it.copy(
                currentStage = engine.currentStage,
                cycleCount = engine.cycleCounter,
                freeEnergy = engine.lastFreeEnergy,
                curiosity = engine.lastCuriosity,
                lastCpuMicros = engine.lastCpuMicros,
                freeEnergyHistory = engine.freeEnergyHistory.toList(),
                hebbianSnapshot = hebb,
                qScores = engine.optimizer.qScores(),
                memoryUsedKb = memKb.coerceAtLeast(1)
            )
        }
    }

    override fun onCleared() {
        autoLoopJob?.cancel()
        super.onCleared()
    }
}
