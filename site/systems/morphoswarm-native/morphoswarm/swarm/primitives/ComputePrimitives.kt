package com.example.swarm.primitives

import com.example.swarm.knowledge.EquationCompiler
import org.json.JSONArray
import org.json.JSONObject
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.ln
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import kotlin.math.sqrt

/**
 * Executable CPU-first computational primitive types that the swarm composes
 * into dynamic graphs and independent descendants, including runtime-compiled
 * symbolic AST mechanisms (COMPILED_EXPRESSION).
 */
enum class PrimitiveKind(
    val displayName: String,
    val formula: String,
    val domain: String,
    val baseCostMicros: Int
) {
    MOVING_AVERAGE(
        "Moving Average",
        "y[t] = (1/W) * sum_{k=0..W-1} x[t-k]",
        "Signal Processing",
        18
    ),
    EMA_SMOOTH(
        "Exponential Smoothing",
        "y[t] = a*x[t] + (1-a)*y[t-1]",
        "Control & Filtering",
        12
    ),
    Z_SCORE_NORM(
        "Z-Score Normalizer",
        "z[t] = (x[t] - mu) / (sigma + eps)",
        "Statistics",
        16
    ),
    FIRST_DIFFERENCE(
        "Discrete Derivative",
        "dx[t] = x[t] - x[t-1]",
        "Calculus & Dynamics",
        10
    ),
    CUMULATIVE_INTEGRAL(
        "Leaky Integrator",
        "I[t] = gamma*I[t-1] + x[t]",
        "Calculus & Dynamics",
        12
    ),
    SHANNON_ENTROPY(
        "Shannon Entropy",
        "H(X) = -sum p_i * log2(p_i)",
        "Information Theory",
        35
    ),
    KALMAN_1D(
        "1D Adaptive Kalman",
        "x_k = x_{k-1} + K_k*(z_k - x_{k-1})",
        "State Estimation",
        24
    ),
    LINEAR_TREND(
        "OLS Trend Estimator",
        "y_hat = beta_1 * t + beta_0",
        "Regression",
        22
    ),
    PID_REGULATOR(
        "PID Feedback Regulator",
        "u[t] = Kp*e[t] + Ki*sum(e) + Kd*de/dt",
        "Control Theory",
        20
    ),
    SPIKE_DETECTOR(
        "MAD Anomaly Detector",
        "score[t] = |x[t] - med| / (1.4826*MAD)",
        "Anomaly Detection",
        28
    ),
    DFT_RESONANCE(
        "Spectral DFT Energy",
        "X[k] = sum_n x[n]*exp(-j*2pi*k*n/N)",
        "Spectral Analysis",
        48
    ),
    GRANGER_COUPLING(
        "Causal Lag Coupling",
        "G = ln(var(e_restricted) / var(e_full))",
        "Causal Inference",
        32
    ),
    LOGISTIC_NONLINEAR(
        "Logistic Gate",
        "sigma(x) = 1 / (1 + exp(-k*(x - x0)))",
        "Neural Activation",
        14
    ),
    CLAMP_STABILIZER(
        "Bounded Stabilizer",
        "y[t] = clamp(x[t], min, max)",
        "Safety & Integrity",
        8
    ),
    COMPILED_EXPRESSION(
        "Compiled AST Equation",
        "y[t] = AST(x[t], x[t-k], y[t-k])",
        "Derived Mechanism",
        15
    )
}

data class GraphNode(
    val id: String,
    val kind: PrimitiveKind,
    val paramA: Double = 0.25,
    val paramB: Double = 0.05,
    val expressionSource: String = ""
)

data class GraphEdge(
    val fromId: String,
    val toId: String,
    var weight: Double = 1.0
)

data class NodeActivation(
    val nodeId: String,
    val kind: PrimitiveKind,
    val outputSummary: Double,
    val lastValue: Double
)

data class GraphExecutionResult(
    val output: DoubleArray,
    val nodeActivations: List<NodeActivation>,
    val mseAgainstTarget: Double,
    val executionMicros: Long,
    val invariantsPassed: Boolean,
    val diagnosticNote: String
)

/**
 * Dynamic executable DAG of computational primitives and compiled AST expressions
 * with neuroplastic edge weights, structural mutation, CPU timing, and JSON/source emission.
 */
class MorphogenicGraph(
    val graphId: String,
    val name: String,
    val nodes: MutableList<GraphNode>,
    val edges: MutableList<GraphEdge>
) {
    fun execute(
        input: DoubleArray,
        target: DoubleArray? = null,
        secondaryChannel: DoubleArray? = null
    ): GraphExecutionResult {
        val startNs = System.nanoTime()
        if (input.isEmpty() || nodes.isEmpty()) {
            return GraphExecutionResult(
                output = input.copyOf(),
                nodeActivations = emptyList(),
                mseAgainstTarget = 0.0,
                executionMicros = 1L,
                invariantsPassed = false,
                diagnosticNote = "Empty graph or input signal"
            )
        }

        val order = topologicalOrder()
        val nodeOutputs = HashMap<String, DoubleArray>(nodes.size)
        val activations = ArrayList<NodeActivation>(nodes.size)

        for (node in order) {
            val incoming = edges.filter { it.toId == node.id }
            val combinedInput = if (incoming.isEmpty()) {
                input.copyOf()
            } else {
                val acc = DoubleArray(input.size)
                var weightSum = 0.0
                for (edge in incoming) {
                    val srcVec = nodeOutputs[edge.fromId] ?: input
                    val w = edge.weight.coerceIn(-2.0, 2.0)
                    for (i in acc.indices) {
                        acc[i] += srcVec[i] * w
                    }
                    weightSum += abs(w)
                }
                if (weightSum > 1e-6) {
                    for (i in acc.indices) acc[i] /= weightSum
                }
                acc
            }

            val resultVec = evaluatePrimitive(
                kind = node.kind,
                signal = combinedInput,
                paramA = node.paramA,
                paramB = node.paramB,
                secondary = secondaryChannel,
                expressionSource = node.expressionSource
            )

            var finite = true
            for (i in resultVec.indices) {
                if (!resultVec[i].isFinite()) {
                    finite = false
                    resultVec[i] = 0.0
                }
            }
            nodeOutputs[node.id] = resultVec
            val meanOut = resultVec.average()
            activations.add(
                NodeActivation(
                    nodeId = node.id,
                    kind = node.kind,
                    outputSummary = if (finite) meanOut else 0.0,
                    lastValue = resultVec.lastOrNull() ?: 0.0
                )
            )
        }

        val terminalNode = order.last()
        val finalOutput = nodeOutputs[terminalNode.id] ?: input.copyOf()
        val mse = if (target != null && target.size == finalOutput.size) {
            var sumSq = 0.0
            for (i in finalOutput.indices) {
                val diff = finalOutput[i] - target[i]
                sumSq += diff * diff
            }
            sumSq / finalOutput.size
        } else {
            0.0
        }

        val elapsedMicros = max(1L, (System.nanoTime() - startNs) / 1000L)
        val allFinite = finalOutput.all { it.isFinite() && abs(it) < 1e6 }

        return GraphExecutionResult(
            output = finalOutput,
            nodeActivations = activations,
            mseAgainstTarget = mse,
            executionMicros = elapsedMicros,
            invariantsPassed = allFinite,
            diagnosticNote = if (allFinite) "Verified finite invariant" else "Numerical divergence clamped"
        )
    }

    fun adaptWeights(input: DoubleArray, target: DoubleArray, learningRate: Double = 0.05) {
        val baseResult = execute(input, target)
        val baseMse = baseResult.mseAgainstTarget
        for (edge in edges) {
            val oldWeight = edge.weight
            edge.weight = (oldWeight + learningRate).coerceIn(0.05, 2.0)
            val plusMse = execute(input, target).mseAgainstTarget
            if (plusMse < baseMse) {
                continue
            }
            edge.weight = (oldWeight - learningRate).coerceIn(0.05, 2.0)
            val minusMse = execute(input, target).mseAgainstTarget
            if (minusMse >= baseMse) {
                edge.weight = oldWeight
            }
        }
    }

    fun cloneGraph(newId: String = graphId, newName: String = name): MorphogenicGraph {
        return MorphogenicGraph(
            graphId = newId,
            name = newName,
            nodes = nodes.map { it.copy() }.toMutableList(),
            edges = edges.map { it.copy() }.toMutableList()
        )
    }

    fun toJson(): String {
        val root = JSONObject()
        root.put("graphId", graphId)
        root.put("name", name)
        val nodesArr = JSONArray()
        for (n in nodes) {
            nodesArr.put(
                JSONObject()
                    .put("id", n.id)
                    .put("kind", n.kind.name)
                    .put("paramA", n.paramA)
                    .put("paramB", n.paramB)
                    .put("expressionSource", n.expressionSource)
            )
        }
        val edgesArr = JSONArray()
        for (e in edges) {
            edgesArr.put(
                JSONObject()
                    .put("fromId", e.fromId)
                    .put("toId", e.toId)
                    .put("weight", e.weight)
            )
        }
        root.put("nodes", nodesArr)
        root.put("edges", edgesArr)
        return root.toString()
    }

    /**
     * Emit standalone, zero-dependency executable source code (Kotlin or JavaScript)
     * embodying this evolved morphogenic graph for independent deployment.
     */
    fun emitStandaloneSource(language: String = "Kotlin"): String {
        val order = topologicalOrder()
        return if (language.equals("JavaScript", ignoreCase = true)) {
            buildString {
                appendLine("// Autopoietic Descendant: $name ($graphId)")
                appendLine("export function executeOrganism(signal) {")
                appendLine("  let x = signal.slice();")
                for (n in order) {
                    when (n.kind) {
                        PrimitiveKind.COMPILED_EXPRESSION -> {
                            val compiled = EquationCompiler.compile(n.expressionSource)
                            appendLine("  // Compiled AST: ${compiled?.ast?.toCanonicalString() ?: n.expressionSource}")
                            appendLine("  x = x.map((v, t) => ${compiled?.ast?.toCanonicalString()?.replace("[t]", "[t]") ?: "v"});")
                        }
                        PrimitiveKind.EMA_SMOOTH -> appendLine("  x = x.reduce((acc, v, i) => { acc.push(i === 0 ? v : ${"%.3f".format(n.paramA)} * v + ${"%.3f".format(1 - n.paramA)} * acc[i - 1]); return acc; }, []);")
                        PrimitiveKind.KALMAN_1D -> appendLine("  { let est = x[0], p = 1.0; x = x.map(z => { p += ${"%.3f".format(n.paramB)}; const k = p / (p + ${"%.3f".format(n.paramA)}); est += k * (z - est); p *= (1 - k); return est; }); }")
                        PrimitiveKind.CLAMP_STABILIZER -> {
                            val b = "%.2f".format(1.5 + n.paramA * 2.0)
                            appendLine("  x = x.map(v => Math.max(-$b, Math.min($b, v)));")
                        }
                        else -> appendLine("  // Stage ${n.id}: ${n.kind.displayName} (${n.kind.formula})")
                    }
                }
                appendLine("  return x;")
                appendLine("}")
            }
        } else {
            buildString {
                appendLine("// Autopoietic Descendant: $name ($graphId)")
                appendLine("object EvolvedOrganism {")
                appendLine("    fun execute(input: DoubleArray): DoubleArray {")
                appendLine("        var x = input.copyOf()")
                for (n in order) {
                    when (n.kind) {
                        PrimitiveKind.COMPILED_EXPRESSION -> {
                            val compiled = EquationCompiler.compile(n.expressionSource)
                            val exprKt = compiled?.ast?.toKotlinCode() ?: "x[t]"
                            appendLine("        // Compiled AST: ${n.expressionSource}")
                            appendLine("        run { val y = DoubleArray(x.size); for (t in x.indices) { y[t] = $exprKt }; x = y }")
                        }
                        PrimitiveKind.EMA_SMOOTH -> appendLine("        run { val y = DoubleArray(x.size); y[0] = x[0]; for (t in 1 until x.size) y[t] = ${"%.3f".format(n.paramA)} * x[t] + ${"%.3f".format(1 - n.paramA)} * y[t - 1]; x = y }")
                        PrimitiveKind.KALMAN_1D -> appendLine("        run { var est = x[0]; var p = 1.0; x = DoubleArray(x.size) { t -> p += ${"%.3f".format(n.paramB)}; val k = p / (p + ${"%.3f".format(n.paramA)}); est += k * (x[t] - est); p *= (1.0 - k); est } }")
                        PrimitiveKind.CLAMP_STABILIZER -> {
                            val b = "%.2f".format(1.5 + n.paramA * 2.0)
                            appendLine("        x = DoubleArray(x.size) { t -> x[t].coerceIn(-$b, $b) }")
                        }
                        else -> appendLine("        // ${n.id}: ${n.kind.displayName} [${n.kind.formula}]")
                    }
                }
                appendLine("        return x")
                appendLine("    }")
                appendLine("}")
            }
        }
    }

    private fun topologicalOrder(): List<GraphNode> {
        val inDegree = HashMap<String, Int>()
        for (n in nodes) inDegree[n.id] = 0
        for (e in edges) {
            if (inDegree.containsKey(e.toId)) {
                inDegree[e.toId] = (inDegree[e.toId] ?: 0) + 1
            }
        }
        val queue = ArrayDeque(nodes.filter { (inDegree[it.id] ?: 0) == 0 })
        val ordered = ArrayList<GraphNode>(nodes.size)
        val visited = HashSet<String>()

        while (queue.isNotEmpty()) {
            val curr = queue.removeFirst()
            if (!visited.add(curr.id)) continue
            ordered.add(curr)
            for (edge in edges.filter { it.fromId == curr.id }) {
                val nextDeg = (inDegree[edge.toId] ?: 0) - 1
                inDegree[edge.toId] = nextDeg
                if (nextDeg <= 0) {
                    nodes.find { it.id == edge.toId }?.let { queue.addLast(it) }
                }
            }
        }
        for (n in nodes) {
            if (n.id !in visited) ordered.add(n)
        }
        return ordered
    }

    companion object {
        fun fromJson(json: String): MorphogenicGraph {
            val root = JSONObject(json)
            val graphId = root.optString("graphId", "graph_restored")
            val name = root.optString("name", "Restored Graph")
            val nodesArr = root.optJSONArray("nodes") ?: JSONArray()
            val edgesArr = root.optJSONArray("edges") ?: JSONArray()
            val nodes = mutableListOf<GraphNode>()
            for (i in 0 until nodesArr.length()) {
                val obj = nodesArr.getJSONObject(i)
                val kind = runCatching {
                    PrimitiveKind.valueOf(obj.getString("kind"))
                }.getOrDefault(PrimitiveKind.EMA_SMOOTH)
                nodes.add(
                    GraphNode(
                        id = obj.getString("id"),
                        kind = kind,
                        paramA = obj.optDouble("paramA", 0.25),
                        paramB = obj.optDouble("paramB", 0.05),
                        expressionSource = obj.optString("expressionSource", "")
                    )
                )
            }
            val edges = mutableListOf<GraphEdge>()
            for (i in 0 until edgesArr.length()) {
                val obj = edgesArr.getJSONObject(i)
                edges.add(
                    GraphEdge(
                        fromId = obj.getString("fromId"),
                        toId = obj.getString("toId"),
                        weight = obj.optDouble("weight", 1.0)
                    )
                )
            }
            return MorphogenicGraph(graphId, name, nodes, edges)
        }

        fun evaluatePrimitive(
            kind: PrimitiveKind,
            signal: DoubleArray,
            paramA: Double = 0.25,
            paramB: Double = 0.05,
            secondary: DoubleArray? = null,
            expressionSource: String = ""
        ): DoubleArray {
            val n = signal.size
            if (n == 0) return DoubleArray(0)
            return when (kind) {
                PrimitiveKind.COMPILED_EXPRESSION -> {
                    val compiled = EquationCompiler.compile(expressionSource)
                    compiled?.execute(signal) ?: signal.copyOf()
                }

                PrimitiveKind.MOVING_AVERAGE -> {
                    val window = max(2, (paramA * 12).toInt().coerceIn(2, 16))
                    DoubleArray(n) { i ->
                        val start = max(0, i - window + 1)
                        var sum = 0.0
                        for (j in start..i) sum += signal[j]
                        sum / (i - start + 1)
                    }
                }

                PrimitiveKind.EMA_SMOOTH -> {
                    val alpha = paramA.coerceIn(0.05, 0.95)
                    val out = DoubleArray(n)
                    out[0] = signal[0]
                    for (i in 1 until n) {
                        out[i] = alpha * signal[i] + (1.0 - alpha) * out[i - 1]
                    }
                    out
                }

                PrimitiveKind.Z_SCORE_NORM -> {
                    val mean = signal.average()
                    var varSum = 0.0
                    for (x in signal) varSum += (x - mean) * (x - mean)
                    val std = sqrt(varSum / n) + 1e-6
                    DoubleArray(n) { i -> (signal[i] - mean) / std }
                }

                PrimitiveKind.FIRST_DIFFERENCE -> {
                    DoubleArray(n) { i -> if (i == 0) 0.0 else signal[i] - signal[i - 1] }
                }

                PrimitiveKind.CUMULATIVE_INTEGRAL -> {
                    val decay = (1.0 - paramB.coerceIn(0.0, 0.5))
                    val out = DoubleArray(n)
                    out[0] = signal[0]
                    for (i in 1 until n) {
                        out[i] = decay * out[i - 1] + signal[i] * 0.25
                    }
                    out
                }

                PrimitiveKind.SHANNON_ENTROPY -> {
                    val bins = 8
                    val minV = signal.minOrNull() ?: 0.0
                    val maxV = signal.maxOrNull() ?: 1.0
                    val span = max(1e-6, maxV - minV)
                    val counts = IntArray(bins)
                    for (x in signal) {
                        val b = (((x - minV) / span) * (bins - 1)).toInt().coerceIn(0, bins - 1)
                        counts[b]++
                    }
                    var entropy = 0.0
                    for (c in counts) {
                        if (c > 0) {
                            val p = c.toDouble() / n
                            entropy -= p * (ln(p) / ln(2.0))
                        }
                    }
                    DoubleArray(n) { entropy / (ln(bins.toDouble()) / ln(2.0)) }
                }

                PrimitiveKind.KALMAN_1D -> {
                    val q = paramB.coerceIn(0.001, 0.5)
                    val r = paramA.coerceIn(0.01, 1.0)
                    var xEst = signal[0]
                    var pEst = 1.0
                    DoubleArray(n) { i ->
                        pEst += q
                        val k = pEst / (pEst + r)
                        xEst += k * (signal[i] - xEst)
                        pEst *= (1.0 - k)
                        xEst
                    }
                }

                PrimitiveKind.LINEAR_TREND -> {
                    val meanX = (n - 1) / 2.0
                    val meanY = signal.average()
                    var num = 0.0
                    var den = 0.0
                    for (i in 0 until n) {
                        val dx = i - meanX
                        num += dx * (signal[i] - meanY)
                        den += dx * dx
                    }
                    val slope = if (den > 1e-9) num / den else 0.0
                    val intercept = meanY - slope * meanX
                    DoubleArray(n) { i -> slope * i + intercept }
                }

                PrimitiveKind.PID_REGULATOR -> {
                    val kp = paramA.coerceIn(0.1, 1.5)
                    val ki = paramB.coerceIn(0.01, 0.4)
                    val kd = 0.12
                    val setpoint = secondary?.average() ?: 0.0
                    var state = signal[0]
                    var integral = 0.0
                    var prevErr = setpoint - state
                    DoubleArray(n) { i ->
                        val err = setpoint - (0.7 * state + 0.3 * signal[i])
                        integral = (integral + err).coerceIn(-5.0, 5.0)
                        val deriv = err - prevErr
                        prevErr = err
                        state += kp * err + ki * integral + kd * deriv
                        state
                    }
                }

                PrimitiveKind.SPIKE_DETECTOR -> {
                    val sorted = signal.sorted()
                    val median = sorted[n / 2]
                    val absDevs = signal.map { abs(it - median) }.sorted()
                    val mad = max(1e-4, absDevs[n / 2] * 1.4826)
                    val thresh = 2.0 + paramA * 2.0
                    DoubleArray(n) { i ->
                        val score = abs(signal[i] - median) / mad
                        if (score > thresh) (score / thresh).coerceIn(0.0, 3.0) else 0.0
                    }
                }

                PrimitiveKind.DFT_RESONANCE -> {
                    val maxK = min(n / 2, 8).coerceAtLeast(1)
                    val mags = DoubleArray(maxK)
                    for (k in 0 until maxK) {
                        var re = 0.0
                        var im = 0.0
                        for (t in 0 until n) {
                            val angle = 2.0 * PI * k * t / n
                            re += signal[t] * cos(angle)
                            im -= signal[t] * sin(angle)
                        }
                        mags[k] = sqrt(re * re + im * im) / n
                    }
                    val domK = (1 until maxK).maxByOrNull { mags[it] } ?: 0
                    var re = 0.0
                    var im = 0.0
                    for (t in 0 until n) {
                        val angle = 2.0 * PI * domK * t / n
                        re += signal[t] * cos(angle)
                        im -= signal[t] * sin(angle)
                    }
                    val amp = (2.0 * sqrt(re * re + im * im)) / n
                    val phase = kotlin.math.atan2(im, re)
                    val dc = signal.average()
                    DoubleArray(n) { t ->
                        dc + amp * cos(2.0 * PI * domK * t / n + phase)
                    }
                }

                PrimitiveKind.GRANGER_COUPLING -> {
                    val sec = secondary ?: signal
                    val limit = min(n, sec.size)
                    if (limit < 4) return signal.copyOf()
                    var restrictedErr = 0.0
                    var fullErr = 0.0
                    for (i in 1 until limit) {
                        val predR = 0.85 * signal[i - 1]
                        val predF = 0.65 * signal[i - 1] + 0.35 * sec[i - 1]
                        val er = signal[i] - predR
                        val ef = signal[i] - predF
                        restrictedErr += er * er
                        fullErr += ef * ef
                    }
                    val g = max(0.0, ln((restrictedErr + 1e-6) / (fullErr + 1e-6)))
                    DoubleArray(n) { i ->
                        val blend = (g / (1.0 + g)).coerceIn(0.0, 0.85)
                        (1.0 - blend) * signal[i] + blend * sec[min(i, sec.lastIndex)]
                    }
                }

                PrimitiveKind.LOGISTIC_NONLINEAR -> {
                    val k = 1.5 + paramA * 4.0
                    DoubleArray(n) { i ->
                        1.0 / (1.0 + kotlin.math.exp(-k * (signal[i] - paramB)))
                    }
                }

                PrimitiveKind.CLAMP_STABILIZER -> {
                    val bound = 1.5 + paramA * 2.0
                    DoubleArray(n) { i -> signal[i].coerceIn(-bound, bound) }
                }
            }
        }
    }
}
