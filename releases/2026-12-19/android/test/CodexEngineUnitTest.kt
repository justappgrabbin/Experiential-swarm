package com.example

import com.example.core.autocode.AutonomousEvaluator
import com.example.core.autocode.MechanicSandbox
import com.example.core.autocode.MorphologySwarmEngine
import com.example.core.ontology.HumanDesignEngine
import com.example.core.ontology.OntologicalAddress
import com.example.core.ontology.OntologicalPillar
import com.example.core.ontology.PlanetaryBody
import com.example.core.semantic.AdaptationMode
import com.example.core.semantic.AdventureGenre
import com.example.core.semantic.AutoNovelPipeline
import com.example.core.semantic.DocumentIngestor
import com.example.core.semantic.KleinGrammarEngine
import com.example.core.semantic.NovelCharacterBrief
import com.example.core.world.ProceduralMeshBuilder
import com.example.core.world.SkeletonAnimator
import com.example.core.world.TzolskinVisualEncoder
import com.example.core.world.WeatherMode
import com.example.core.world.WorldGenerator
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import kotlin.math.abs

class CodexEngineUnitTest {

  @Test
  fun ontologicalAddress_preservesMandalaAnd13Tiers() {
    val addr = OntologicalAddress.fromLongitude(
      longitudeDeg = 302.1,
      planetary = PlanetaryBody.SUN,
      dimension = OntologicalPillar.MOVEMENT,
      entityId = "test_sun",
      whenLabel = "Transit0",
      whatLabel = "Wayfarer",
      whereLabel = "Plaza",
      whyLabel = "Inquiry",
      whoLabel = "Vesper",
    )
    assertEquals(41, addr.gate)
    assertEquals(1, addr.line)
    assertTrue(addr.canonical.contains("SUN -> MOVEMENT -> G41 -> L1"))
    assertEquals("When", addr.dimension.interrogative)
  }

  @Test
  fun humanDesignEngine_isPurelyAstronomicalAnd88DegSolarArcAccurate() {
    val epoch = HumanDesignEngine.birthDateToEpochDays(1994, 6, 15, 14, 0)
    val chartStoryA = HumanDesignEngine.generateChart("p1", "Vesper", "Wayfarer", "Harbor", epoch)
    val chartStoryB = HumanDesignEngine.generateChart("p1", "Vesper", "DifferentTitle", "Desert", epoch)

    // Natal chart must be strictly identical regardless of story title/location
    assertEquals(chartStoryA.type, chartStoryB.type)
    assertEquals(chartStoryA.profile, chartStoryB.profile)
    assertEquals(chartStoryA.activeGates, chartStoryB.activeGates)
    assertEquals(chartStoryA.variables, chartStoryB.variables)

    // Design Sun must be exactly 88.000 degrees prior to Personality Sun
    val pSunLon = HumanDesignEngine.planetaryLongitude(PlanetaryBody.SUN, chartStoryA.birthEpochDays)
    val dSunLon = HumanDesignEngine.planetaryLongitude(PlanetaryBody.SUN, chartStoryA.designEpochDays)
    val arcDiff = ((pSunLon - dSunLon) % 360.0 + 360.0) % 360.0
    assertTrue("Expected 88.0° solar arc, got $arcDiff", abs(arcDiff - 88.0) < 0.01)

    // Optional story-seeded offset must be deterministic for same seed and shift chart when title changes
    val seededA1 = HumanDesignEngine.seededBirthDateToEpochDays("Vesper:Clockwork Harbor", 1994, 6, 15, 14, 0)
    val seededA2 = HumanDesignEngine.seededBirthDateToEpochDays("Vesper:Clockwork Harbor", 1994, 6, 15, 14, 0)
    val seededB = HumanDesignEngine.seededBirthDateToEpochDays("Vesper:Neon Spire", 1994, 6, 15, 14, 0)
    assertEquals(seededA1, seededA2, 1e-6)
    assertTrue("Expected distinct epoch when story seed differs", abs(seededA1 - seededB) > 0.01)
  }

  @Test
  fun kleinAndAutoNovel_simulateMultiTickEvents() {
    val preset = DocumentIngestor.CURATED_PRESETS.first().second
    val inf = KleinGrammarEngine.inferFromSources(99L, listOf(preset), setOf(AdventureGenre.COMEDY, AdventureGenre.MYSTERY))
    assertTrue(inf.deepRules.isNotEmpty())
    assertTrue(inf.lexicon.isNotEmpty())
    assertEquals("ran", KleinGrammarEngine.inflectPast("run"))
    assertEquals("sat", KleinGrammarEngine.inflectPast("sit"))

    val c1 = HumanDesignEngine.generateChart("c1", "Vesper", "Keeper", "Harbor", 100.0)
    val c2 = HumanDesignEngine.generateChart("c2", "Orin", "Guest", "Harbor", 450.0)
    val chapters = AutoNovelPipeline.generateOpeningChapters(
      seed = 99L,
      universeTitle = "Brass Lighthouse",
      sources = listOf(preset),
      genres = setOf(AdventureGenre.COMEDY, AdventureGenre.MYSTERY),
      adaptationMode = AdaptationMode.INSPIRED,
      characters = listOf(
        NovelCharacterBrief("c1", "Vesper", "Keeper", c1),
        NovelCharacterBrief("c2", "Orin", "Guest", c2),
      ),
      inference = inf,
      worldLocationNames = listOf("Meridian Plaza", "Astrolabe Lodge"),
    )
    assertEquals(2, chapters.size)
    assertTrue(chapters.first().provenanceNote.contains("Klein Sim"))
    assertTrue(chapters.first().coherenceScore > 0.5f)
  }

  @Test
  fun autoCodeVmAndEvaluator_runControlFlowAndMandatoryGates() {
    val chart = HumanDesignEngine.generateChart("c1", "Vesper", "Keeper", "Harbor", 100.0)
    val rules = MechanicSandbox.compileSemanticMechanics(42L, chart, listOf("rule_base_door"))
    val tests = MechanicSandbox.runFormalTests(rules, chart)
    assertTrue("All VM rules including If/Repeat/Duel must pass: $tests", tests.all { it.passed })

    val custom = MechanicSandbox.compileFromSemanticDescription(42L, "parry duel and open door", rules.size)
    val customTest = MechanicSandbox.runFormalTests(listOf(custom), chart)
    assertTrue(customTest.first().passed)

    val rejectedReport = AutonomousEvaluator.evaluateUniverse(
      chapters = emptyList(),
      testResults = tests,
      pathConnected = false,
      interactivePropCount = 1,
      allMeshesFinite = true,
      allAddressesValid = true,
      movementBoundsValid = true,
    )
    assertFalse("Mandatory gate failure must reject even if code tests pass", rejectedReport.accepted)
  }

  @Test
  fun worldStreamingMeshesAndKinematics_areUnboundedAndValid() {
    val c1 = HumanDesignEngine.generateChart("c1", "Vesper", "Protagonist", "Plaza", 200.0)
    val c2 = HumanDesignEngine.generateChart("c2", "Orin", "Companion", "Plaza", 550.0)
    var world = WorldGenerator.generateWorld(
      seed = 77L,
      universeTitle = "Meridian",
      characterSeeds = listOf(Triple("Vesper", "Hero", c1), Triple("Orin", "Ally", c2)),
      inspirationPalette = emptyList(),
      weather = WeatherMode.CLEAR_TWILIGHT,
    )
    assertTrue(world.pathConnected)
    assertTrue(world.props.size >= 6)
    val initialChunkCount = world.generatedChunks.size

    // Walk continuously far beyond the old 18-unit clamp to verify unbounded streaming
    for (step in 0 until 240) {
      world = WorldGenerator.stepSimulation(world, 0.04f, 1.0f, 0.0f)
    }
    assertTrue("Player must walk past x=22 without boundary clamp, was ${world.player.x}", world.player.x > 22f)
    assertTrue("New frontier chunks must stream dynamically", world.generatedChunks.size > initialChunkCount)

    val visual = TzolskinVisualEncoder.encode("c1", c1, c1.primaryAddress)
    val bundle = ProceduralMeshBuilder.buildHumanoidBundle(visual)
    assertTrue(bundle.torsoAndPelvis.isFiniteAndValid())
    assertTrue(bundle.headAndHair.isFiniteAndValid())
    assertTrue(ProceduralMeshBuilder.buildHingedDoorMesh().isFiniteAndValid())
    assertTrue(ProceduralMeshBuilder.buildChairMesh().isFiniteAndValid())

    for (tag in listOf("idle", "walk", "run", "jump", "sit_chair", "dance", "trip_comically", "dramatic_bow", "duel_parry", "dash_strike")) {
      assertTrue(SkeletonAnimator.solvePose(tag, 1.25f, 2f).isWithinAnatomicalBounds())
    }

    val (swarm, _) = MorphologySwarmEngine.buildInfrastructure(77L, c1, listOf("astrolabe", "lantern"))
    assertTrue(swarm.wovenAssemblies.isNotEmpty())
    assertTrue(swarm.synthesizedTools.isNotEmpty())
  }
}
