package com.example.core.autocode

import com.example.core.ontology.HumanDesignChart
import com.example.core.ontology.OntologicalAddress
import com.example.core.ontology.OntologicalPillar
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin

/**
 * Integrates:
 * - ATO Foundry: Addressed atomic ontological capability/form units.
 * - Model Weaver: Selective consumption & composition into recognizable 3D structures and behaviors.
 * - Neural Net Builder: Local Hebbian resonance matrix (pure math, zero pretrained weights).
 * - Tool Factory: Synthesizes functional world tools from compatible ATO units.
 */
data class AtoUnit(
  val id: String,
  val symbol: String,
  val formKind: String, // "ARCH_RING", "LANTERN_FLOCK", "ORBIT_GLYPH", "CANOPY_RIB"
  val capabilityTag: String,
  val address: OntologicalAddress,
  val colorRgb: Int,
)

data class WovenSwarmAssembly(
  val id: String,
  val title: String,
  val units: List<AtoUnit>,
  val coherence: Float,
  val anchorX: Float,
  val anchorZ: Float,
  val structuralRole: String,
)

data class GeneratedTool(
  val id: String,
  val name: String,
  val address: OntologicalAddress,
  val sourceUnits: List<String>,
  val effectSummary: String,
)

/**
 * Lightweight local Hebbian resonance network (Neural Net Builder):
 * Maps 5 Human Design domain impulses -> 4 behavioral tendencies (Humor, Diplomacy, Boldness, Inquiry).
 * Updated online from gameplay feedback without any pretrained external weights.
 */
class LocalResonanceNetwork(seed: Long) {
  // 5x4 weight matrix
  val weights: Array<FloatArray> = Array(5) { r ->
    FloatArray(4) { c ->
      val h = abs(((seed + r * 31L + c * 17L) * 2654435761L) % 100L)
      0.25f + (h / 200f)
    }
  }

  fun forward(chart: HumanDesignChart): FloatArray {
    val input = floatArrayOf(
      chart.sacralMomentum,
      chart.splenicReflex,
      chart.throatManifestation,
      chart.emotionalWaveAmp,
      chart.magneticDirection,
    )
    val out = FloatArray(4)
    for (c in 0 until 4) {
      var sum = 0f
      for (r in 0 until 5) sum += input[r] * weights[r][c]
      out[c] = (1f / (1f + kotlin.math.exp(-sum + 1.1f))).coerceIn(0.05f, 0.99f)
    }
    return out
  }

  fun reinforce(chart: HumanDesignChart, outcomeIndex: Int, reward: Float) {
    val idx = outcomeIndex.coerceIn(0, 3)
    val input = floatArrayOf(
      chart.sacralMomentum,
      chart.splenicReflex,
      chart.throatManifestation,
      chart.emotionalWaveAmp,
      chart.magneticDirection,
    )
    val lr = 0.08f * reward.coerceIn(-1f, 1f)
    for (r in 0 until 5) {
      weights[r][idx] = (weights[r][idx] + lr * input[r]).coerceIn(0.05f, 1.5f)
    }
  }
}

data class SwarmInfrastructureState(
  val atoUnits: List<AtoUnit>,
  val wovenAssemblies: List<WovenSwarmAssembly>,
  val synthesizedTools: List<GeneratedTool>,
  val resonanceWeightsSummary: String,
)

object MorphologySwarmEngine {

  fun buildInfrastructure(
    seed: Long,
    playerChart: HumanDesignChart,
    keywords: List<String>,
  ): Pair<SwarmInfrastructureState, LocalResonanceNetwork> {
    val net = LocalResonanceNetwork(seed)
    val netOut = net.forward(playerChart)

    val unitSpecs = listOf(
      Triple("ATO-Orbital-Ring", "ORBIT_GLYPH", "Harmonic Transit"),
      Triple("ATO-Lantern-Mote", "LANTERN_FLOCK", "Path Illumination"),
      Triple("ATO-Arch-Keystone", "ARCH_RING", "Threshold Integrity"),
      Triple("ATO-Canopy-Bloom", "CANOPY_RIB", "Botanical Sway"),
      Triple("ATO-Prism-Spark", "ORBIT_GLYPH", "Clue Resonance"),
      Triple("ATO-Hearth-Ember", "LANTERN_FLOCK", "Seat Comfort"),
    )

    val units = unitSpecs.mapIndexed { idx, (name, form, cap) ->
      val kw = keywords.getOrElse(idx) { name }
      val addr = OntologicalAddress.addressEntity(
        seed = seed + idx * 41L,
        entityId = "ato_$idx",
        dimension = OntologicalPillar.entries[idx % OntologicalPillar.entries.size],
        whoLabel = name,
        whatLabel = kw,
        whereLabel = form,
        whenLabel = "Cycle-$idx",
        whyLabel = cap,
      )
      val hueColor = when (idx % 3) {
        0 -> 0xE5B84B
        1 -> 0x4FD1C5
        else -> 0xF07178
      }
      AtoUnit(
        id = "ato_$idx",
        symbol = addr.phoneticSignature(),
        formKind = form,
        capabilityTag = cap,
        address = addr,
        colorRgb = hueColor,
      )
    }

    // Model Weaver: selectively consume units with highest resonance to player's primary address
    val sortedUnits = units.sortedByDescending { it.address.resonanceWith(playerChart.primaryAddress) }
    val assembly1 = WovenSwarmAssembly(
      id = "swarm_obelisk_crown",
      title = "Observatory Astrolabe Crown",
      units = sortedUnits.take(3),
      coherence = sortedUnits.take(3).map { it.address.resonanceWith(playerChart.primaryAddress) }.average().toFloat(),
      anchorX = 0f,
      anchorZ = -6f,
      structuralRole = "Physical rotating astrolabe rings & guiding lantern sprites above the central obelisk",
    )
    val assembly2 = WovenSwarmAssembly(
      id = "swarm_courtyard_arch",
      title = "Living Courtyard Archway",
      units = sortedUnits.drop(2).take(3),
      coherence = sortedUnits.drop(2).take(3).map { it.address.resonanceWith(playerChart.primaryAddress) }.average().toFloat(),
      anchorX = 5.5f,
      anchorZ = 2.0f,
      structuralRole = "Flocking luminous moths & structural ribs framing the sanctuary doorway",
    )

    // Tool Factory: compose compatible ATO units into player-usable world tools
    val tool1 = GeneratedTool(
      id = "tool_astrolabe_key",
      name = "Resonance Astrolabe (${sortedUnits.first().symbol})",
      address = sortedUnits.first().address,
      sourceUnits = sortedUnits.take(2).map { it.id },
      effectSummary = "Unlocks gate-aligned doors and highlights interactive clues in 3D AutoGame.",
    )
    val tool2 = GeneratedTool(
      id = "tool_satire_lantern",
      name = "Wry-Light Lantern (${sortedUnits.last().symbol})",
      address = sortedUnits.last().address,
      sourceUnits = sortedUnits.takeLast(2).map { it.id },
      effectSummary = "Amplifies Comedy & Drama dialogue outcomes by +18% resonance.",
    )

    val summary = "Humor=${"%.2f".format(netOut[0])} · Diplomacy=${"%.2f".format(netOut[1])} · Boldness=${"%.2f".format(netOut[2])} · Inquiry=${"%.2f".format(netOut[3])}"

    return SwarmInfrastructureState(
      atoUnits = units,
      wovenAssemblies = listOf(assembly1, assembly2),
      synthesizedTools = listOf(tool1, tool2),
      resonanceWeightsSummary = summary,
    ) to net
  }

  /** Computes deterministic 3D offset for each structural swarm element at simulation time t. */
  fun swarmElementTransform(index: Int, total: Int, t: Float, radius: Float): Triple<Float, Float, Float> {
    val angle = t * 0.85f + (index.toFloat() / total.coerceAtLeast(1)) * (2f * Math.PI.toFloat())
    val x = cos(angle) * radius
    val y = 1.6f + 0.35f * sin(t * 1.8f + index * 1.3f)
    val z = sin(angle) * radius
    return Triple(x, y, z)
  }
}
