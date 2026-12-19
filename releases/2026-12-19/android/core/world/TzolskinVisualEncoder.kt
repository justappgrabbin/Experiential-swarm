package com.example.core.world

import com.example.core.ontology.HdType
import com.example.core.ontology.HumanDesignChart
import com.example.core.ontology.OntologicalAddress
import kotlin.math.abs

enum class HairStyle { CROWN, BOB, SWEPT, BRAIDS }
enum class GarmentStyle { CLOAK, COAT, TUNIC }

data class VisualIdentity(
  val characterId: String,
  val kinNumber: Int,           // 1..260 Tzolskin Kin
  val tzolskinSeal: String,
  val tzolskinTone: Int,        // 1..13
  val heightScale: Float,       // 0.88..1.14
  val shoulderWidth: Float,     // 0.85..1.20
  val waistTaper: Float,        // 0.72..1.05
  val headScale: Float,         // 0.92..1.08
  val hairStyle: HairStyle,
  val garmentStyle: GarmentStyle,
  val skinRgb: Int,
  val primaryRgb: Int,
  val secondaryRgb: Int,
  val accentRgb: Int,
  val hairRgb: Int,
  val auraRgb: Int,
)

/**
 * Maps Tzolskin 260-kin (13 tones x 20 solar seals) + Ontological Address + Human Design Chart
 * into parametric PSHuman-inspired silhouette, proportions, and color harmony.
 */
object TzolskinVisualEncoder {

  private val SEALS = listOf(
    "Dragon", "Wind", "Night", "Seed", "Serpent",
    "Worldbridger", "Hand", "Star", "Moon", "Dog",
    "Monkey", "Human", "Skywalker", "Wizard", "Eagle",
    "Warrior", "Earth", "Mirror", "Storm", "Sun",
  )

  private val SKIN_PALETTE = intArrayOf(
    0xF2C9AC, 0xE0AE8C, 0xC68B64, 0x9F6644, 0x72442D, 0xD8A382,
  )

  private val GARMENT_PALETTES = listOf(
    Triple(0x284B63, 0x1A2E3B, 0xE5B84B), // Observatory Indigo & Brass
    Triple(0x7A2E3A, 0x3D1820, 0xF6DCA0), // Crimson Velvet & Pale Gold
    Triple(0x235D53, 0x12332D, 0x4FD1C5), // Verdigris Cloister & Cyan
    Triple(0x4E3D69, 0x29203A, 0xF07178), // Twilight Plum & Rose
    Triple(0x6D5229, 0x3B2B15, 0xA8F0E8), // Ochre Explorer & Mist
  )

  private val HAIR_PALETTE = intArrayOf(
    0x1E1B24, 0x4A2E1D, 0x9C5A2C, 0xD6B472, 0x7F8C9B, 0x3B1F2B,
  )

  fun encode(
    characterId: String,
    chart: HumanDesignChart,
    address: OntologicalAddress,
    inspirationPalette: List<Int> = emptyList(),
  ): VisualIdentity {
    val kin = ((address.gate * 4 + address.line * 7 + address.tone * 13 + address.house) % 260) + 1
    val sealIdx = (kin - 1) % 20
    val tone = ((kin - 1) % 13) + 1

    val hSeed = abs(characterId.hashCode() + kin * 97)
    val heightScale = when (chart.type) {
      HdType.MANIFESTOR -> 1.04f + (tone % 5) * 0.02f
      HdType.GENERATOR, HdType.MANIFESTING_GENERATOR -> 0.96f + (tone % 6) * 0.022f
      HdType.PROJECTOR -> 0.94f + (tone % 5) * 0.02f
      HdType.REFLECTOR -> 0.98f + (tone % 4) * 0.02f
    }
    val shoulderWidth = 0.88f + (chart.sacralMomentum * 0.24f)
    val waistTaper = 0.76f + (address.color / 6f) * 0.22f
    val headScale = 0.95f + (address.base / 5f) * 0.08f

    val pal = GARMENT_PALETTES[(sealIdx + address.zodiac.ordinal) % GARMENT_PALETTES.size]
    val primary = if (inspirationPalette.isNotEmpty()) {
      inspirationPalette[sealIdx % inspirationPalette.size] and 0x00FFFFFF
    } else pal.first

    val aura = when (chart.type) {
      HdType.MANIFESTOR -> 0xF07178
      HdType.GENERATOR -> 0xE5B84B
      HdType.MANIFESTING_GENERATOR -> 0xFF9E64
      HdType.PROJECTOR -> 0x4FD1C5
      HdType.REFLECTOR -> 0xA8F0E8
    }

    return VisualIdentity(
      characterId = characterId,
      kinNumber = kin,
      tzolskinSeal = SEALS[sealIdx],
      tzolskinTone = tone,
      heightScale = heightScale,
      shoulderWidth = shoulderWidth,
      waistTaper = waistTaper,
      headScale = headScale,
      hairStyle = HairStyle.entries[hSeed % HairStyle.entries.size],
      garmentStyle = GarmentStyle.entries[(sealIdx + chart.type.ordinal) % GarmentStyle.entries.size],
      skinRgb = SKIN_PALETTE[hSeed % SKIN_PALETTE.size],
      primaryRgb = primary,
      secondaryRgb = pal.second,
      accentRgb = pal.third,
      hairRgb = HAIR_PALETTE[(hSeed / 3) % HAIR_PALETTE.size],
      auraRgb = aura,
    )
  }
}
