package com.example.swarm.swarm

import com.example.swarm.data.SwarmUnitEntity
import com.example.swarm.hdc.HexagramDifferentiator
import com.example.swarm.hdc.Hypervector
import com.example.swarm.hdc.ScaleLevel
import com.example.swarm.knowledge.EquationCompiler
import com.example.swarm.knowledge.KnowledgeExtractor
import com.example.swarm.knowledge.KnowledgeSourceType
import com.example.swarm.primitives.MorphogenicGraph
import com.example.swarm.primitives.PrimitiveKind
import org.json.JSONObject
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin

enum class CycleStage(val label: String, val verb: String) {
    OBSERVE("Observe", "Sampling environment & telemetry"),
    INGEST("Ingest", "Parsing artifacts & signals"),
    DECOMPOSE("Decompose", "Extracting ASTs & primitives"),
    UNDERSTAND("Understand", "Binding multiscale VSA relations"),
    HYPOTHESIZE("Hypothesize", "Peer-broadcasting candidate ASTs"),
    ARCHITECT("Architect", "Composing dynamic compute DAG"),
    CONSTRUCT("Construct", "Assembling executable nodes"),
    EXECUTE("Execute", "Running CPU-first workload"),
    TEST("Test", "Checking invariants & bounds"),
    EVALUATE("Evaluate", "Scoring error vs energy cost"),
    ADAPT("Adapt", "Hebbian & predictive weight tuning"),
    RETAIN("Retain", "Consolidating validated memory"),
    REPRODUCE("Reproduce", "Hexagram differentiation & spawn");

    fun next(): CycleStage = entries[(ordinal + 1) % entries.size]
}

enum class UnitRole(val title: String, val badge: String) {
    SCOUT("Knowledge Scout", "SCT"),
    DECOMPOSER("AST Decomposer", "DEC"),
    ARCHITECT("Graph Architect", "ARC"),
    VALIDATOR("Invariant Validator", "VAL"),
    SYNTHESIZER("Descendant Synthesizer", "SYN"),
    SENTINEL("Autopoietic Sentinel", "SEN")
}

/**
 * Local peer-to-peer message exchanged between neighboring swarm units without central control.
 */
data class SwarmMessage(
    val fromUnitId: String,
    val toUnitId: String,
    val proposedPrimitives: List<PrimitiveKind>,
    val proposedEquation: String,
    val confidence: Double,
    val memoryVector: Hypervector
)

data class SwarmUnitState(
    val id: String,
    val ontologicalAddress: String,
    val label: String,
    val role: UnitRole,
    val generation: Int,
    val energy: Double,
    val fitness: Double,
    val localMemory: Hypervector,
    val primitives: List<PrimitiveKind>,
    val relationships: Map<String, Double>,
    val cyclesCompleted: Int,
    val reproductionsCount: Int,
    val posX: Float,
    val posY: Float,
    val hexagramNumber: Int = 1,
    val hexagramName: String = "Qian · Generative Force",
    val inboxCount: Int = 0
) {
    fun toEntity(): SwarmUnitEntity {
        val relObj = JSONObject()
        relationships.forEach { (k, v) -> relObj.put(k, v) }
        return SwarmUnitEntity(
            id = id,
            ontologicalAddress = ontologicalAddress,
            label = label,
            role = role.name,
            generation = generation,
            energy = energy,
            fitness = fitness,
            localMemoryHex = localMemory.toHex(),
            primitivesJoined = primitives.joinToString(",") { it.name },
            relationshipsJson = relObj.toString(),
            cyclesCompleted = cyclesCompleted,
            reproductionsCount = reproductionsCount,
            posX = posX,
            posY = posY
        )
    }

    companion object {
        fun fromEntity(entity: SwarmUnitEntity): SwarmUnitState {
            val rels = LinkedHashMap<String, Double>()
            runCatching {
                val obj = JSONObject(entity.relationshipsJson)
                obj.keys().forEach { key -> rels[key] = obj.optDouble(key, 0.5) }
            }
            val prims = entity.primitivesJoined.split(",")
                .mapNotNull { runCatching { PrimitiveKind.valueOf(it.trim()) }.getOrNull() }
                .ifEmpty { listOf(PrimitiveKind.EMA_SMOOTH) }
            val role = runCatching { UnitRole.valueOf(entity.role) }.getOrDefault(UnitRole.SCOUT)
            val mem = Hypervector.fromHex(entity.localMemoryHex)
            val arch = HexagramDifferentiator.differentiate(mem, 1.0 - entity.fitness, entity.cyclesCompleted)
            return SwarmUnitState(
                id = entity.id,
                ontologicalAddress = entity.ontologicalAddress,
                label = entity.label,
                role = role,
                generation = entity.generation,
                energy = entity.energy,
                fitness = entity.fitness,
                localMemory = mem,
                primitives = prims,
                relationships = rels,
                cyclesCompleted = entity.cyclesCompleted,
                reproductionsCount = entity.reproductionsCount,
                posX = entity.posX,
                posY = entity.posY,
                hexagramNumber = arch.number,
                hexagramName = arch.name
            )
        }
    }
}

data class SignalScenario(
    val input: DoubleArray,
    val target: DoubleArray,
    val secondary: DoubleArray? = null
)

data class TargetArchitectureSpec(
    val id: String,
    val title: String,
    val domain: String,
    val existingCapabilities: List<String>,
    val targetObjective: String,
    val expectedPrimitives: List<PrimitiveKind>,
    val scenarioGenerator: (Int) -> SignalScenario
) {
    companion object {
        fun presets(): List<TargetArchitectureSpec> = listOf(
            TargetArchitectureSpec(
                id = "arch_kalman_tracker",
                title = "Noisy Telemetry State Estimator",
                domain = "State Estimation",
                existingCapabilities = listOf("Raw scalar sensor buffer", "Timestamp sampler"),
                targetObjective = "Denoise high-jitter sensor readings in real time with minimal phase lag",
                expectedPrimitives = listOf(
                    PrimitiveKind.KALMAN_1D,
                    PrimitiveKind.EMA_SMOOTH,
                    PrimitiveKind.CLAMP_STABILIZER
                ),
                scenarioGenerator = { n ->
                    val target = DoubleArray(n) { t ->
                        sin(2.0 * PI * t / 24.0) + 0.35 * cos(2.0 * PI * t / 12.0)
                    }
                    val input = DoubleArray(n) { t ->
                        val noise = (((t * 37 + 11) % 19) - 9) * 0.055
                        target[t] + noise
                    }
                    SignalScenario(input, target)
                }
            ),
            TargetArchitectureSpec(
                id = "arch_anomaly_guard",
                title = "Edge Fault & Spike Guard",
                domain = "Anomaly Detection",
                existingCapabilities = listOf("Ring buffer ingestion", "Threshold alert stub"),
                targetObjective = "Isolate transient hardware spikes using robust MAD scoring without drifting baseline",
                expectedPrimitives = listOf(
                    PrimitiveKind.Z_SCORE_NORM,
                    PrimitiveKind.SPIKE_DETECTOR,
                    PrimitiveKind.CLAMP_STABILIZER
                ),
                scenarioGenerator = { n ->
                    val target = DoubleArray(n) { t ->
                        if (t == 12 || t == 28 || t == 41) 1.5 else 0.0
                    }
                    val input = DoubleArray(n) { t ->
                        val base = 0.25 * sin(2.0 * PI * t / 20.0)
                        val spike = when (t) {
                            12 -> 3.6
                            28 -> -3.9
                            41 -> 3.2
                            else -> (((t * 13) % 5) - 2) * 0.03
                        }
                        base + spike
                    }
                    SignalScenario(input, target)
                }
            ),
            TargetArchitectureSpec(
                id = "arch_homeostasis_pid",
                title = "Autopoietic Load & Thermal Regulator",
                domain = "Cybernetics & Control",
                existingCapabilities = listOf("Load probe", "Actuator duty stub"),
                targetObjective = "Stabilize drifting workload around target equilibrium using integral + PID feedback",
                expectedPrimitives = listOf(
                    PrimitiveKind.CUMULATIVE_INTEGRAL,
                    PrimitiveKind.PID_REGULATOR,
                    PrimitiveKind.CLAMP_STABILIZER
                ),
                scenarioGenerator = { n ->
                    val setpoint = DoubleArray(n) { 0.4 }
                    val input = DoubleArray(n) { t ->
                        1.4 * kotlin.math.exp(-t / 18.0) + 0.35 + 0.12 * sin(t * 0.4)
                    }
                    SignalScenario(input, setpoint, secondary = setpoint)
                }
            ),
            TargetArchitectureSpec(
                id = "arch_causal_forecaster",
                title = "Multiscale Causal Signal Forecaster",
                domain = "Causal Systems",
                existingCapabilities = listOf("Dual telemetry bus", "Window slice"),
                targetObjective = "Couple upstream driver channel into downstream state forecast via Granger lag coupling",
                expectedPrimitives = listOf(
                    PrimitiveKind.GRANGER_COUPLING,
                    PrimitiveKind.LINEAR_TREND,
                    PrimitiveKind.EMA_SMOOTH
                ),
                scenarioGenerator = { n ->
                    val driver = DoubleArray(n) { t -> 0.03 * t + 0.4 * sin(2.0 * PI * t / 18.0) }
                    val target = DoubleArray(n) { t ->
                        val prev = if (t > 0) driver[t - 1] else driver[0]
                        0.85 * prev + 0.15 * sin(t * 0.25)
                    }
                    val input = DoubleArray(n) { t ->
                        target[t] + (((t * 23) % 11) - 5) * 0.04
                    }
                    SignalScenario(input, target, secondary = driver)
                }
            ),
            TargetArchitectureSpec(
                id = "arch_spectral_harmonic",
                title = "Spectral Harmonic Extractor",
                domain = "Spectral Analysis",
                existingCapabilities = listOf("Audio/vibration frame", "DC offset"),
                targetObjective = "Recover dominant periodic frequency component buried in broadband jitter",
                expectedPrimitives = listOf(
                    PrimitiveKind.DFT_RESONANCE,
                    PrimitiveKind.MOVING_AVERAGE
                ),
                scenarioGenerator = { n ->
                    val target = DoubleArray(n) { t -> 0.8 * cos(2.0 * PI * 3.0 * t / n) }
                    val input = DoubleArray(n) { t ->
                        target[t] + (((t * 41 + 7) % 13) - 6) * 0.09
                    }
                    SignalScenario(input, target)
                }
            )
        )

        fun customFromSpec(title: String, rawSpecText: String): TargetArchitectureSpec {
            val extracted = KnowledgeExtractor.extractAndValidate(
                id = "custom_arch_${abs(title.hashCode())}",
                title = title.ifBlank { "Custom Software Architecture" },
                sourceType = KnowledgeSourceType.LOCAL_FILE,
                sourceRef = "arch://authorized-target",
                rawText = rawSpecText
            )
            val compiled = EquationCompiler.extractAllCompiled(rawSpecText).firstOrNull()
            val prims = extracted.mappedPrimitives.ifEmpty {
                listOf(PrimitiveKind.KALMAN_1D, PrimitiveKind.Z_SCORE_NORM, PrimitiveKind.CLAMP_STABILIZER)
            }
            return TargetArchitectureSpec(
                id = "custom_${abs(title.hashCode())}",
                title = title.ifBlank { "Custom Architecture" },
                domain = extracted.domain,
                existingCapabilities = listOf("Authorized host interface", "Input telemetry stream"),
                targetObjective = compiled?.sourceEquation
                    ?: rawSpecText.take(140).ifBlank { "Synthesize missing adaptive module" },
                expectedPrimitives = prims,
                scenarioGenerator = { n ->
                    val target = DoubleArray(n) { t -> sin(2.0 * PI * t / 18.0) }
                    val input = DoubleArray(n) { t -> target[t] + (((t * 29) % 11) - 5) * 0.06 }
                    SignalScenario(input, target)
                }
            )
        }
    }
}

data class MorphogenicAnalysis(
    val spec: TargetArchitectureSpec,
    val identifiedDeficiencies: List<String>,
    val requiredPrimitives: List<PrimitiveKind>,
    val analogyTransferNote: String,
    val synthesizedGraph: MorphogenicGraph,
    val baselineMse: Double,
    val morphedMse: Double,
    val fitness: Double,
    val executionMicros: Long,
    val invariantsPassed: Boolean,
    val fitnessHistory: List<Double>,
    val rejectedMutations: Int,
    val compiledEquationsUsed: List<String> = emptyList(),
    val emittedKotlinSource: String = "",
    val emittedJsSource: String = ""
)

data class AuthorizationBounds(
    val maxSwarmUnits: Int = 12,
    val maxMemoryKb: Int = 96,
    val maxCycleCpuMs: Int = 250,
    val allowNetworkRag: Boolean = true,
    val autoRollbackOnRegression: Boolean = true
)

data class DescendantRunReport(
    val descendantId: String,
    val inputSignal: DoubleArray,
    val targetSignal: DoubleArray,
    val outputSignal: DoubleArray,
    val mse: Double,
    val executionMicros: Long,
    val invariantsPassed: Boolean,
    val nodeSummaries: List<String>
)

data class SelfTestCheck(
    val name: String,
    val passed: Boolean,
    val detail: String
)

data class SelfTestReport(
    val checks: List<SelfTestCheck>,
    val timestamp: Long = System.currentTimeMillis()
) {
    val allPassed: Boolean get() = checks.all { it.passed }
}
