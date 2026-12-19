package com.example.swarm.hdc

import com.example.swarm.primitives.PrimitiveKind
import kotlin.math.roundToInt

/**
 * Ontological Spacetime & 64-Hexagram Differentiation System.
 * Replaces simple genealogical strings with structured semantic coordinates:
 * `onto://<domain>/hx<01..64>.L<1..6>/t<cycle>@(<x>,<y>,<scale>)/g<gen>-<hash>`
 */
data class HexagramArchetype(
    val number: Int,       // 1..64
    val code6Bit: Int,     // 0..63 (6 binary lines)
    val name: String,
    val phaseFocus: String,
    val preferredPrimitive: PrimitiveKind
)

data class OntologicalAddress(
    val domainSlug: String,
    val hexagramNumber: Int,
    val activeLine: Int,
    val cycleTime: Int,
    val posX: Float,
    val posY: Float,
    val scale: ScaleLevel,
    val generation: Int,
    val unitTag: String
) {
    fun format(): String {
        val hx = hexagramNumber.toString().padStart(2, '0')
        val tStr = cycleTime.toString().padStart(2, '0')
        val xStr = "%.2f".format(posX)
        val yStr = "%.2f".format(posY)
        val scaleShort = scale.name.take(3)
        return "onto://$domainSlug/hx$hx.L$activeLine/t$tStr@($xStr,$yStr,$scaleShort)/g$generation-$unitTag"
    }
}

object HexagramDifferentiator {

    private val coreArchetypes = listOf(
        HexagramArchetype(1, 0b111111, "Qian · Generative Force", "Synthesis & Expansion", PrimitiveKind.DFT_RESONANCE),
        HexagramArchetype(2, 0b000000, "Kun · Receptive Substrate", "Ingestion & Grounding", PrimitiveKind.MOVING_AVERAGE),
        HexagramArchetype(3, 0b010001, "Zhun · Initial Sprouting", "Exploratory Hypothesis", PrimitiveKind.EMA_SMOOTH),
        HexagramArchetype(24, 0b000001, "Fu · Cyclic Return", "Periodic & Spectral Recovery", PrimitiveKind.DFT_RESONANCE),
        HexagramArchetype(29, 0b010010, "Kan · Deep Channel", "Recursive Kalman Filtering", PrimitiveKind.KALMAN_1D),
        HexagramArchetype(30, 0b101101, "Li · Clarity & Resonance", "Information & Entropy", PrimitiveKind.SHANNON_ENTROPY),
        HexagramArchetype(49, 0b011101, "Ge · Morphogenic Shift", "Structural Graph Mutation", PrimitiveKind.COMPILED_EXPRESSION),
        HexagramArchetype(50, 0b101110, "Ding · Alchemical Vessel", "Mechanism Consolidation", PrimitiveKind.PID_REGULATOR),
        HexagramArchetype(51, 0b001001, "Zhen · Arousing Impulse", "Spike & Anomaly Isolation", PrimitiveKind.SPIKE_DETECTOR),
        HexagramArchetype(57, 0b110110, "Xun · Gentle Penetration", "Causal Lag Coupling", PrimitiveKind.GRANGER_COUPLING),
        HexagramArchetype(63, 0b010101, "Ji Ji · Completed Form", "Independent Descendant Embodiment", PrimitiveKind.CLAMP_STABILIZER),
        HexagramArchetype(64, 0b101010, "Wei Ji · Open Horizon", "Curiosity & Adaptation", PrimitiveKind.LINEAR_TREND)
    )

    /**
     * Derive a 6-bit hexagram code (0..63 -> Hexagram 1..64) and changing line (1..6)
     * deterministically from the unit's 2048-bit VSA state and environmental prediction error.
     */
    fun differentiate(memory: Hypervector, freeEnergy: Double, cycle: Int): HexagramArchetype {
        val bits = memory.sampleBits(6)
        var code = 0
        for (i in 0 until 6) {
            if (bits[i]) code = code or (1 shl i)
        }
        // Modulate by free-energy phase to trigger morphogenic differentiation when error shifts
        val phaseShift = ((freeEnergy * 10.0).roundToInt() + cycle) and 0x3F
        val effectiveCode = code xor (phaseShift and 0b000111)

        // Match exact archetype or closest Hamming neighbor among canonical morphogenic archetypes
        val closest = coreArchetypes.minByOrNull { arch ->
            Integer.bitCount(arch.code6Bit xor effectiveCode)
        } ?: coreArchetypes.first()

        val hexNum = (effectiveCode % 64) + 1
        return closest.copy(number = hexNum, code6Bit = effectiveCode)
    }

    fun activeLine(memory: Hypervector, energy: Double): Int {
        val b = ((memory.activeBitsCount() + (energy * 6).roundToInt()) % 6)
        return b + 1
    }

    fun buildAddress(
        domain: String,
        memory: Hypervector,
        freeEnergy: Double,
        energy: Double,
        cycle: Int,
        posX: Float,
        posY: Float,
        scale: ScaleLevel,
        generation: Int,
        unitTag: String
    ): OntologicalAddress {
        val arch = differentiate(memory, freeEnergy, cycle)
        val line = activeLine(memory, energy)
        val slug = domain.lowercase()
            .replace(Regex("[^a-z0-9]+"), "-")
            .trim('-')
            .take(12)
            .ifBlank { "morpho" }
        return OntologicalAddress(
            domainSlug = slug,
            hexagramNumber = arch.number,
            activeLine = line,
            cycleTime = cycle,
            posX = posX,
            posY = posY,
            scale = scale,
            generation = generation,
            unitTag = unitTag.takeLast(6)
        )
    }
}
