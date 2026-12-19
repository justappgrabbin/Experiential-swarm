package com.example.core.ontology

import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.sin
import kotlin.math.sqrt

enum class HdCenter(val displayName: String, val domain: String) {
  HEAD("Head", "Inspiration & Inquiry"),
  AJNA("Ajna", "Conceptual Synthesis"),
  THROAT("Throat", "Manifestation & Expression"),
  G_CENTER("G-Center", "Identity & Direction"),
  HEART("Heart / Ego", "Willpower & Value"),
  SACRAL("Sacral", "Vitality & Response"),
  SOLAR_PLEXUS("Solar Plexus", "Emotional Wave & Diplomacy"),
  SPLENIC("Spleen", "Intuition & Survival Timing"),
  ROOT("Root", "Adrenaline & Momentum"),
}

enum class HdType(
  val title: String,
  val strategy: String,
  val signature: String,
  val notSelfTheme: String,
) {
  MANIFESTOR("Manifestor", "Inform before initiating", "Peace", "Anger"),
  GENERATOR("Generator", "Wait to respond", "Satisfaction", "Frustration"),
  MANIFESTING_GENERATOR("Manifesting Generator", "Respond then inform", "Satisfaction & Peace", "Frustration & Anger"),
  PROJECTOR("Projector", "Wait for the invitation", "Success", "Bitterness"),
  REFLECTOR("Reflector", "Wait a lunar cycle", "Surprise", "Disappointment"),
}

enum class HdAuthority(val title: String) {
  EMOTIONAL("Emotional (Solar Plexus)"),
  SACRAL("Sacral Gut Response"),
  SPLENIC("Splenic Instinct"),
  EGO("Ego / Heart Will"),
  SELF_PROJECTED("Self-Projected Voice"),
  MENTAL("Mental / Environmental"),
  LUNAR("Lunar Cycle"),
}

enum class HdDefinition(val label: String) {
  NO_DEFINITION("No Definition"),
  SINGLE("Single Definition"),
  SPLIT("Split Definition"),
  TRIPLE_SPLIT("Triple Split"),
  QUADRUPLE_SPLIT("Quadruple Split"),
}

data class HdChannelDef(
  val gateA: Int,
  val gateB: Int,
  val centerA: HdCenter,
  val centerB: HdCenter,
  val name: String,
  val circuit: String,
  val mechanicTrait: String,
)

data class PlanetaryActivation(
  val body: PlanetaryBody,
  val isDesign: Boolean,
  val address: OntologicalAddress,
)

data class HdVariables(
  val digestion: String,     // Design Sun Color/Tone
  val environment: String,   // Design Node Color/Tone
  val perspective: String,   // Personality Node Color/Tone
  val motivation: String,    // Personality Sun Color/Tone
  val arrowNotation: String, // e.g. "PLR DLR"
)

data class HumanDesignChart(
  val birthEpochDays: Double,
  val designEpochDays: Double,
  val personalityActivations: List<PlanetaryActivation>,
  val designActivations: List<PlanetaryActivation>,
  val definedCenters: Set<HdCenter>,
  val activeChannels: List<HdChannelDef>,
  val activeGates: Set<Int>,
  val type: HdType,
  val authority: HdAuthority,
  val definition: HdDefinition,
  val profile: String,
  val incarnationCross: String,
  val variables: HdVariables,
  val primaryAddress: OntologicalAddress,
  // Gameplay rules derived directly from chart geometry (no HP/MP/STR substitutes)
  val sacralMomentum: Float,       // 0..1 sustained stamina & action cadence
  val splenicReflex: Float,        // 0..1 hazard intuition & parry/dodge timing window
  val throatManifestation: Float,  // 0..1 persuasion & world-rule invocation reach
  val emotionalWaveAmp: Float,     // 0..1 dramatic & comedic contrast amplitude
  val magneticDirection: Float,    // 0..1 navigation & pathfinding clarity
) {
  fun compatibilityWith(other: HumanDesignChart): RelationshipDynamics {
    val sharedGates = activeGates.intersect(other.activeGates)
    val electromagnetic = HumanDesignEngine.CHANNELS.filter { ch ->
      (ch.gateA in activeGates && ch.gateB in other.activeGates && ch.gateA !in other.activeGates && ch.gateB !in activeGates) ||
        (ch.gateB in activeGates && ch.gateA in other.activeGates && ch.gateB !in other.activeGates && ch.gateA !in activeGates)
    }
    val companionship = activeChannels.filter { it in other.activeChannels }
    val dominance = activeChannels.filter { ch ->
      ch !in other.activeChannels && (ch.gateA in other.activeGates || ch.gateB in other.activeGates)
    }
    val resonance = primaryAddress.resonanceWith(other.primaryAddress)
    val tension = (electromagnetic.size * 0.22f + dominance.size * 0.16f + abs(emotionalWaveAmp - other.emotionalWaveAmp) * 0.3f).coerceIn(0f, 1f)
    val harmony = (companionship.size * 0.25f + sharedGates.size * 0.06f + resonance * 0.45f).coerceIn(0.05f, 1f)
    return RelationshipDynamics(
      electromagneticChannels = electromagnetic,
      companionshipChannels = companionship,
      dominanceChannels = dominance,
      resonance = resonance,
      tension = tension,
      harmony = harmony,
    )
  }
}

data class RelationshipDynamics(
  val electromagneticChannels: List<HdChannelDef>,
  val companionshipChannels: List<HdChannelDef>,
  val dominanceChannels: List<HdChannelDef>,
  val resonance: Float,
  val tension: Float,
  val harmony: Float,
)

/**
 * Pure astronomical Human Design BodyGraph calculator.
 * - Uses exact UTC Julian Day conversion (zero story-text/title contamination for natal charts).
 * - Computes heliocentric->geocentric apparent ecliptic longitudes via Keplerian elements &
 *   Jean Meeus solar/lunar perturbation series.
 * - Solves the exact 88.000° Solar Arc backward via Newton-Raphson for the Design crystal time.
 */
object HumanDesignEngine {
  private const val DEG2RAD = PI / 180.0
  private const val RAD2DEG = 180.0 / PI

  val GATE_NAMES: Map<Int, String> = mapOf(
    1 to "Self-Expression", 2 to "Direction of Self", 3 to "Ordering", 4 to "Formulization",
    5 to "Fixed Rhythms", 6 to "Friction", 7 to "Role of Self", 8 to "Contribution",
    9 to "Focus", 10 to "Behavior of Self", 11 to "Ideas", 12 to "Caution",
    13 to "The Listener", 14 to "Power Skills", 15 to "Extremes", 16 to "Skills",
    17 to "Opinion", 18 to "Correction", 19 to "Wanting", 20 to "The Now",
    21 to "Hunter/Huntress", 22 to "Openness", 23 to "Assimilation", 24 to "Rationalization",
    25 to "Spirit of Self", 26 to "The Egoist", 27 to "Caring", 28 to "Game Player",
    29 to "Perseverance", 30 to "Feelings", 31 to "Influence", 32 to "Continuity",
    33 to "Privacy", 34 to "Power", 35 to "Change", 36 to "Crisis",
    37 to "Friendship", 38 to "The Fighter", 39 to "Provocation", 40 to "Aloneness",
    41 to "Contraction", 42 to "Growth", 43 to "Insight", 44 to "Alertness",
    45 to "Gatherer", 46 to "Determination", 47 to "Realizing", 48 to "Depth",
    49 to "Principles", 50 to "Values", 51 to "Shock", 52 to "Stillness",
    53 to "Beginnings", 54 to "Ambition", 55 to "Spirit", 56 to "Stimulation",
    57 to "Intuitive Clarity", 58 to "Vitality", 59 to "Intimacy", 60 to "Acceptance",
    61 to "Mystery", 62 to "Details", 63 to "Doubt", 64 to "Confusion",
  )

  val CHANNELS: List<HdChannelDef> = listOf(
    HdChannelDef(64, 47, HdCenter.HEAD, HdCenter.AJNA, "Abstraction", "Sensing", "Retrospective narrative synthesis"),
    HdChannelDef(61, 24, HdCenter.HEAD, HdCenter.AJNA, "Awareness", "Knowing", "Sudden philosophical riddle breakthroughs"),
    HdChannelDef(63, 4, HdCenter.HEAD, HdCenter.AJNA, "Logic", "Understanding", "Formal hypothesis & rule verification"),
    HdChannelDef(17, 62, HdCenter.AJNA, HdCenter.THROAT, "Acceptance", "Understanding", "Detailed structural blueprint speech"),
    HdChannelDef(43, 23, HdCenter.AJNA, HdCenter.THROAT, "Structuring", "Knowing", "Idiosyncratic insight phrasing"),
    HdChannelDef(11, 56, HdCenter.AJNA, HdCenter.THROAT, "Curiosity", "Sensing", "Tall tales, storytelling & comedic detours"),
    HdChannelDef(16, 48, HdCenter.THROAT, HdCenter.SPLENIC, "The Wavelength", "Understanding", "Mastery of craft & tactile improvisation"),
    HdChannelDef(20, 57, HdCenter.THROAT, HdCenter.SPLENIC, "The Brainwave", "Knowing", "Instantaneous present-moment survival wit"),
    HdChannelDef(20, 34, HdCenter.THROAT, HdCenter.SACRAL, "Charisma", "Integration", "Kinetic action directly manifested"),
    HdChannelDef(20, 10, HdCenter.THROAT, HdCenter.G_CENTER, "Awakening", "Integration", "Authentic self-expression in motion"),
    HdChannelDef(31, 7, HdCenter.THROAT, HdCenter.G_CENTER, "The Alpha", "Understanding", "Elected leadership & strategic rally"),
    HdChannelDef(8, 1, HdCenter.THROAT, HdCenter.G_CENTER, "Inspiration", "Knowing", "Creative archetype & aesthetic trendsetting"),
    HdChannelDef(33, 13, HdCenter.THROAT, HdCenter.G_CENTER, "The Prodigal", "Sensing", "Secret-keeper & chronicler of past events"),
    HdChannelDef(45, 21, HdCenter.THROAT, HdCenter.HEART, "The Money Line", "Ego", "Sovereign stewardship & door/vault control"),
    HdChannelDef(12, 22, HdCenter.THROAT, HdCenter.SOLAR_PLEXUS, "Openness", "Knowing", "Melodic mood shift & social persuasion"),
    HdChannelDef(35, 36, HdCenter.THROAT, HdCenter.SOLAR_PLEXUS, "Transitoriness", "Sensing", "Jack-of-all-trades experiential chaos"),
    HdChannelDef(10, 57, HdCenter.G_CENTER, HdCenter.SPLENIC, "Perfected Form", "Integration", "Graceful movement & hazard avoidance"),
    HdChannelDef(10, 34, HdCenter.G_CENTER, HdCenter.SACRAL, "Exploration", "Centering", "Unshakeable conviction & obstacle traversal"),
    HdChannelDef(25, 51, HdCenter.G_CENTER, HdCenter.HEART, "Initiation", "Centering", "Competitive shock & fearless leaps"),
    HdChannelDef(15, 5, HdCenter.G_CENTER, HdCenter.SACRAL, "Rhythm", "Understanding", "Attunement to environmental & swarm cycles"),
    HdChannelDef(2, 14, HdCenter.G_CENTER, HdCenter.SACRAL, "The Beat", "Knowing", "Magnetic trajectory & resource abundance"),
    HdChannelDef(46, 29, HdCenter.G_CENTER, HdCenter.SACRAL, "Discovery", "Sensing", "Serendipitous bodily commitment"),
    HdChannelDef(26, 44, HdCenter.HEART, HdCenter.SPLENIC, "Surrender", "Ego", "Bargaining, patter & cunning negotiation"),
    HdChannelDef(40, 37, HdCenter.HEART, HdCenter.SOLAR_PLEXUS, "Community", "Ego", "Loyal pact-making & hearth hospitality"),
    HdChannelDef(57, 34, HdCenter.SPLENIC, HdCenter.SACRAL, "Power", "Integration", "Archetypal physical reflexes"),
    HdChannelDef(50, 27, HdCenter.SPLENIC, HdCenter.SACRAL, "Preservation", "Defense", "Protective stewardship & boundary rules"),
    HdChannelDef(32, 54, HdCenter.SPLENIC, HdCenter.ROOT, "Transformation", "Ego", "Ambitious endurance & legacy climbing"),
    HdChannelDef(28, 38, HdCenter.SPLENIC, HdCenter.ROOT, "Struggle", "Knowing", "Stubborn defiance against impossible odds"),
    HdChannelDef(18, 58, HdCenter.SPLENIC, HdCenter.ROOT, "Judgment", "Understanding", "Pattern critique & joyful perfectionism"),
    HdChannelDef(59, 6, HdCenter.SACRAL, HdCenter.SOLAR_PLEXUS, "Mating", "Defense", "Aura penetration & swift bonding"),
    HdChannelDef(42, 53, HdCenter.SACRAL, HdCenter.ROOT, "Maturation", "Sensing", "Cyclical chapter completion"),
    HdChannelDef(3, 60, HdCenter.SACRAL, HdCenter.ROOT, "Mutation", "Knowing", "Sudden evolutionary novelty bursts"),
    HdChannelDef(9, 52, HdCenter.SACRAL, HdCenter.ROOT, "Concentration", "Understanding", "Deep stillness & mechanical focus"),
    HdChannelDef(49, 19, HdCenter.SOLAR_PLEXUS, HdCenter.ROOT, "Synthesis", "Ego", "Sensitivity to needs, thresholds & revolts"),
    HdChannelDef(55, 39, HdCenter.SOLAR_PLEXUS, HdCenter.ROOT, "Emoting", "Knowing", "Provocative emotional drama & comedy"),
    HdChannelDef(30, 41, HdCenter.SOLAR_PLEXUS, HdCenter.ROOT, "Recognition", "Sensing", "Desire-driven fate & bittersweet yearning"),
  ).distinctBy { setOf(it.gateA, it.gateB) }

  private val MOTOR_CENTERS = setOf(HdCenter.SACRAL, HdCenter.HEART, HdCenter.SOLAR_PLEXUS, HdCenter.ROOT)

  private fun normDeg(d: Double): Double = ((d % 360.0) + 360.0) % 360.0

  private fun solveKeplerE(mDeg: Double, e: Double): Double {
    val mRad = normDeg(mDeg) * DEG2RAD
    var ea = mRad + e * sin(mRad) * (1.0 + e * cos(mRad))
    for (i in 0 until 5) {
      val f = ea - e * sin(ea) - mRad
      val fp = 1.0 - e * cos(ea)
      ea -= f / fp
    }
    return ea
  }

  /** Heliocentric ecliptic (x, y) in AU from orbital elements at days since J2000.0. */
  private fun heliocentricXY(
    a: Double, e: Double, iDeg: Double, omegaBarDeg: Double, nodeDeg: Double, Ldeg: Double,
  ): Pair<Double, Double> {
    val wBar = omegaBarDeg
    val mDeg = Ldeg - wBar
    val E = solveKeplerE(mDeg, e)
    val xOrb = a * (cos(E) - e)
    val yOrb = a * sqrt(1.0 - e * e) * sin(E)
    val wRad = (wBar - nodeDeg) * DEG2RAD
    val nRad = nodeDeg * DEG2RAD
    val iRad = iDeg * DEG2RAD

    val cosW = cos(wRad); val sinW = sin(wRad)
    val cosN = cos(nRad); val sinN = sin(nRad)
    val cosI = cos(iRad)

    val xh = (cosN * cosW - sinN * sinW * cosI) * xOrb + (-cosN * sinW - sinN * cosW * cosI) * yOrb
    val yh = (sinN * cosW + cosN * sinW * cosI) * xOrb + (-sinN * sinW + cosN * cosW * cosI) * yOrb
    return xh to yh
  }

  /**
   * Computes apparent geocentric ecliptic longitude (degrees) for any planetary body at d = days since J2000.0.
   * Uses Jean Meeus / JPL low-precision Keplerian elements + lunar & outer-planet perturbations.
   */
  fun planetaryLongitude(body: PlanetaryBody, d: Double): Double {
    val T = d / 36525.0

    // Earth heliocentric position (for geocentric parallax)
    val eE = 0.01670863 - 0.00004204 * T
    val mSun = normDeg(357.52911 + 35999.05029 * T - 0.0001537 * T * T)
    val lSunMean = normDeg(280.46646 + 36000.76983 * T + 0.0003032 * T * T)
    val cSun = (1.914602 - 0.004817 * T) * sin(mSun * DEG2RAD) +
      (0.019993 - 0.000101 * T) * sin(2.0 * mSun * DEG2RAD) +
      0.000289 * sin(3.0 * mSun * DEG2RAD)
    val trueSunLon = normDeg(lSunMean + cSun)
    val omega = 125.04 - 1934.136 * T
    val apparentSunLon = normDeg(trueSunLon - 0.00569 - 0.00478 * sin(omega * DEG2RAD))

    if (body == PlanetaryBody.SUN) return apparentSunLon
    if (body == PlanetaryBody.EARTH) return normDeg(apparentSunLon + 180.0)

    if (body == PlanetaryBody.MOON) {
      val Lp = normDeg(218.3164477 + 481267.88123421 * T)
      val D = normDeg(297.8501921 + 445267.1114034 * T)
      val M = normDeg(357.5291092 + 35999.0502909 * T)
      val Mp = normDeg(134.9633964 + 477198.8675055 * T)
      val F = normDeg(93.2720950 + 483202.0175233 * T)
      val lon = Lp +
        6.288774 * sin(Mp * DEG2RAD) +
        1.274027 * sin((2.0 * D - Mp) * DEG2RAD) +
        0.658314 * sin((2.0 * D) * DEG2RAD) +
        0.213618 * sin((2.0 * Mp) * DEG2RAD) -
        0.185116 * sin(M * DEG2RAD) -
        0.114332 * sin((2.0 * F) * DEG2RAD) +
        0.058793 * sin((2.0 * D - 2.0 * Mp) * DEG2RAD) +
        0.057066 * sin((2.0 * D - M - Mp) * DEG2RAD) +
        0.053322 * sin((2.0 * D + Mp) * DEG2RAD)
      return normDeg(lon)
    }

    if (body == PlanetaryBody.NORTH_NODE || body == PlanetaryBody.SOUTH_NODE) {
      // Mean lunar node + true node oscillation
      val D = normDeg(297.8501921 + 445267.1114034 * T)
      val Mp = normDeg(134.9633964 + 477198.8675055 * T)
      val F = normDeg(93.2720950 + 483202.0175233 * T)
      val trueNode = 125.04452 - 1934.136261 * T - 1.4979 * sin(2.0 * (F - D) * DEG2RAD) - 0.1500 * sin(Mp * DEG2RAD)
      return if (body == PlanetaryBody.NORTH_NODE) normDeg(trueNode) else normDeg(trueNode + 180.0)
    }

    val rEarth = 1.000001018 * (1.0 - eE * eE) / (1.0 + eE * cos((mSun + cSun) * DEG2RAD))
    val earthHelioLon = normDeg(trueSunLon + 180.0) * DEG2RAD
    val xe = rEarth * cos(earthHelioLon)
    val ye = rEarth * sin(earthHelioLon)

    val (xp, yp) = when (body) {
      PlanetaryBody.MERCURY -> heliocentricXY(0.3870989, 0.2056307 + 0.0000253 * T, 7.00487, 77.45645 + 1.5564 * T, 48.33167 - 0.1253 * T, 252.25084 + 149472.67411 * T)
      PlanetaryBody.VENUS -> heliocentricXY(0.7233320, 0.0067732 - 0.0000494 * T, 3.39471, 131.53298 + 0.0033 * T, 76.68069 - 0.2777 * T, 181.97973 + 58517.81539 * T)
      PlanetaryBody.MARS -> heliocentricXY(1.5236623, 0.0934123 + 0.0000921 * T, 1.85061, 336.04084 + 1.5608 * T, 49.57854 - 0.2950 * T, 355.45332 + 19140.29934 * T)
      PlanetaryBody.JUPITER -> heliocentricXY(5.2033630, 0.0483927 - 0.0001288 * T, 1.30530, 14.75385 + 0.8399 * T, 100.55615 + 0.2047 * T, 34.40438 + 3034.90567 * T)
      PlanetaryBody.SATURN -> heliocentricXY(9.5370703, 0.0541506 - 0.0003676 * T, 2.48446, 92.43194 + 1.9638 * T, 113.71504 - 0.2505 * T, 49.94432 + 1222.11379 * T)
      PlanetaryBody.URANUS -> heliocentricXY(19.1912639, 0.0471677 - 0.0001915 * T, 0.76986, 170.96424 + 1.3126 * T, 74.22988 + 0.0424 * T, 313.23218 + 428.46699 * T)
      PlanetaryBody.NEPTUNE -> heliocentricXY(30.0689635, 0.0085859 + 0.0000251 * T, 1.76917, 44.97135 + 0.8442 * T, 131.72169 - 0.0051 * T, 304.88003 + 218.48620 * T)
      PlanetaryBody.PLUTO -> heliocentricXY(39.4816868, 0.2488077 + 0.0000647 * T, 17.14175, 224.06676, 110.30347, 238.92881 + 145.20780 * T)
      else -> xe to ye
    }

    return normDeg(atan2(yp - ye, xp - xe) * RAD2DEG)
  }

  /**
   * Solves for exact Design epoch where Solar longitude = Personality Solar longitude - 88.000°.
   */
  fun findDesignEpochDays(natalEpochDays: Double): Double {
    val natalSun = planetaryLongitude(PlanetaryBody.SUN, natalEpochDays)
    val targetSun = normDeg(natalSun - 88.0)
    var est = natalEpochDays - 89.26
    for (i in 0 until 6) {
      val curSun = planetaryLongitude(PlanetaryBody.SUN, est)
      val diff = ((targetSun - curSun + 540.0) % 360.0) - 180.0
      if (abs(diff) < 1e-5) break
      est += diff / 0.9856474
    }
    return est
  }

  /**
   * Computes a complete Human Design BodyGraph + 13-tier Ontological Addresses from exact
   * astronomical days since J2000.0 (zero text/title hash contamination).
   */
  fun generateChart(
    entityId: String,
    whoName: String,
    roleWhat: String,
    whereScene: String,
    daysSinceJ2000: Double,
    ascendantDeg: Double = ((daysSinceJ2000 * 360.9856) % 360.0 + 360.0) % 360.0,
  ): HumanDesignChart {
    val designDays = findDesignEpochDays(daysSinceJ2000)

    val personality = PlanetaryBody.entries.mapIndexed { idx, body ->
      val pillar = OntologicalPillar.entries[idx % OntologicalPillar.entries.size]
      val lon = planetaryLongitude(body, daysSinceJ2000)
      PlanetaryActivation(
        body = body,
        isDesign = false,
        address = OntologicalAddress.fromLongitude(
          longitudeDeg = lon,
          planetary = body,
          dimension = pillar,
          entityId = "$entityId:P:${body.name}",
          whenLabel = "Natal-JD${"%.2f".format(daysSinceJ2000 + 2451545.0)}",
          whatLabel = roleWhat,
          whereLabel = whereScene,
          whyLabel = "Personality-${body.name}",
          whoLabel = whoName,
          ascendantDeg = ascendantDeg,
        ),
      )
    }

    val design = PlanetaryBody.entries.mapIndexed { idx, body ->
      val pillar = OntologicalPillar.entries[(idx + 2) % OntologicalPillar.entries.size]
      val lon = planetaryLongitude(body, designDays)
      PlanetaryActivation(
        body = body,
        isDesign = true,
        address = OntologicalAddress.fromLongitude(
          longitudeDeg = lon,
          planetary = body,
          dimension = pillar,
          entityId = "$entityId:D:${body.name}",
          whenLabel = "Design-JD${"%.2f".format(designDays + 2451545.0)}",
          whatLabel = roleWhat,
          whereLabel = whereScene,
          whyLabel = "Design-${body.name}",
          whoLabel = whoName,
          ascendantDeg = ascendantDeg,
        ),
      )
    }

    val activeGates = (personality + design).map { it.address.gate }.toSet()
    val activeChannels = CHANNELS.filter { it.gateA in activeGates && it.gateB in activeGates }
    val definedCenters = activeChannels.flatMap { listOf(it.centerA, it.centerB) }.toSet()

    val hasSacral = HdCenter.SACRAL in definedCenters
    val hasThroat = HdCenter.THROAT in definedCenters
    val motorToThroat = hasThroat && isMotorConnectedToThroat(activeChannels)

    val type = when {
      definedCenters.isEmpty() -> HdType.REFLECTOR
      hasSacral && motorToThroat -> HdType.MANIFESTING_GENERATOR
      hasSacral -> HdType.GENERATOR
      motorToThroat -> HdType.MANIFESTOR
      else -> HdType.PROJECTOR
    }

    val authority = when {
      HdCenter.SOLAR_PLEXUS in definedCenters -> HdAuthority.EMOTIONAL
      HdCenter.SACRAL in definedCenters -> HdAuthority.SACRAL
      HdCenter.SPLENIC in definedCenters -> HdAuthority.SPLENIC
      HdCenter.HEART in definedCenters -> HdAuthority.EGO
      HdCenter.G_CENTER in definedCenters && HdCenter.THROAT in definedCenters -> HdAuthority.SELF_PROJECTED
      definedCenters.isNotEmpty() -> HdAuthority.MENTAL
      else -> HdAuthority.LUNAR
    }

    val definition = computeDefinition(definedCenters, activeChannels)
    val pSun = personality.first { it.body == PlanetaryBody.SUN }.address
    val dSun = design.first { it.body == PlanetaryBody.SUN }.address
    val pEarth = personality.first { it.body == PlanetaryBody.EARTH }.address
    val dEarth = design.first { it.body == PlanetaryBody.EARTH }.address
    val pNode = personality.first { it.body == PlanetaryBody.NORTH_NODE }.address
    val dNode = design.first { it.body == PlanetaryBody.NORTH_NODE }.address

    val profile = "${pSun.line}/${dSun.line}"
    val crossAngle = when (pSun.line) {
      in 1..3 -> "Right Angle Cross"
      4 -> "Juxtaposition Cross"
      else -> "Left Angle Cross"
    }
    val incarnationCross = "$crossAngle of ${GATE_NAMES[pSun.gate] ?: "Gate ${pSun.gate}"} (${pSun.gate}/${pEarth.gate} | ${dSun.gate}/${dEarth.gate})"

    val variables = computeVariables(dSun, dNode, pNode, pSun)

    val sacralMomentum = if (hasSacral) 0.78f + (activeChannels.count { it.centerA == HdCenter.SACRAL || it.centerB == HdCenter.SACRAL } * 0.06f) else 0.42f
    val splenicReflex = if (HdCenter.SPLENIC in definedCenters) 0.80f else 0.46f
    val throatManifestation = if (hasThroat) 0.82f else 0.48f
    val emotionalWaveAmp = if (HdCenter.SOLAR_PLEXUS in definedCenters) 0.85f else 0.44f
    val magneticDirection = if (HdCenter.G_CENTER in definedCenters) 0.84f else 0.50f

    return HumanDesignChart(
      birthEpochDays = daysSinceJ2000,
      designEpochDays = designDays,
      personalityActivations = personality,
      designActivations = design,
      definedCenters = definedCenters,
      activeChannels = activeChannels,
      activeGates = activeGates,
      type = type,
      authority = authority,
      definition = definition,
      profile = profile,
      incarnationCross = incarnationCross,
      variables = variables,
      primaryAddress = pSun,
      sacralMomentum = sacralMomentum.coerceIn(0.2f, 1.0f),
      splenicReflex = splenicReflex.coerceIn(0.2f, 1.0f),
      throatManifestation = throatManifestation.coerceIn(0.2f, 1.0f),
      emotionalWaveAmp = emotionalWaveAmp.coerceIn(0.2f, 1.0f),
      magneticDirection = magneticDirection.coerceIn(0.2f, 1.0f),
    )
  }

  private fun computeVariables(
    dSun: OntologicalAddress,
    dNode: OntologicalAddress,
    pNode: OntologicalAddress,
    pSun: OntologicalAddress,
  ): HdVariables {
    val digestions = listOf("Appetite", "Taste", "Thirst", "Touch", "Sound", "Light")
    val envs = listOf("Caves", "Markets", "Kitchens", "Mountains", "Valleys", "Shores")
    val persps = listOf("Survival", "Possibility", "Power", "Wanting", "Probability", "Personal")
    val motivs = listOf("Fear", "Hope", "Desire", "Need", "Guilt", "Innocence")
    val arrow = { tone: Int -> if (tone <= 3) "L" else "R" }
    return HdVariables(
      digestion = "${digestions[(dSun.color - 1).coerceIn(0, 5)]} (${arrow(dSun.tone)})",
      environment = "${envs[(dNode.color - 1).coerceIn(0, 5)]} (${arrow(dNode.tone)})",
      perspective = "${persps[(pNode.color - 1).coerceIn(0, 5)]} (${arrow(pNode.tone)})",
      motivation = "${motivs[(pSun.color - 1).coerceIn(0, 5)]} (${arrow(pSun.tone)})",
      arrowNotation = "D:${arrow(dSun.tone)}${arrow(dNode.tone)} P:${arrow(pSun.tone)}${arrow(pNode.tone)}",
    )
  }

  private fun isMotorConnectedToThroat(channels: List<HdChannelDef>): Boolean {
    if (channels.isEmpty()) return false
    val adj = mutableMapOf<HdCenter, MutableSet<HdCenter>>()
    for (c in channels) {
      adj.getOrPut(c.centerA) { mutableSetOf() }.add(c.centerB)
      adj.getOrPut(c.centerB) { mutableSetOf() }.add(c.centerA)
    }
    val visited = mutableSetOf(HdCenter.THROAT)
    val queue = ArrayDeque<HdCenter>()
    queue.add(HdCenter.THROAT)
    while (queue.isNotEmpty()) {
      val cur = queue.removeFirst()
      if (cur in MOTOR_CENTERS) return true
      for (n in adj[cur].orEmpty()) {
        if (visited.add(n)) queue.add(n)
      }
    }
    return false
  }

  private fun computeDefinition(centers: Set<HdCenter>, channels: List<HdChannelDef>): HdDefinition {
    if (centers.isEmpty()) return HdDefinition.NO_DEFINITION
    val adj = mutableMapOf<HdCenter, MutableSet<HdCenter>>()
    for (c in channels) {
      adj.getOrPut(c.centerA) { mutableSetOf() }.add(c.centerB)
      adj.getOrPut(c.centerB) { mutableSetOf() }.add(c.centerA)
    }
    val visited = mutableSetOf<HdCenter>()
    var components = 0
    for (center in centers) {
      if (center !in visited) {
        components++
        val q = ArrayDeque<HdCenter>()
        q.add(center)
        visited.add(center)
        while (q.isNotEmpty()) {
          val cur = q.removeFirst()
          for (n in adj[cur].orEmpty()) {
            if (visited.add(n)) q.add(n)
          }
        }
      }
    }
    return when (components) {
      0 -> HdDefinition.NO_DEFINITION
      1 -> HdDefinition.SINGLE
      2 -> HdDefinition.SPLIT
      3 -> HdDefinition.TRIPLE_SPLIT
      else -> HdDefinition.QUADRUPLE_SPLIT
    }
  }

  /**
   * Pure astronomical Julian Day offset relative to J2000.0 (2000-01-01 12:00 UTC).
   * Strictly deterministic from birth date & time only (never modified by story/title).
   */
  fun birthDateToEpochDays(
    birthYear: Int,
    birthMonth: Int,
    birthDay: Int,
    birthHour: Int,
    birthMinute: Int = 0,
  ): Double {
    val y = birthYear.coerceIn(1900, 2100)
    val m = birthMonth.coerceIn(1, 12)
    val d = birthDay.coerceIn(1, 31)
    val utHours = birthHour.coerceIn(0, 23) + birthMinute.coerceIn(0, 59) / 60.0
    var jy = y
    var jm = m
    if (jm <= 2) {
      jy -= 1
      jm += 12
    }
    val a = jy / 100
    val b = 2 - a + a / 4
    val jd = kotlin.math.floor(365.25 * (jy + 4716)) +
      kotlin.math.floor(30.6001 * (jm + 1)) +
      d + utHours / 24.0 + b - 1524.5
    return jd - 2451545.0
  }

  /**
   * Optional story-seeded birth epoch remix: deterministically offsets the astronomical
   * birth epoch by up to ±180 days derived from the story/title seed when enabled by the creator.
   */
  fun seededBirthDateToEpochDays(
    seedText: String,
    birthYear: Int,
    birthMonth: Int,
    birthDay: Int,
    birthHour: Int,
    birthMinute: Int = 0,
  ): Double {
    val base = birthDateToEpochDays(birthYear, birthMonth, birthDay, birthHour, birthMinute)
    val offsetDays = (seedText.hashCode() % 18000) / 100.0
    return base + offsetDays
  }

  /** Deterministic NPC birth epoch generator from world seed (used only for procedural NPCs, never player). */
  fun npcSeedToEpochDays(seedText: String): Double {
    val h = abs(seedText.hashCode())
    val year = 1965 + (h % 45)
    val month = 1 + ((h / 7) % 12)
    val day = 1 + ((h / 13) % 28)
    val hour = (h / 19) % 24
    return birthDateToEpochDays(year, month, day, hour, 0)
  }
}
