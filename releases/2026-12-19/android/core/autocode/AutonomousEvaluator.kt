package com.example.core.autocode

import com.example.core.semantic.GeneratedChapter

data class MandatoryGateCheck(
  val name: String,
  val passed: Boolean,
  val detail: String,
)

data class PipelineEvaluationReport(
  val narrativeCoherence: Float,
  val codeCorrectness: Float,
  val gamePlayability: Float,
  val visualIntegrity: Float,
  val movementContinuity: Float,
  val entertainmentValue: Float,
  val stlRobustness: Float, // rlstl-inspired minimum robustness margin across temporal invariants
  val mandatoryGates: List<MandatoryGateCheck>,
  val accepted: Boolean,
  val overallScore: Float,
)

data class AcceptanceHistoryEntry(
  val version: Int,
  val timestampMs: Long,
  val pipelineName: String,
  val summary: String,
  val accepted: Boolean,
  val score: Float,
)

/**
 * Autonomous Evaluator & Append-Only Acceptance Ledger.
 * Inspired by rlstl formal reward robustness & AutoNovel refinement gating:
 * High reward scores can NEVER override failed mandatory acceptance invariants.
 */
object AutonomousEvaluator {

  fun evaluateUniverse(
    chapters: List<GeneratedChapter>,
    testResults: List<MechanicTestResult>,
    pathConnected: Boolean,
    interactivePropCount: Int,
    allMeshesFinite: Boolean,
    allAddressesValid: Boolean,
    movementBoundsValid: Boolean,
  ): PipelineEvaluationReport {
    val narrative = if (chapters.isEmpty()) 0f else chapters.map { it.coherenceScore }.average().toFloat()
    val entertainment = if (chapters.isEmpty()) 0f else chapters.map { it.entertainmentScore }.average().toFloat()
    val codePassRatio = if (testResults.isEmpty()) 0f else testResults.count { it.passed }.toFloat() / testResults.size
    val playability = ((if (pathConnected) 0.55f else 0.1f) + (interactivePropCount.coerceAtMost(8) / 8f) * 0.45f).coerceIn(0f, 1f)
    val visual = if (allMeshesFinite) 0.94f else 0.15f
    val movement = if (movementBoundsValid) 0.92f else 0.2f

    val gates = listOf(
      MandatoryGateCheck(
        name = "AutoCode Sandbox Assertions",
        passed = testResults.isNotEmpty() && testResults.all { it.passed },
        detail = "${testResults.count { it.passed }}/${testResults.size} mechanic rules passed sandbox execution",
      ),
      MandatoryGateCheck(
        name = "World Navigability & Interactive Props",
        passed = pathConnected && interactivePropCount >= 4,
        detail = "Path connected=$pathConnected · $interactivePropCount interactive props (doors/chairs/obelisks)",
      ),
      MandatoryGateCheck(
        name = "Procedural 3D Mesh Manifold Check",
        passed = allMeshesFinite,
        detail = if (allMeshesFinite) "All vertex positions and normals finite & non-degenerate" else "Invalid mesh geometry detected",
      ),
      MandatoryGateCheck(
        name = "Canonical 13-Tier Ontological Addressing",
        passed = allAddressesValid,
        detail = if (allAddressesValid) "All entities, chapters, and rules carry canonical 13-tier coordinates" else "Missing address",
      ),
    )

    val allGatesPassed = gates.all { it.passed }
    val stlRobustness = listOf(narrative, codePassRatio, playability, visual, movement, entertainment).minOrNull() ?: 0f
    val overall = (narrative * 0.18f + codePassRatio * 0.18f + playability * 0.18f + visual * 0.15f + movement * 0.14f + entertainment * 0.17f)
      .coerceIn(0f, 1f)

    return PipelineEvaluationReport(
      narrativeCoherence = narrative,
      codeCorrectness = codePassRatio,
      gamePlayability = playability,
      visualIntegrity = visual,
      movementContinuity = movement,
      entertainmentValue = entertainment,
      stlRobustness = stlRobustness,
      mandatoryGates = gates,
      accepted = allGatesPassed && stlRobustness >= 0.50f,
      overallScore = overall,
    )
  }
}
