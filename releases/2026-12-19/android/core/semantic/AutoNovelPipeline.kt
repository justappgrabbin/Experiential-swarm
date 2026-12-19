package com.example.core.semantic

import com.example.core.ontology.HumanDesignChart
import com.example.core.ontology.HumanDesignEngine
import com.example.core.ontology.OntologicalAddress
import com.example.core.ontology.OntologicalPillar
import kotlin.math.abs
import kotlin.random.Random

data class StoryChoice(
  val id: String,
  val label: String,
  val toneTag: String,
  val requiredAuthorityHint: String,
  val semanticActionVerb: String,
  val consequenceSummary: String,
)

data class GeneratedChapter(
  val id: String,
  val chapterNumber: Int,
  val title: String,
  val perspectiveCharacterId: String,
  val perspectiveCharacterName: String,
  val genreBlend: String,
  val prose: String,
  val dialogueLines: List<String>,
  val eventAddress: OntologicalAddress,
  val coherenceScore: Float,
  val entertainmentScore: Float,
  val choices: List<StoryChoice>,
  val provenanceNote: String,
)

data class NovelCharacterBrief(
  val id: String,
  val name: String,
  val role: String,
  val chart: HumanDesignChart,
)

private data class SimAgentState(
  val brief: NovelCharacterBrief,
  var location: String,
  var mood: String,
  var heldObject: String,
  var charge: Float,
  var trust: Float,
)

private data class SimEventFrame(
  val tick: Int,
  val actor: String,
  val target: String,
  val verb: String,
  val obj: String,
  val location: String,
  val tone: String,
  val ruleUsed: SemanticDeepRule,
)

/**
 * Sheldon Klein Simulation-Driven AutoNovel Pipeline:
 * 1) Runs a discrete-event multi-agent world simulation over N ticks using inferred SemanticDeepRules
 *    and Human Design channel dynamics.
 * 2) Realizes variable-length episodic scene structures (varying beat count, movement transitions,
 *    multi-turn character exchanges, physical comedy, duels, and reflections).
 * 3) Iteratively evaluates & refines across passes (AutoNovel architecture).
 */
object AutoNovelPipeline {

  fun generateOpeningChapters(
    seed: Long,
    universeTitle: String,
    sources: List<InspirationSource>,
    genres: Set<AdventureGenre>,
    adaptationMode: AdaptationMode,
    characters: List<NovelCharacterBrief>,
    inference: SemanticInferenceResult,
    worldLocationNames: List<String>,
  ): List<GeneratedChapter> {
    val protagonist = characters.first()
    val foil = characters.getOrElse(1) { protagonist }
    val confidant = characters.getOrElse(2) { foil }

    val ch1 = generateIterativeChapter(
      seed = seed + 101L,
      chapterNum = 1,
      cast = characters,
      protagonist = protagonist,
      partner = foil,
      locations = worldLocationNames.ifEmpty { listOf("Meridian Plaza", "Astrolabe Lodge") },
      genres = genres,
      adaptationMode = adaptationMode,
      sources = sources,
      inference = inference,
      incitingBeat = "stepped into $universeTitle as Gate ${protagonist.chart.primaryAddress.gate}.${protagonist.chart.primaryAddress.line} pulsed overhead",
    )

    val ch2 = generateIterativeChapter(
      seed = seed + 202L,
      chapterNum = 2,
      cast = characters,
      protagonist = foil,
      partner = confidant,
      locations = worldLocationNames.ifEmpty { listOf("Astrolabe Lodge", "Chronicle Pavilion") },
      genres = genres,
      adaptationMode = adaptationMode,
      sources = sources,
      inference = inference,
      incitingBeat = "tested the threshold latch governed by ${foil.chart.authority.title}",
    )

    return listOf(ch1, ch2)
  }

  fun generateChapterFromGameplayEvent(
    seed: Long,
    chapterNumber: Int,
    protagonist: NovelCharacterBrief,
    partner: NovelCharacterBrief,
    location: String,
    genres: Set<AdventureGenre>,
    inference: SemanticInferenceResult,
    actionDescription: String,
    chosenTone: String,
  ): GeneratedChapter {
    return generateIterativeChapter(
      seed = seed + chapterNumber * 97L,
      chapterNum = chapterNumber,
      cast = listOf(protagonist, partner),
      protagonist = protagonist,
      partner = partner,
      locations = listOf(location, "Meridian Plaza"),
      genres = genres,
      adaptationMode = AdaptationMode.CONTINUATION,
      sources = emptyList(),
      inference = inference,
      incitingBeat = actionDescription,
      forcedTone = chosenTone,
    )
  }

  private fun generateIterativeChapter(
    seed: Long,
    chapterNum: Int,
    cast: List<NovelCharacterBrief>,
    protagonist: NovelCharacterBrief,
    partner: NovelCharacterBrief,
    locations: List<String>,
    genres: Set<AdventureGenre>,
    adaptationMode: AdaptationMode,
    sources: List<InspirationSource>,
    inference: SemanticInferenceResult,
    incitingBeat: String,
    forcedTone: String? = null,
  ): GeneratedChapter {
    var bestChapter: GeneratedChapter? = null
    var bestCombined = -1f

    for (attempt in 0 until 3) {
      val rng = Random(seed + attempt * 7919L)
      val dynamics = protagonist.chart.compatibilityWith(partner.chart)
      val primaryTone = forcedTone ?: pickTone(genres, dynamics.tension, dynamics.harmony, rng)

      // Initialize Klein Discrete-Event Agent States
      val agents = cast.mapIndexed { idx, brief ->
        SimAgentState(
          brief = brief,
          location = locations[idx % locations.size],
          mood = if (idx == 0) brief.chart.type.signature else "curious",
          heldObject = inference.lexicon.filter { it.pos == GrammaticalClass.ARTIFACT }
            .getOrElse(idx) { null }?.lemma ?: "astrolabe",
          charge = brief.chart.sacralMomentum,
          trust = dynamics.harmony,
        )
      }

      // Run 3 to 5 simulation ticks (variable scene length!)
      val tickCount = 3 + rng.nextInt(3)
      val frames = mutableListOf<SimEventFrame>()
      val rulesPool = inference.deepRules.ifEmpty {
        listOf(SemanticDeepRule("fallback", "ACTOR", "inspect", "THRESHOLD", primaryTone, 0.8f, "Fallback"))
      }

      for (t in 0 until tickCount) {
        val actorAgent = agents[t % agents.size]
        val targetAgent = agents[(t + 1) % agents.size]
        val rule = rulesPool[(t + rng.nextInt(rulesPool.size)) % rulesPool.size]
        val tickTone = if (t == 0 && forcedTone != null) forcedTone else pickTone(genres, dynamics.tension, actorAgent.trust, rng)

        // Mutate agent state deterministically from simulation rule
        if (t % 2 == 1 && locations.size > 1) {
          actorAgent.location = locations[(locations.indexOf(actorAgent.location) + 1) % locations.size]
        }
        actorAgent.charge = (actorAgent.charge + (if (tickTone == "Action") 0.12f else -0.05f)).coerceIn(0.2f, 1.0f)
        actorAgent.trust = (actorAgent.trust + (if (tickTone == "Drama") 0.10f else 0.04f)).coerceIn(0.1f, 1.0f)

        frames += SimEventFrame(
          tick = t + 1,
          actor = actorAgent.brief.name,
          target = targetAgent.brief.name,
          verb = rule.predicate.replace('_', ' '),
          obj = rule.objectClass.lowercase().replace('_', ' '),
          location = actorAgent.location,
          tone = tickTone,
          ruleUsed = rule,
        )
      }

      // Realize simulation frames into varied paragraph structures (not a rigid 3-slot template!)
      val paragraphs = mutableListOf<String>()
      val pGateName = HumanDesignEngine.GATE_NAMES[protagonist.chart.primaryAddress.gate] ?: "Gate ${protagonist.chart.primaryAddress.gate}"
      val emName = dynamics.electromagneticChannels.firstOrNull()?.name ?: "Companion Polarity"

      paragraphs += KleinGrammarEngine.expandGrammar(
        "At ${locations.first()}, #sensory#. ${protagonist.name} (${protagonist.chart.type.title}, ${protagonist.chart.profile}) $incitingBeat.",
        inference.traceryRules,
        rng,
      )

      frames.forEachIndexed { idx, frame ->
        val pastVerb = KleinGrammarEngine.inflectPast(frame.verb)
        val clause = when (frame.tone.lowercase()) {
          "comedy" -> KleinGrammarEngine.expandGrammar(
            "In ${frame.location}, ${frame.actor} $pastVerb the ${frame.obj} #adv#, #beat#—catching ${frame.target} mid-sentence with raised eyebrows.",
            inference.traceryRules,
            rng,
          )
          "action" -> KleinGrammarEngine.expandGrammar(
            "Momentum surged across ${frame.location}: ${frame.actor} pivoted past ${frame.target}, $pastVerb the ${frame.obj}, #beat#.",
            inference.traceryRules,
            rng,
          )
          "mystery", "sci-fi" -> KleinGrammarEngine.expandGrammar(
            "Checking $pGateName against the ${frame.location} marker, ${frame.actor} $pastVerb the ${frame.obj}, revealing a fresh coordinate link to ${frame.target}.",
            inference.traceryRules,
            rng,
          )
          else -> KleinGrammarEngine.expandGrammar(
            "Along the electromagnetic channel of $emName, ${frame.actor} $pastVerb the ${frame.obj} beside ${frame.target}, #beat#.",
            inference.traceryRules,
            rng,
          )
        }
        if (idx % 2 == 0) {
          paragraphs.add(clause)
        } else {
          // Merge alternating ticks into richer compound paragraphs for natural rhythm variation
          val last = paragraphs.removeAt(paragraphs.lastIndex)
          paragraphs.add("$last $clause")
        }
      }

      if (sources.isNotEmpty()) {
        val motif = sources.flatMap { it.extractedKeywords }.getOrElse(attempt) { "cipher" }
        paragraphs += "By ${adaptationMode.label.lowercase()}, the motif of \"$motif\" reshaped into a live wager across ${locations.joinToString(" and ")}."
      }

      val dialogueCount = 2 + (tickCount % 2)
      val dialogueLines = (0 until dialogueCount).map { dIdx ->
        val speaker = if (dIdx % 2 == 0) protagonist else partner
        val listener = if (dIdx % 2 == 0) partner else protagonist
        when (dIdx) {
          0 -> "${speaker.name}: " + KleinGrammarEngine.expandGrammar("#dialogue_quip#", inference.traceryRules, rng)
          1 -> "${speaker.name}: \"${listener.name}, your ${listener.chart.authority.title} just shifted our $emName timing by a full line.\""
          else -> "${speaker.name}: \"Then take the next chair—or unlatch that door before the weather turns.\""
        }
      }

      val prose = paragraphs.joinToString("\n\n")
      val coherence = scoreCoherence(prose, protagonist.name, partner.name, locations.first())
      val entertainment = scoreEntertainment(prose, primaryTone, dynamics.tension)
      val combined = coherence * 0.55f + entertainment * 0.45f

      val addr = OntologicalAddress.addressEntity(
        seed = seed + attempt,
        entityId = "chapter_$chapterNum",
        dimension = OntologicalPillar.MOVEMENT,
        whoLabel = protagonist.name,
        whatLabel = "Chapter $chapterNum ($primaryTone, ${frames.size} sim ticks)",
        whereLabel = locations.first(),
        whenLabel = "Chronicle-$chapterNum",
        whyLabel = frames.first().verb,
      )

      val titleNoun = KleinGrammarEngine.expandGrammar("#adj.capitalize# #noun.capitalize#", inference.traceryRules, rng)
      val candidate = GeneratedChapter(
        id = "ch_${chapterNum}_${abs(seed)}",
        chapterNumber = chapterNum,
        title = "Ch. $chapterNum: The $titleNoun",
        perspectiveCharacterId = protagonist.id,
        perspectiveCharacterName = protagonist.name,
        genreBlend = genres.take(3).joinToString(" · ") { it.label }.ifBlank { primaryTone },
        prose = prose,
        dialogueLines = dialogueLines,
        eventAddress = addr,
        coherenceScore = coherence,
        entertainmentScore = entertainment,
        choices = buildChoices(protagonist, partner, locations.first()),
        provenanceNote = "Klein Sim (${frames.size} ticks, Pass ${attempt + 1}/3) · Rules: ${frames.joinToString { it.ruleUsed.predicate }}",
      )

      if (combined > bestCombined) {
        bestCombined = combined
        bestChapter = candidate
      }
    }
    return bestChapter!!
  }

  private fun pickTone(genres: Set<AdventureGenre>, tension: Float, harmony: Float, rng: Random): String {
    if (genres.isNotEmpty()) {
      val list = genres.toList()
      return list[rng.nextInt(list.size)].label
    }
    return when {
      tension > 0.65f -> "Action"
      harmony < 0.4f -> "Comedy"
      else -> "Drama"
    }
  }

  private fun buildChoices(
    protagonist: NovelCharacterBrief,
    partner: NovelCharacterBrief,
    location: String,
  ): List<StoryChoice> {
    return listOf(
      StoryChoice(
        id = "choice_comedy_${protagonist.id}",
        label = "Improvise a witty distraction in $location",
        toneTag = "Comedy",
        requiredAuthorityHint = "Throat / Profile ${protagonist.chart.profile}",
        semanticActionVerb = "trip_comically",
        consequenceSummary = "Shifts ${partner.name}'s mood toward amusement and spawns a comedic AutoCode mishap rule.",
      ),
      StoryChoice(
        id = "choice_drama_${protagonist.id}",
        label = "Follow ${protagonist.chart.authority.title} and confide in ${partner.name}",
        toneTag = "Drama",
        requiredAuthorityHint = protagonist.chart.authority.title,
        semanticActionVerb = "dramatic_bow",
        consequenceSummary = "Deepens electromagnetic trust and unlocks a shared sanctuary key.",
      ),
      StoryChoice(
        id = "choice_action_${protagonist.id}",
        label = "Dash forward, parry the challenger, and unseal the door",
        toneTag = "Action",
        requiredAuthorityHint = "Splenic / Sacral Reflex",
        semanticActionVerb = "dash_strike",
        consequenceSummary = "Executes a kinetic strike/door breach in 3D AutoGame and advances the chapter climax.",
      ),
    )
  }

  private fun scoreCoherence(prose: String, hero: String, partner: String, location: String): Float {
    var s = 0.55f
    if (prose.contains(hero)) s += 0.14f
    if (prose.contains(partner)) s += 0.12f
    if (prose.contains(location)) s += 0.10f
    val words = prose.split(Regex("\\s+")).filter { it.isNotBlank() }
    val diversity = if (words.isNotEmpty()) words.toSet().size.toFloat() / words.size else 0f
    s += (diversity * 0.15f).coerceAtMost(0.09f)
    return s.coerceIn(0f, 1f)
  }

  private fun scoreEntertainment(prose: String, tone: String, tension: Float): Float {
    var s = 0.58f
    if (prose.contains("eyebrows") || prose.contains("pocket") || prose.contains("floor")) s += 0.12f
    if (prose.contains("Momentum") || prose.contains("pivoted") || prose.contains("threshold")) s += 0.12f
    if (prose.contains("electromagnetic") || prose.contains("coordinate") || prose.contains("wager")) s += 0.10f
    s += (tension * 0.1f)
    if (tone.equals("Comedy", true) || tone.equals("Action", true)) s += 0.05f
    return s.coerceIn(0f, 1f)
  }
}
