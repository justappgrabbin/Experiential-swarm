package com.example

import com.example.swarm.hdc.Hypervector
import com.example.swarm.hdc.ScaleLevel
import com.example.swarm.hdc.VsaAssociativeMemory
import com.example.swarm.hdc.VsaEntry
import com.example.swarm.knowledge.KnowledgeExtractor
import com.example.swarm.knowledge.KnowledgeSourceType
import com.example.swarm.learning.HebbianMatrix
import com.example.swarm.learning.PredictiveProcessor
import com.example.swarm.primitives.GraphEdge
import com.example.swarm.primitives.GraphNode
import com.example.swarm.primitives.MorphogenicGraph
import com.example.swarm.primitives.PrimitiveKind
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import kotlin.math.abs

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class SwarmCoreTest {

    @Test
    fun `hypervector xor bind is self inverse and preserves orthogonality`() {
        val a = Hypervector.fromSeed("concept_alpha")
        val b = Hypervector.fromSeed("concept_beta")
        val bound = a.bind(b)
        val unbound = bound.bind(b)

        assertEquals(a, unbound)
        assertTrue(abs(a.similarity(b)) < 0.15)
        assertTrue(abs(bound.similarity(a)) < 0.15)
    }

    @Test
    fun `hypervector scalar level encoding preserves proximity ordering`() {
        val v0 = Hypervector.encodeScalar(0.10, 0.0, 1.0, namespace = "temp")
        val v1 = Hypervector.encodeScalar(0.15, 0.0, 1.0, namespace = "temp")
        val v9 = Hypervector.encodeScalar(0.95, 0.0, 1.0, namespace = "temp")

        assertTrue(v0.similarity(v1) > v0.similarity(v9))
    }

    @Test
    fun `vsa associative memory bundles and resolves analogy`() {
        val mem = VsaAssociativeMemory()
        val roleOp = Hypervector.fromSeed("role::operator")
        val roleDom = Hypervector.fromSeed("role::domain")
        val kalman = Hypervector.fromSeed("kalman")
        val state = Hypervector.fromSeed("state_est")
        val pid = Hypervector.fromSeed("pid")
        val control = Hypervector.fromSeed("control")

        mem.upsert(VsaEntry("kalman", "Kalman", "Est", ScaleLevel.PRIMITIVE, kalman))
        mem.upsert(VsaEntry("state", "State", "Est", ScaleLevel.MECHANISM, state))
        mem.upsert(VsaEntry("pid", "PID", "Ctrl", ScaleLevel.PRIMITIVE, pid))
        mem.upsert(VsaEntry("control", "Control", "Ctrl", ScaleLevel.MECHANISM, control))
        mem.upsert(
            VsaEntry(
                "composite",
                "Composite",
                "Ctrl",
                ScaleLevel.SUBSYSTEM,
                roleOp.bind(pid).bind(roleDom.bind(control))
            )
        )

        val nearest = mem.queryNearest(kalman, topK = 1)
        assertEquals("kalman", nearest.first().entry.id)
        assertTrue(mem.totalBytes() > 0)
    }

    @Test
    fun `morphogenic graph executes primitives and round-trips json`() {
        val nodes = mutableListOf(
            GraphNode("n1", PrimitiveKind.KALMAN_1D, paramA = 0.25, paramB = 0.05),
            GraphNode("n2", PrimitiveKind.CLAMP_STABILIZER, paramA = 0.3, paramB = 0.05)
        )
        val edges = mutableListOf(GraphEdge("n1", "n2", weight = 1.0))
        val graph = MorphogenicGraph("g_test", "KalmanGuard", nodes, edges)

        val restored = MorphogenicGraph.fromJson(graph.toJson())
        val signal = doubleArrayOf(0.1, 0.9, 0.2, 0.8, 0.15, 0.85, 0.25, 0.75)
        val clean = doubleArrayOf(0.2, 0.5, 0.3, 0.5, 0.3, 0.5, 0.3, 0.5)

        val res = restored.execute(signal, clean)
        assertTrue(res.invariantsPassed)
        assertEquals(signal.size, res.output.size)
        assertEquals(2, res.nodeActivations.size)
    }

    @Test
    fun `predictive processor reduces free energy over repeated observations`() {
        val pp = PredictiveProcessor(dim = 8)
        val hebb = HebbianMatrix(size = 8)
        val obs = doubleArrayOf(0.6, -0.3, 0.4, 0.2, -0.5, 0.7, 0.1, -0.2)

        val first = pp.process(obs).freeEnergy
        var latest = first
        repeat(10) {
            hebb.step(obs)
            latest = pp.process(obs).freeEnergy
        }
        assertTrue("Expected free energy to decrease", latest < first)
        assertTrue(hebb.meanPlasticity() > 0.0)
    }

    @Test
    fun `knowledge extractor parses equations primitives and validates`() {
        val doc = """
            Recursive Kalman state estimation minimizes covariance.
            x_hat = x_prev + K * (z - x_prev).
            Measurement -> Kalman gain -> bounded clamp safety.
        """.trimIndent()

        val extracted = KnowledgeExtractor.extractAndValidate(
            id = "k_test",
            title = "Kalman Estimation",
            sourceType = KnowledgeSourceType.OFFLINE_CORPUS,
            sourceRef = "test://doc",
            rawText = doc
        )

        assertTrue(extracted.mappedPrimitives.contains(PrimitiveKind.KALMAN_1D))
        assertTrue(extracted.equations.isNotEmpty())
        assertTrue(extracted.causalRelations.isNotEmpty())
        assertTrue(extracted.validationScore > 0.3)
    }

    @Test
    fun `equation compiler distinguishes two-point and four-point moving averages accurately`() {
        val twoPoint = KnowledgeExtractor.probeEquation(
            "y[t] = (x[t] + x[t-1]) / 2",
            doubleArrayOf(2.0, 4.0, 8.0)
        )
        val fourPoint = KnowledgeExtractor.probeEquation(
            "y[t] = (x[t] + x[t-1] + x[t-2] + x[t-3]) / 4",
            doubleArrayOf(0.0, 2.0, 4.0, 6.0)
        )

        assertTrue(twoPoint.compiledSuccessfully)
        assertTrue(fourPoint.compiledSuccessfully)
        assertEquals(6.0, twoPoint.lastValue, 1e-6)
        assertEquals(3.0, fourPoint.lastValue, 1e-6)
        assertEquals(4, twoPoint.kleinDuals.size)
    }

    @Test
    fun `truthful validation strictly rejects mechanisms worse than noisy baseline`() {
        val bad = KnowledgeExtractor.probeEquation(
            "y[t] = x[t] * 4.5",
            doubleArrayOf(1.0, 2.0, 3.0)
        )
        assertEquals(com.example.swarm.knowledge.ValidationStatus.REJECTED, bad.validationStatus)
        assertTrue("Score must be < 0.35 when worse than baseline", bad.validationScore < 0.35)
    }

    @Test
    fun `hexagram differentiation builds structured spacetime ontological address and emits code`() {
        val mem = Hypervector.fromSeed("unit_hex_test")
        val addr = com.example.swarm.hdc.HexagramDifferentiator.buildAddress(
            domain = "State Estimation",
            memory = mem,
            freeEnergy = 0.35,
            energy = 0.85,
            cycle = 4,
            posX = 0.42f,
            posY = 0.78f,
            scale = ScaleLevel.SUBSYSTEM,
            generation = 2,
            unitTag = "u2"
        ).format()
        assertTrue(addr.startsWith("onto://state-estima/hx"))
        assertTrue(addr.contains("/t04@("))

        val graph = MorphogenicGraph(
            "g_ast",
            "CompiledTwoPt",
            mutableListOf(
                GraphNode("n0", PrimitiveKind.COMPILED_EXPRESSION, expressionSource = "y[t] = (x[t] + x[t-1]) / 2"),
                GraphNode("n1", PrimitiveKind.CLAMP_STABILIZER)
            ),
            mutableListOf(GraphEdge("n0", "n1", 1.0))
        )
        val kt = graph.emitStandaloneSource("Kotlin")
        val js = graph.emitStandaloneSource("JavaScript")
        assertTrue(kt.contains("object EvolvedOrganism"))
        assertTrue(js.contains("export function executeOrganism"))
    }
}
