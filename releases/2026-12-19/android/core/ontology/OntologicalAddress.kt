package com.example.core.ontology

import kotlin.math.abs
import kotlin.math.floor
import kotlin.math.roundToInt

/**
 * Preserves the five-pillar ontological addressing architecture:
 * - Movement: When
 * - Evolution: What
 * - Being: Where
 * - Design: Why
 * - Space: Who
 *
 * Canonical 13-tier address:
 * Planetary -> Dimension -> Gate -> Line -> Color -> Tone -> Base ->
 * Degree -> Minute -> Second -> Arc-second -> Zodiac -> House
 */
enum class OntologicalPillar(val label: String, val interrogative: String) {
  MOVEMENT("Movement", "When"),
  EVOLUTION("Evolution", "What"),
  BEING("Being", "Where"),
  DESIGN("Design", "Why"),
  SPACE("Space", "Who"),
}

enum class PlanetaryBody(val symbol: String, val orbitalDays: Double) {
  SUN("☉", 365.2422),
  EARTH("⊕", 365.2422),
  MOON("☽", 27.32166),
  NORTH_NODE("☊", -6793.476),
  SOUTH_NODE("☋", -6793.476),
  MERCURY("☿", 87.969),
  VENUS("♀", 224.701),
  MARS("♂", 686.980),
  JUPITER("♃", 4332.589),
  SATURN("♄", 10759.22),
  URANUS("♅", 30688.5),
  NEPTUNE("♆", 60182.0),
  PLUTO("♇", 90560.0),
}

enum class ZodiacSign(val displayName: String, val element: String, val startDegree: Double) {
  ARIES("Aries", "Fire", 0.0),
  TAURUS("Taurus", "Earth", 30.0),
  GEMINI("Gemini", "Air", 60.0),
  CANCER("Cancer", "Water", 90.0),
  LEO("Leo", "Fire", 120.0),
  VIRGO("Virgo", "Earth", 150.0),
  LIBRA("Libra", "Air", 180.0),
  SCORPIO("Scorpio", "Water", 210.0),
  SAGITTARIUS("Sagittarius", "Fire", 240.0),
  CAPRICORN("Capricorn", "Earth", 270.0),
  AQUARIUS("Aquarius", "Air", 300.0),
  PISCES("Pisces", "Water", 330.0),
}

data class PillarCoordinates(
  val movementWhen: String,
  val evolutionWhat: String,
  val beingWhere: String,
  val designWhy: String,
  val spaceWho: String,
)

data class OntologicalAddress(
  val planetary: PlanetaryBody,
  val dimension: OntologicalPillar,
  val gate: Int,        // 1..64
  val line: Int,        // 1..6
  val color: Int,       // 1..6
  val tone: Int,        // 1..6
  val base: Int,        // 1..5
  val degree: Int,      // 0..29 within Zodiac sign
  val minute: Int,      // 0..59
  val second: Int,      // 0..59
  val arcSecond: Int,   // 0..59 (sub-second 60th)
  val zodiac: ZodiacSign,
  val house: Int,       // 1..12
  val pillars: PillarCoordinates,
  val entityId: String,
  val absoluteLongitude: Double,
) {
  val canonical: String
    get() =
      "${planetary.name} -> ${dimension.name} -> G$gate -> L$line -> C$color -> T$tone -> B$base -> " +
        "${degree}° -> ${minute}' -> ${second}\" -> ${arcSecond}''' -> ${zodiac.displayName} -> H$house"

  val compactCode: String
    get() = "${planetary.symbol}${dimension.interrogative.first()}:$gate.$line.$color.$tone.$base@${zodiac.displayName.take(3)}$degree°H$house"

  /** Simlish-inspired phonetic signature deterministically derived from address coordinates. */
  fun phoneticSignature(): String {
    val onsets = listOf("v", "k", "s", "l", "m", "t", "r", "n", "z", "sh", "th", "ch")
    val nuclei = listOf("a", "e", "i", "o", "u", "ae", "oa", "ei")
    val codas = listOf("", "n", "l", "r", "s", "th", "k")
    val s1 = onsets[(gate + tone) % onsets.size] + nuclei[(line + color) % nuclei.size]
    val s2 = onsets[(house * 3 + base) % onsets.size] + nuclei[(degree + dimension.ordinal) % nuclei.size] + codas[(minute + arcSecond) % codas.size]
    return (s1 + s2).replaceFirstChar { it.uppercase() }
  }

  /** Normalized harmonic resonance [0f..1f] between two addressed entities. */
  fun resonanceWith(other: OntologicalAddress): Float {
    val gateDiff = abs(gate - other.gate)
    val lineHarmony = 1f - abs(line - other.line) / 6f
    val toneHarmony = 1f - abs(tone - other.tone) / 6f
    val elementMatch = if (zodiac.element == other.zodiac.element) 0.25f else 0.08f
    val pillarBonus = if (dimension == other.dimension) 0.12f else 0.05f
    val angleDelta = abs(((absoluteLongitude - other.absoluteLongitude + 540.0) % 360.0) - 180.0)
    val aspectScore = when {
      angleDelta < 10.0 -> 0.28f // Conjunction
      abs(angleDelta - 60.0) < 8.0 -> 0.22f // Sextile
      abs(angleDelta - 120.0) < 8.0 -> 0.25f // Trine
      abs(angleDelta - 180.0) < 10.0 -> 0.19f // Opposition / Magnetic polarity
      else -> 0.08f
    }
    val gateBonus = if (gateDiff == 0) 0.15f else 0f
    return (lineHarmony * 0.22f + toneHarmony * 0.18f + elementMatch + pillarBonus + aspectScore + gateBonus)
      .coerceIn(0.05f, 1.0f)
  }

  companion object {
    /** Rave Mandala wheel order starting at 302.0° (2° Aquarius = Gate 41). */
    val MANDALA_GATES = intArrayOf(
      41, 19, 13, 49, 30, 55, 37, 63, 22, 36, 25, 17, 21, 51, 42, 3,
      27, 24, 2, 23, 8, 20, 16, 35, 45, 12, 15, 52, 39, 53, 62, 56,
      31, 33, 7, 4, 29, 59, 40, 64, 47, 6, 46, 18, 48, 57, 32, 50,
      28, 44, 1, 43, 14, 34, 9, 5, 26, 11, 10, 58, 38, 54, 61, 60,
    )

    fun fromLongitude(
      longitudeDeg: Double,
      planetary: PlanetaryBody,
      dimension: OntologicalPillar,
      entityId: String,
      whenLabel: String,
      whatLabel: String,
      whereLabel: String,
      whyLabel: String,
      whoLabel: String,
      ascendantDeg: Double = 0.0,
    ): OntologicalAddress {
      val normLon = ((longitudeDeg % 360.0) + 360.0) % 360.0
      // Offset from Gate 41 start at 302.0°
      val mandalaDeg = ((normLon - 302.0) % 360.0 + 360.0) % 360.0
      val gateWidth = 360.0 / 64.0 // 5.625°
      val gateIndex = floor(mandalaDeg / gateWidth).toInt().coerceIn(0, 63)
      val gate = MANDALA_GATES[gateIndex]
      val inGateFrac = (mandalaDeg - gateIndex * gateWidth) / gateWidth

      val lineExact = inGateFrac * 6.0
      val line = floor(lineExact).toInt().coerceIn(0, 5) + 1
      val inLineFrac = lineExact - floor(lineExact)

      val colorExact = inLineFrac * 6.0
      val color = floor(colorExact).toInt().coerceIn(0, 5) + 1
      val inColorFrac = colorExact - floor(colorExact)

      val toneExact = inColorFrac * 6.0
      val tone = floor(toneExact).toInt().coerceIn(0, 5) + 1
      val inToneFrac = toneExact - floor(toneExact)

      val base = floor(inToneFrac * 5.0).toInt().coerceIn(0, 4) + 1

      val zodiacIndex = floor(normLon / 30.0).toInt().coerceIn(0, 11)
      val zodiac = ZodiacSign.entries[zodiacIndex]
      val degInSign = normLon - zodiacIndex * 30.0
      val degree = floor(degInSign).toInt().coerceIn(0, 29)
      val minExact = (degInSign - degree) * 60.0
      val minute = floor(minExact).toInt().coerceIn(0, 59)
      val secExact = (minExact - minute) * 60.0
      val second = floor(secExact).toInt().coerceIn(0, 59)
      val arcSecond = ((secExact - second) * 60.0).roundToInt().coerceIn(0, 59)

      val houseRel = ((normLon - ascendantDeg) % 360.0 + 360.0) % 360.0
      val house = floor(houseRel / 30.0).toInt().coerceIn(0, 11) + 1

      return OntologicalAddress(
        planetary = planetary,
        dimension = dimension,
        gate = gate,
        line = line,
        color = color,
        tone = tone,
        base = base,
        degree = degree,
        minute = minute,
        second = second,
        arcSecond = arcSecond,
        zodiac = zodiac,
        house = house,
        pillars = PillarCoordinates(
          movementWhen = whenLabel,
          evolutionWhat = whatLabel,
          beingWhere = whereLabel,
          designWhy = whyLabel,
          spaceWho = whoLabel,
        ),
        entityId = entityId,
        absoluteLongitude = normLon,
      )
    }

    /** Deterministically addresses any world entity, word, action, or AutoCode function. */
    fun addressEntity(
      seed: Long,
      entityId: String,
      dimension: OntologicalPillar,
      whoLabel: String,
      whatLabel: String,
      whereLabel: String,
      whenLabel: String,
      whyLabel: String,
      planetary: PlanetaryBody = PlanetaryBody.entries[abs((seed + entityId.hashCode()).toInt()) % PlanetaryBody.entries.size],
    ): OntologicalAddress {
      var h = seed xor entityId.hashCode().toLong()
      h = (h xor (h ushr 33)) * -0xae502812aa7333L
      h = (h xor (h ushr 33)) * -0x3b314601e57a13adL
      h = h xor (h ushr 33)
      val lon = (abs(h % 3600000L).toDouble()) / 10000.0
      val asc = (abs((seed * 31L) % 360L)).toDouble()
      return fromLongitude(
        longitudeDeg = lon,
        planetary = planetary,
        dimension = dimension,
        entityId = entityId,
        whenLabel = whenLabel,
        whatLabel = whatLabel,
        whereLabel = whereLabel,
        whyLabel = whyLabel,
        whoLabel = whoLabel,
        ascendantDeg = asc,
      )
    }
  }
}
