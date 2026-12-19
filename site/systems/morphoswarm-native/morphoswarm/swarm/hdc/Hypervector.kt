package com.example.swarm.hdc

import java.nio.ByteBuffer
import java.security.MessageDigest
import kotlin.math.abs
import kotlin.math.roundToInt

/**
 * Quantized 2048-bit Binary Spatter Code (BSC) Hypervector packed into 32 Long words (256 bytes).
 * Supports CPU-first bitwise XOR binding, cyclic permutation, majority-vote bundling,
 * scalar level-encoding, and Hamming/cosine similarity with zero floating-point overhead.
 */
class Hypervector(val words: LongArray) {

    init {
        require(words.size == WORD_COUNT) {
            "Hypervector requires $WORD_COUNT 64-bit words ($DIMENSIONS bits), got ${words.size}"
        }
    }

    /** Bitwise XOR binding (self-inverse: A.bind(B).bind(B) == A). */
    fun bind(other: Hypervector): Hypervector {
        val out = LongArray(WORD_COUNT)
        for (i in 0 until WORD_COUNT) {
            out[i] = words[i] xor other.words[i]
        }
        return Hypervector(out)
    }

    /** Cyclic bit-shift permutation across the 2048-bit ring for order & sequence encoding. */
    fun permute(steps: Int = 1): Hypervector {
        val shift = ((steps % DIMENSIONS) + DIMENSIONS) % DIMENSIONS
        if (shift == 0) return Hypervector(words.copyOf())
        val wordShift = shift / 64
        val bitShift = shift % 64
        val out = LongArray(WORD_COUNT)
        for (i in 0 until WORD_COUNT) {
            val srcIdx = (i - wordShift + WORD_COUNT) % WORD_COUNT
            val prevIdx = (srcIdx - 1 + WORD_COUNT) % WORD_COUNT
            out[i] = if (bitShift == 0) {
                words[srcIdx]
            } else {
                (words[srcIdx] shl bitShift) or (words[prevIdx] ushr (64 - bitShift))
            }
        }
        return Hypervector(out)
    }

    /** Bipolar cosine-equivalent similarity in [-1.0, 1.0]: 1 - 2 * hamming / D. */
    fun similarity(other: Hypervector): Double {
        var diffBits = 0
        for (i in 0 until WORD_COUNT) {
            diffBits += java.lang.Long.bitCount(words[i] xor other.words[i])
        }
        return 1.0 - (2.0 * diffBits / DIMENSIONS.toDouble())
    }

    /** Normalized overlap in [0.0, 1.0] where 0.5 is orthogonal noise. */
    fun overlap(other: Hypervector): Double = (similarity(other) + 1.0) * 0.5

    /** Fraction of set bits (around 0.50 for dense BSC, lower for sparse codes). */
    fun density(): Double {
        var ones = 0
        for (w in words) ones += java.lang.Long.bitCount(w)
        return ones / DIMENSIONS.toDouble()
    }

    fun activeBitsCount(): Int {
        var ones = 0
        for (w in words) ones += java.lang.Long.bitCount(w)
        return ones
    }

    /** Compact hex representation for Room persistence and telemetry inspection. */
    fun toHex(): String {
        val sb = StringBuilder(WORD_COUNT * 16)
        for (w in words) {
            sb.append(w.toULong().toString(16).padStart(16, '0'))
        }
        return sb.toString()
    }

    /** Sample first N bits as 0/1 array for visual bit-grid rendering. */
    fun sampleBits(count: Int = 64): List<Boolean> {
        val clamped = count.coerceIn(1, DIMENSIONS)
        return List(clamped) { idx ->
            val wordIdx = idx / 64
            val bitIdx = idx % 64
            ((words[wordIdx] ushr bitIdx) and 1L) == 1L
        }
    }

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is Hypervector) return false
        return words.contentEquals(other.words)
    }

    override fun hashCode(): Int = words.contentHashCode()

    companion object {
        const val DIMENSIONS = 2048
        const val WORD_COUNT = DIMENSIONS / 64 // 32 Longs = 256 bytes

        fun zero(): Hypervector = Hypervector(LongArray(WORD_COUNT))

        fun fromHex(hex: String): Hypervector {
            if (hex.length != WORD_COUNT * 16) return fromSeed(hex)
            val words = LongArray(WORD_COUNT)
            for (i in 0 until WORD_COUNT) {
                val chunk = hex.substring(i * 16, (i + 1) * 16)
                words[i] = chunk.toULong(16).toLong()
            }
            return Hypervector(words)
        }

        /** Deterministic pseudo-random hypervector derived from SHA-256 + SplitMix64. */
        fun fromSeed(seed: String): Hypervector {
            val digest = MessageDigest.getInstance("SHA-256").digest(seed.toByteArray())
            val buf = ByteBuffer.wrap(digest)
            var state = buf.long xor (buf.long shl 1) xor buf.long xor buf.long
            val words = LongArray(WORD_COUNT)
            for (i in 0 until WORD_COUNT) {
                state += -7046029254386353131L
                var z = state
                z = (z xor (z ushr 30)) * -4658895280553007687L
                z = (z xor (z ushr 27)) * -7723592293110705685L
                words[i] = z xor (z ushr 31)
            }
            return Hypervector(words)
        }

        /**
         * Sparse Distributed Representation (SDR) hypervector with target active density.
         */
        fun sparseFromSeed(seed: String, targetDensity: Double = 0.15): Hypervector {
            val dense = fromSeed(seed)
            val maskA = fromSeed("$seed::maskA")
            val maskB = fromSeed("$seed::maskB")
            val out = LongArray(WORD_COUNT)
            // ~12.5% density via 3-way AND when targetDensity <= 0.18, ~25% via 2-way AND
            for (i in 0 until WORD_COUNT) {
                out[i] = if (targetDensity <= 0.18) {
                    dense.words[i] and maskA.words[i] and maskB.words[i]
                } else {
                    dense.words[i] and maskA.words[i]
                }
            }
            return Hypervector(out)
        }

        /**
         * Thermometer / level-hypervector encoding so nearby scalar values maintain smooth similarity.
         */
        fun encodeScalar(
            value: Double,
            min: Double = 0.0,
            max: Double = 1.0,
            levels: Int = 32,
            namespace: String = "scalar"
        ): Hypervector {
            val base0 = fromSeed("$namespace::level_0")
            val base1 = fromSeed("$namespace::level_1")
            val norm = if (max > min) ((value - min) / (max - min)).coerceIn(0.0, 1.0) else 0.5
            val splitBit = (norm * DIMENSIONS).roundToInt().coerceIn(0, DIMENSIONS)
            val out = LongArray(WORD_COUNT)
            for (b in 0 until DIMENSIONS) {
                val wordIdx = b / 64
                val bitIdx = b % 64
                val src = if (b < splitBit) base1.words[wordIdx] else base0.words[wordIdx]
                if (((src ushr bitIdx) and 1L) == 1L) {
                    out[wordIdx] = out[wordIdx] or (1L shl bitIdx)
                }
            }
            // Add subtle level-quantized perturbation for local smoothness
            val bin = (norm * levels).roundToInt()
            val binVec = fromSeed("$namespace::bin::$bin")
            for (i in 0 until WORD_COUNT) {
                // Keep 85% thermometer structure + 15% bin identity
                if (i % 7 == 0) out[i] = out[i] xor (binVec.words[i] and 0x0F0F0F0F0F0F0F0FL)
            }
            return Hypervector(out)
        }

        /**
         * Majority-vote bundling (+) across a list of hypervectors with deterministic tie-breaking.
         */
        fun bundle(vectors: List<Hypervector>, tieSeed: String = "bundle_tie"): Hypervector {
            if (vectors.isEmpty()) return zero()
            if (vectors.size == 1) return Hypervector(vectors[0].words.copyOf())

            val effective = if (vectors.size % 2 == 0) {
                vectors + fromSeed("$tieSeed::${vectors.size}")
            } else {
                vectors
            }
            val threshold = effective.size / 2
            val out = LongArray(WORD_COUNT)

            for (wordIdx in 0 until WORD_COUNT) {
                var resultWord = 0L
                for (bitIdx in 0 until 64) {
                    var count = 0
                    val mask = 1L shl bitIdx
                    for (v in effective) {
                        if ((v.words[wordIdx] and mask) != 0L) count++
                    }
                    if (count > threshold) {
                        resultWord = resultWord or mask
                    }
                }
                out[wordIdx] = resultWord
            }
            return Hypervector(out)
        }

        /** Encode a sequence of concepts using cyclic permutation: sum_t permute(v_t, t). */
        fun encodeSequence(items: List<Hypervector>): Hypervector {
            if (items.isEmpty()) return zero()
            val permuted = items.mapIndexed { idx, vec -> vec.permute(idx) }
            return bundle(permuted, "seq_${items.size}")
        }
    }
}

enum class ScaleLevel {
    PRIMITIVE,
    MECHANISM,
    SUBSYSTEM,
    ECOSYSTEM
}

data class VsaEntry(
    val id: String,
    val label: String,
    val domain: String,
    val scale: ScaleLevel,
    val vector: Hypervector,
    val metadata: String = ""
)

data class SimilarityMatch(
    val entry: VsaEntry,
    val similarity: Double
)

/**
 * High-dimensional associative & cleanup memory supporting multiscale reasoning
 * and cross-domain structural analogy: A : B :: C : ?  =>  query = B ⊗ A ⊗ C.
 */
class VsaAssociativeMemory {
    private val entries = LinkedHashMap<String, VsaEntry>()

    @Synchronized
    fun upsert(entry: VsaEntry) {
        entries[entry.id] = entry
    }

    @Synchronized
    fun allEntries(): List<VsaEntry> = entries.values.toList()

    @Synchronized
    fun get(id: String): VsaEntry? = entries[id]

    @Synchronized
    fun queryNearest(
        query: Hypervector,
        topK: Int = 5,
        scaleFilter: ScaleLevel? = null,
        excludeIds: Set<String> = emptySet()
    ): List<SimilarityMatch> {
        return entries.values
            .asSequence()
            .filter { scaleFilter == null || it.scale == scaleFilter }
            .filter { it.id !in excludeIds }
            .map { SimilarityMatch(it, query.similarity(it.vector)) }
            .sortedByDescending { it.similarity }
            .take(topK)
            .toList()
    }

    /**
     * Solve A : B :: C : ? via XOR unbinding and rebinding: query = B ⊗ A ⊗ C.
     */
    @Synchronized
    fun solveAnalogy(idA: String, idB: String, idC: String, topK: Int = 3): List<SimilarityMatch> {
        val a = entries[idA]?.vector ?: return emptyList()
        val b = entries[idB]?.vector ?: return emptyList()
        val c = entries[idC]?.vector ?: return emptyList()
        val relation = b.bind(a)
        val target = relation.bind(c)
        return queryNearest(target, topK = topK, excludeIds = setOf(idA, idB, idC))
    }

    /**
     * Construct a multiscale composite hypervector spanning Primitive -> Mechanism -> Subsystem.
     */
    fun composeMultiscale(
        id: String,
        label: String,
        domain: String,
        primitiveIds: List<String>,
        roleTags: List<String>,
        scale: ScaleLevel
    ): VsaEntry {
        val boundParts = primitiveIds.mapIndexed { idx, pid ->
            val pVec = entries[pid]?.vector ?: Hypervector.fromSeed("prim::$pid")
            val role = Hypervector.fromSeed("role::${roleTags.getOrElse(idx) { "op_$idx" }}")
            pVec.bind(role).permute(idx)
        }
        val domainVec = Hypervector.fromSeed("domain::$domain")
        val composite = Hypervector.bundle(boundParts + domainVec, "compose_$id")
        val entry = VsaEntry(
            id = id,
            label = label,
            domain = domain,
            scale = scale,
            vector = composite,
            metadata = "primitives=${primitiveIds.joinToString(",")}"
        )
        upsert(entry)
        return entry
    }

    fun totalBytes(): Int = entries.size * Hypervector.WORD_COUNT * 8
}
