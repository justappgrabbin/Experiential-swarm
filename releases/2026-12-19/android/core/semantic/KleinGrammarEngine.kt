package com.example.core.semantic

import com.example.core.ontology.OntologicalAddress
import com.example.core.ontology.OntologicalPillar
import kotlin.math.abs
import kotlin.random.Random

/**
 * Implements Sheldon Klein's computational linguistic & narrative algorithms:
 * 1) Computational Grammatical Coding (1963): POS & semantic feature tagging.
 * 2) Automatic Morphological Learning (TR144, 1971): Suffix segmentation & paradigm inflection.
 * 3) Automatic Inference of Semantic Deep Structure Rules (1973): Induction of (S, P, O) triples
 *    and production templates from source text and simulation events.
 * 4) Tracery / Seaduck recursive grammar expansion with modifiers.
 */
enum class GrammaticalClass {
  NOUN,
  VERB_TRANSITIVE,
  VERB_INTRANSITIVE,
  ADJECTIVE,
  ADVERB,
  LOCATIVE,
  ARTIFACT,
}

data class CodedLexeme(
  val lemma: String,
  val pos: GrammaticalClass,
  val semanticTag: String,
  val address: OntologicalAddress,
)

data class MorphologyRule(
  val suffix: String,
  val grammaticalRole: String,
  val frequency: Int,
)

data class SemanticDeepRule(
  val id: String,
  val subjectClass: String,
  val predicate: String,
  val objectClass: String,
  val tone: String,
  val weight: Float,
  val provenance: String,
)

data class SemanticInferenceResult(
  val lexicon: List<CodedLexeme>,
  val learnedMorphology: List<MorphologyRule>,
  val deepRules: List<SemanticDeepRule>,
  val traceryRules: Map<String, List<String>>,
)

object KleinGrammarEngine {

  private val KNOWN_SUFFIXES = listOf(
    "ingly" to "manner_adverb",
    "ness" to "abstract_noun",
    "ment" to "process_noun",
    "tion" to "action_noun",
    "able" to "modal_adj",
    "ous" to "quality_adj",
    "ful" to "quality_adj",
    "ing" to "progressive_verb",
    "ed" to "past_verb",
    "ly" to "adverb",
    "er" to "agent_noun",
    "es" to "plural_noun",
    "s" to "plural_noun",
  )

  private val IRREGULAR_PAST = mapOf(
    "go" to "went", "run" to "ran", "sit" to "sat", "stand" to "stood",
    "find" to "found", "speak" to "spoke", "take" to "took", "give" to "gave",
    "break" to "broke", "keep" to "kept", "see" to "saw", "hear" to "heard",
    "catch" to "caught", "hold" to "held", "fling" to "flung", "steal" to "stole",
  )

  /**
   * Automatic Morphological Learning (Klein 1971 TR144):
   * Segments stems & affixes across ingested corpus tokens and records productive suffix rules.
   */
  fun learnMorphology(tokens: List<String>): List<MorphologyRule> {
    val suffixCounts = mutableMapOf<Pair<String, String>, Int>()
    val cleanTokens = tokens.map { it.lowercase().filter(Char::isLetter) }.filter { it.length >= 4 }
    val tokenSet = cleanTokens.toSet()

    for (w in cleanTokens) {
      for ((sfx, role) in KNOWN_SUFFIXES) {
        if (w.endsWith(sfx) && w.length - sfx.length >= 3) {
          val stem = w.removeSuffix(sfx)
          if (stem in tokenSet || "${stem}e" in tokenSet || w.length >= 6) {
            suffixCounts[sfx to role] = (suffixCounts[sfx to role] ?: 0) + 1
          }
          break
        }
      }
    }
    return suffixCounts.entries
      .sortedByDescending { it.value }
      .take(12)
      .map { MorphologyRule(suffix = it.key.first, grammaticalRole = it.key.second, frequency = it.value) }
  }

  fun inflectPast(verb: String): String {
    val low = verb.lowercase()
    IRREGULAR_PAST[low]?.let { return it }
    return when {
      low.endsWith("e") -> "${low}d"
      low.endsWith("y") && low.length > 2 && low[low.length - 2] !in "aeiou" -> low.dropLast(1) + "ied"
      else -> "${low}ed"
    }
  }

  fun inflectProgressive(verb: String): String {
    val low = verb.lowercase()
    return when {
      low.endsWith("ie") -> low.dropLast(2) + "ying"
      low.endsWith("e") && !low.endsWith("ee") -> low.dropLast(1) + "ing"
      else -> "${low}ing"
    }
  }

  fun inflectPlural(noun: String): String {
    val low = noun.lowercase()
    return when {
      low.endsWith("s") || low.endsWith("x") || low.endsWith("sh") || low.endsWith("ch") -> "${noun}es"
      low.endsWith("y") && noun.length > 1 && noun[noun.length - 2] !in "aeiou" -> noun.dropLast(1) + "ies"
      else -> "${noun}s"
    }
  }

  fun withArticle(word: String): String {
    val first = word.trim().firstOrNull()?.lowercaseChar() ?: 'a'
    return if (first in "aeiou") "an $word" else "a $word"
  }

  /**
   * Computational Grammatical Coding + Deep Structure Rule Inference (Klein 1963 / 1973):
   * Extracts coded lexemes, infers deep-structure (S, P, O) triples from source sentences,
   * and synthesizes recursive Tracery-compatible production rules.
   */
  fun inferFromSources(seed: Long, sources: List<InspirationSource>, genres: Set<AdventureGenre>): SemanticInferenceResult {
    val combinedText = sources.joinToString("\n") { it.extractedText }
    val rawTokens = Regex("[A-Za-z]{3,16}").findAll(combinedText).map { it.value }.toList()
    val learnedMorph = learnMorphology(rawTokens)

    val keywords = sources.flatMap { it.extractedKeywords }.distinct().take(28)
    val codedLexicon = mutableListOf<CodedLexeme>()

    keywords.forEachIndexed { idx, kw ->
      val pos = classifyToken(kw)
      val addr = OntologicalAddress.addressEntity(
        seed = seed + idx * 17L,
        entityId = "lex_$kw",
        dimension = OntologicalPillar.EVOLUTION,
        whoLabel = "Lexicon",
        whatLabel = kw,
        whereLabel = pos.name,
        whenLabel = "Corpus-${idx}",
        whyLabel = "SemanticToken",
      )
      codedLexicon.add(CodedLexeme(lemma = kw, pos = pos, semanticTag = semanticTagFor(kw, pos), address = addr))
    }

    // Extract sentence-level S-P-O deep rules from source clauses
    val deepRules = mutableListOf<SemanticDeepRule>()
    val sentences = combinedText.split(Regex("[.!?]+")).map { it.trim() }.filter { it.length > 18 }.take(40)
    sentences.forEachIndexed { sIdx, sentence ->
      val words = sentence.split(Regex("\\s+")).map { it.filter(Char::isLetter) }.filter { it.length >= 3 }
      if (words.size >= 5) {
        val subj = words.firstOrNull { it.first().isUpperCase() } ?: words[0].lowercase()
        val verb = words.drop(1).firstOrNull { classifyToken(it.lowercase()) == GrammaticalClass.VERB_TRANSITIVE } ?: "discovers"
        val obj = words.lastOrNull { it.length >= 4 }?.lowercase() ?: "threshold"
        val tone = inferToneFromGenre(genres, sIdx)
        deepRules.add(
          SemanticDeepRule(
            id = "rule_src_$sIdx",
            subjectClass = if (subj.first().isUpperCase()) "ACTOR" else "AGENT",
            predicate = verb.lowercase(),
            objectClass = obj.uppercase(),
            tone = tone,
            weight = 0.72f + (sIdx % 5) * 0.05f,
            provenance = "Inferred from source sentence #${sIdx + 1}",
          ),
        )
      }
    }

    // Ensure baseline Klein deep-structure action predicates exist across comedy, drama, action
    val baselineRules = listOf(
      SemanticDeepRule("rule_base_door", "ACTOR", "unlatch", "HINGED_DOOR", "mystery", 0.90f, "World Mechanics"),
      SemanticDeepRule("rule_base_chair", "ACTOR", "occupy", "CARVED_CHAIR", "life_sim", 0.86f, "World Mechanics"),
      SemanticDeepRule("rule_base_stumble", "ACTOR", "trip_over", "PROP_OBJECT", "comedy", 0.88f, "Physical Comedy"),
      SemanticDeepRule("rule_base_confide", "ACTOR", "confide_to", "COMPANION", "drama", 0.91f, "Human Design Polarity"),
      SemanticDeepRule("rule_base_dash", "ACTOR", "vault_past", "BARRIER", "action", 0.89f, "Kinetic Choreography"),
      SemanticDeepRule("rule_base_inspect", "ACTOR", "decode", "ONTOLOGICAL_OBELISK", "sci_fi", 0.92f, "Ontological System"),
    )
    val allRules = (deepRules + baselineRules).distinctBy { "${it.predicate}_${it.objectClass}" }

    val nouns = codedLexicon.filter { it.pos == GrammaticalClass.NOUN || it.pos == GrammaticalClass.ARTIFACT }.map { it.lemma }
      .ifEmpty { listOf("astrolabe", "lantern", "teacup", "cipher", "compass", "manuscript") }
    val adjs = codedLexicon.filter { it.pos == GrammaticalClass.ADJECTIVE }.map { it.lemma }
      .ifEmpty { listOf("brass", "crooked", "luminous", "stubborn", "windswept", "velvet") }
    val advs = codedLexicon.filter { it.pos == GrammaticalClass.ADVERB }.map { it.lemma }
      .ifEmpty { listOf("suspiciously", "briskly", "theatrically", "quietly", "recklessly") }
    val locs = codedLexicon.filter { it.pos == GrammaticalClass.LOCATIVE }.map { it.lemma }
      .ifEmpty { listOf("courtyard", "observatory", "harbor", "sanctuary", "stairwell") }

    val tracery = buildTraceryBank(nouns, adjs, advs, locs, genres)
    return SemanticInferenceResult(
      lexicon = codedLexicon,
      learnedMorphology = learnedMorph,
      deepRules = allRules,
      traceryRules = tracery,
    )
  }

  private fun buildTraceryBank(
    nouns: List<String>,
    adjs: List<String>,
    advs: List<String>,
    locs: List<String>,
    genres: Set<AdventureGenre>,
  ): Map<String, List<String>> {
    val comedyBits = listOf(
      "only to discover #adj.a# #noun# wedged firmly inside the wrong pocket",
      "while three onlookers solemnly pretended not to notice the flying #noun#",
      "producing an unscheduled clatter that startled every pigeon in the #loc#",
      "with the dignity of someone who definitely meant to sit on the floor",
    )
    val dramaBits = listOf(
      "leaving an unspoken truth suspended between #adj# loyalty and sudden doubt",
      "as the old promise over the #noun# resurfaced with quiet gravity",
      "forcing a choice that neither chart nor custom could soften",
    )
    val actionBits = listOf(
      "vaulting cleanly across the threshold before the heavy oak frame swung shut",
      "catching the spinning #noun# mid-stride as wind tore across the #loc#",
      "pivoting on one heel to outmaneuver the closing ring of shadows",
    )
    val mixedBeats = buildList {
      if (AdventureGenre.COMEDY in genres || genres.isEmpty()) addAll(comedyBits)
      if (AdventureGenre.DRAMA in genres || genres.isEmpty()) addAll(dramaBits)
      if (AdventureGenre.ACTION in genres || genres.isEmpty()) addAll(actionBits)
      if (isEmpty()) addAll(comedyBits + dramaBits)
    }

    return mapOf(
      "noun" to nouns,
      "adj" to adjs,
      "adv" to advs,
      "loc" to locs,
      "beat" to mixedBeats,
      "sensory" to listOf(
        "warm brass light spilled across the cobblestones of the #loc#",
        "a sharp gust carried salt, cedar, and the hum of #adj# machinery",
        "the #adj# #noun# chimed twice in answer to the shifting transit",
      ),
      "dialogue_quip" to listOf(
        "\"If that #noun# starts arguing back, I am taking the next chair out of here.\"",
        "\"My Splenic timing said wait three heartbeats—yet here you are, #adv# rearranging the #loc#.\"",
        "\"Notice how the #adj# threshold only yields when we stop pretending to agree.\"",
        "\"Keep your eye on the #noun#; last time someone blinked, Tuesday vanished.\"",
      ),
    )
  }

  /**
   * Recursive Tracery / Seaduck grammar expander with morphological modifiers:
   * supports `#rule#`, `#rule.capitalize#`, `#rule.a#`, `#rule.s#`, `#rule.ed#`, `#rule.ing#`.
   */
  fun expandGrammar(template: String, rules: Map<String, List<String>>, rng: Random, depth: Int = 0): String {
    if (depth > 8) return template
    val regex = Regex("#([a-zA-Z0-9_]+)((?:\\.[a-zA-Z]+)*)#")
    return regex.replace(template) { match ->
      val key = match.groupValues[1]
      val mods = match.groupValues[2].split('.').filter { it.isNotBlank() }
      val choices = rules[key]
      if (choices.isNullOrEmpty()) return@replace key
      var value = choices[rng.nextInt(choices.size)]
      value = expandGrammar(value, rules, rng, depth + 1)
      for (mod in mods) {
        value = when (mod) {
          "capitalize" -> value.replaceFirstChar { it.uppercase() }
          "a" -> withArticle(value)
          "s" -> inflectPlural(value)
          "ed" -> inflectPast(value)
          "ing" -> inflectProgressive(value)
          else -> value
        }
      }
      value
    }
  }

  private fun classifyToken(w: String): GrammaticalClass {
    val low = w.lowercase()
    return when {
      low.endsWith("ly") -> GrammaticalClass.ADVERB
      low.endsWith("ous") || low.endsWith("ful") || low.endsWith("able") || low.endsWith("ish") -> GrammaticalClass.ADJECTIVE
      low in setOf("harbor", "lighthouse", "courtyard", "observatory", "orchard", "room", "hall", "sanctuary", "garden", "tavern", "plaza", "tower") -> GrammaticalClass.LOCATIVE
      low in setOf("open", "close", "unlock", "carry", "decode", "follow", "rescue", "debate", "build", "inspect", "catch", "steal") -> GrammaticalClass.VERB_TRANSITIVE
      low in setOf("arrive", "vanish", "laugh", "stumble", "wait", "dance", "climb", "listen") -> GrammaticalClass.VERB_INTRANSITIVE
      low in setOf("teacup", "lantern", "chair", "door", "key", "astrolabe", "scroll", "compass", "clock", "book", "prism") -> GrammaticalClass.ARTIFACT
      else -> GrammaticalClass.NOUN
    }
  }

  private fun semanticTagFor(word: String, pos: GrammaticalClass): String {
    return when (pos) {
      GrammaticalClass.LOCATIVE -> "SPATIAL_ANCHOR"
      GrammaticalClass.ARTIFACT -> "INTERACTABLE_PROP"
      GrammaticalClass.VERB_TRANSITIVE, GrammaticalClass.VERB_INTRANSITIVE -> "KINETIC_PREDICATE"
      else -> if (abs(word.hashCode()) % 2 == 0) "MOTIF_CONCEPT" else "TACTILE_OBJECT"
    }
  }

  private fun inferToneFromGenre(genres: Set<AdventureGenre>, index: Int): String {
    val list = genres.map { it.name.lowercase() }.ifEmpty { listOf("comedy", "drama", "mystery") }
    return list[index % list.size]
  }
}
