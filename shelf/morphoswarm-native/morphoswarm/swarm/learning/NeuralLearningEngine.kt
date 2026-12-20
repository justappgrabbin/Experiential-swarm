package com.example.swarm.learning

import com.example.swarm.primitives.GraphEdge
import com.example.swarm.primitives.GraphNode
import com.example.swarm.primitives.MorphogenicGraph
import com.example.swarm.primitives.PrimitiveKind
import kotlin.math.abs
import kotlin.math.exp
import kotlin.math.ln
import kotlin.math.max
import kotlin.math.sqrt
import kotlin.random.Random

/**
 * Lightweight online Hebbian + Anti-Hebbian synaptic weight matrix with Oja normalization.
 * Captures co-activation correlations and lateral decorrelation with zero backpropagation or LLM.
 */
class HebbianMatrix(val size: Int = 8) {
    val weights: Array<DoubleArray> = Array(size) { i ->
        DoubleArray(size) { j -> if (i == j) 0.45 else 0.08 * ((i + j) % 3 - 1) }
    }

    /**
     * Perform one online Hebbian + Anti-Hebbian step:
     * Δw_ij = η * y_i * (x_j - y_i * w_ij) - γ * y_i * y_j (anti-Hebbian lateral competition for i != j).
     */
    fun step(input: DoubleArray, learningRate: Double = 0.08, antiRate: Double = 0.025): DoubleArray {
        val x = DoubleArray(size) { i -> input.getOrElse(i) { 0.0 }.coerceIn(-3.0, 3.0) }
        val y = DoubleArray(size)
        for (i in 0 until size) {
            var sum = 0.0
            for (j in 0 until size) {
                sum += weights[i][j] * x[j]
            }
            y[i] = kotlin.math.tanh(sum)
        }

        for (i in 0 until size) {
            var normSq = 0.0
            for (j in 0 until size) {
                val hebbian = learningRate * y[i] * (x[j] - y[i] * weights[i][j])
                val antiHebbian = if (i != j) antiRate * y[i] * y[j] else 0.0
                weights[i][j] = (weights[i][j] + hebbian - antiHebbian).coerceIn(-1.5, 1.5)
                normSq += weights[i][j] * weights[i][j]
            }
            val norm = sqrt(normSq)
            if (norm > 2.2) {
                for (j in 0 until size) weights[i][j] /= (norm / 1.8)
            }
        }
        return y
    }

    fun meanPlasticity(): Double {
        var sum = 0.0
        for (row in weights) for (w in row) sum += abs(w)
        return sum / (size * size)
    }
}

data class PredictiveStepResult(
    val freeEnergy: Double,
    val predictionError: Double,
    val curiosityReward: Double,
    val latentState: DoubleArray
)

/**
 * Predictive Processing + Intrinsic Curiosity engine.
 * Minimizes variational free energy (prediction error) and rewards learning progress.
 */
class PredictiveProcessor(val dim: Int = 8) {
    private val generativeWeights = Array(dim) { i ->
        DoubleArray(dim) { j -> if (i == j) 0.7 else 0.05 }
    }
    private val latent = DoubleArray(dim) { 0.1 }
    private var previousError = 1.0

    fun process(observation: DoubleArray, stepRate: Double = 0.15): PredictiveStepResult {
        val obs = DoubleArray(dim) { i -> observation.getOrElse(i) { 0.0 }.coerceIn(-5.0, 5.0) }
        val pred = DoubleArray(dim)
        for (i in 0 until dim) {
            var s = 0.0
            for (j in 0 until dim) s += generativeWeights[i][j] * latent[j]
            pred[i] = s
        }

        var sqErr = 0.0
        val error = DoubleArray(dim)
        for (i in 0 until dim) {
            error[i] = obs[i] - pred[i]
            sqErr += error[i] * error[i]
        }
        val mse = sqErr / dim
        val freeEnergy = 0.5 * sqErr

        // Update latent causes to reduce prediction error
        for (j in 0 until dim) {
            var grad = 0.0
            for (i in 0 until dim) grad += error[i] * generativeWeights[i][j]
            latent[j] = (latent[j] + stepRate * grad).coerceIn(-4.0, 4.0)
        }

        // Update generative model slowly
        for (i in 0 until dim) {
            for (j in 0 until dim) {
                generativeWeights[i][j] = (generativeWeights[i][j] + 0.04 * error[i] * latent[j])
                    .coerceIn(-2.0, 2.0)
            }
        }

        // Intrinsic curiosity: learning progress + novelty sweet spot
        val progress = max(0.0, previousError - mse)
        val novelty = mse * exp(-mse * 0.5)
        val curiosity = (progress * 1.4 + novelty * 0.6).coerceIn(0.0, 1.0)
        previousError = 0.7 * previousError + 0.3 * mse

        return PredictiveStepResult(
            freeEnergy = freeEnergy,
            predictionError = mse,
            curiosityReward = curiosity,
            latentState = latent.copyOf()
        )
    }
}

data class EvolutionaryResult(
    val bestGraph: MorphogenicGraph,
    val bestFitness: Double,
    val bestMse: Double,
    val generationsEvaluated: Int,
    val fitnessHistory: List<Double>,
    val rejectedMutations: Int
)

/**
 * Lightweight (mu + lambda) Evolutionary Computation + Q-table primitive selector
 * for autonomous topology and parameter optimization on CPU.
 */
class EvolutionaryOptimizer(private val rng: Random = Random(42)) {

    private val qTable = HashMap<PrimitiveKind, Double>().apply {
        PrimitiveKind.entries.forEach { put(it, 0.5) }
    }

    fun updateQValue(kind: PrimitiveKind, reward: Double, alpha: Double = 0.25) {
        val old = qTable[kind] ?: 0.5
        qTable[kind] = (old + alpha * (reward - old)).coerceIn(0.0, 2.0)
    }

    fun qScores(): Map<PrimitiveKind, Double> = qTable.toMap()

    /**
     * Evolve a MorphogenicGraph to minimize error against [target] on [input]
     * while penalizing computational complexity and failed invariants.
     */
    fun evolve(
        seedGraph: MorphogenicGraph,
        input: DoubleArray,
        target: DoubleArray,
        secondary: DoubleArray? = null,
        candidatePool: List<PrimitiveKind>,
        generations: Int = 6,
        populationSize: Int = 6
    ): EvolutionaryResult {
        var champion = seedGraph.cloneGraph()
        var championEval = champion.execute(input, target, secondary)
        var championFitness = score(championEval.mseAgainstTarget, champion.nodes.size, championEval.invariantsPassed)
        var rejected = 0
        val history = mutableListOf(championFitness)

        repeat(generations) { gen ->
            val candidates = ArrayList<Pair<MorphogenicGraph, Double>>(populationSize)
            for (p in 0 until populationSize) {
                val mutant = champion.cloneGraph(
                    newId = "${seedGraph.graphId}_g${gen}_p$p",
                    newName = seedGraph.name
                )
                mutateGraph(mutant, candidatePool)
                mutant.adaptWeights(input, target, learningRate = 0.08)
                val eval = mutant.execute(input, target, secondary)
                if (!eval.invariantsPassed) {
                    rejected++
                    continue
                }
                val fit = score(eval.mseAgainstTarget, mutant.nodes.size, true)
                candidates.add(mutant to fit)
            }
            val bestGen = candidates.maxByOrNull { it.second }
            if (bestGen != null && bestGen.second > championFitness) {
                champion = bestGen.first
                championFitness = bestGen.second
                championEval = champion.execute(input, target, secondary)
                // Reward primitives in the winning graph
                champion.nodes.forEach { updateQValue(it.kind, championFitness) }
            } else {
                rejected += max(0, candidates.size / 2)
            }
            history.add(championFitness)
        }

        return EvolutionaryResult(
            bestGraph = champion,
            bestFitness = championFitness,
            bestMse = championEval.mseAgainstTarget,
            generationsEvaluated = generations,
            fitnessHistory = history,
            rejectedMutations = rejected
        )
    }

    private fun score(mse: Double, nodeCount: Int, invariantsPassed: Boolean): Double {
        if (!invariantsPassed) return -10.0
        val accuracyScore = 1.0 / (1.0 + mse * 4.0)
        val parsimonyPenalty = 0.02 * max(0, nodeCount - 3)
        return (accuracyScore - parsimonyPenalty).coerceIn(0.0, 1.0)
    }

    private fun mutateGraph(graph: MorphogenicGraph, pool: List<PrimitiveKind>) {
        if (graph.nodes.isEmpty()) return
        val op = rng.nextInt(3)
        when (op) {
            0 -> {
                // Parameter perturbation
                val idx = rng.nextInt(graph.nodes.size)
                val node = graph.nodes[idx]
                graph.nodes[idx] = node.copy(
                    paramA = (node.paramA + rng.nextDouble(-0.12, 0.12)).coerceIn(0.05, 0.95),
                    paramB = (node.paramB + rng.nextDouble(-0.04, 0.04)).coerceIn(0.01, 0.45)
                )
            }
            1 -> {
                // Substitute an intermediate node using Q-weighted sampling
                if (graph.nodes.size >= 2 && pool.isNotEmpty()) {
                    val idx = rng.nextInt(graph.nodes.size)
                    val chosen = sampleWeightedPrimitive(pool)
                    graph.nodes[idx] = graph.nodes[idx].copy(kind = chosen)
                }
            }
            2 -> {
                // Structural morphogenesis: insert a node if under parsimony cap (<= 5)
                if (graph.nodes.size < 5 && pool.isNotEmpty()) {
                    val newId = "n_${graph.nodes.size + 1}_${rng.nextInt(100, 999)}"
                    val chosen = sampleWeightedPrimitive(pool)
                    val anchor = graph.nodes[rng.nextInt(graph.nodes.size)]
                    graph.nodes.add(GraphNode(newId, chosen, paramA = 0.3, paramB = 0.08))
                    graph.edges.add(GraphEdge(anchor.id, newId, weight = 0.65))
                    val sink = graph.nodes.lastOrNull { it.id != newId }
                    if (sink != null && sink.id != anchor.id) {
                        graph.edges.add(GraphEdge(newId, sink.id, weight = 0.55))
                    }
                } else {
                    val idx = rng.nextInt(graph.nodes.size)
                    val node = graph.nodes[idx]
                    graph.nodes[idx] = node.copy(
                        paramA = (node.paramA + rng.nextDouble(-0.1, 0.1)).coerceIn(0.05, 0.95)
                    )
                }
            }
        }
    }

    private fun sampleWeightedPrimitive(pool: List<PrimitiveKind>): PrimitiveKind {
        var total = 0.0
        val weights = pool.map { kind ->
            val w = exp((qTable[kind] ?: 0.5) * 1.5)
            total += w
            w
        }
        var r = rng.nextDouble() * total
        for (i in pool.indices) {
            r -= weights[i]
            if (r <= 0.0) return pool[i]
        }
        return pool.last()
    }
}
