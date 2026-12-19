package com.example.core.autocode

import com.example.core.ontology.HdCenter
import com.example.core.ontology.HumanDesignChart
import com.example.core.ontology.OntologicalAddress
import com.example.core.ontology.OntologicalPillar
import kotlin.math.abs

enum class MechanicTrigger {
  ON_INTERACT_DOOR,
  ON_SIT_CHAIR,
  ON_GREET_NPC,
  ON_COMEDY_MISHAP,
  ON_INSPECT_OBELISK,
  ON_DUEL_PARRY,
  ON_TRANSIT_TICK,
}

sealed class MechanicPredicate {
  data class HasDefinedCenter(val center: HdCenter) : MechanicPredicate()
  data class MinResonance(val threshold: Float) : MechanicPredicate()
  data class MinRegister(val registerName: String, val minValue: Float) : MechanicPredicate()
  data object TargetDoorClosed : MechanicPredicate()
  data object AlwaysTrue : MechanicPredicate()
  data class And(val left: MechanicPredicate, val right: MechanicPredicate) : MechanicPredicate()
}

/**
 * Composable VM Instructions supporting branching (If), bounded iteration (Repeat),
 * register arithmetic, and world-state mutations.
 */
sealed class MechanicAction {
  data class ToggleDoorSwing(val angleDeg: Float = 95f) : MechanicAction()
  data object SeatActorOnChair : MechanicAction()
  data class ShiftHarmony(val delta: Float) : MechanicAction()
  data class SetRegister(val name: String, val value: Float) : MechanicAction()
  data class AddRegister(val name: String, val delta: Float) : MechanicAction()
  data class ApplyKineticImpulse(val motionTag: String) : MechanicAction()
  data class EmitNarrativeBeat(val verbPhrase: String, val tone: String) : MechanicAction()
  data object ToggleLanternGlow : MechanicAction()
  data class GrantTool(val toolName: String) : MechanicAction()
  data class If(
    val condition: MechanicPredicate,
    val thenActions: List<MechanicAction>,
    val elseActions: List<MechanicAction> = emptyList(),
  ) : MechanicAction()
  data class Repeat(val times: Int, val body: List<MechanicAction>) : MechanicAction()
}

data class MechanicRule(
  val id: String,
  val name: String,
  val trigger: MechanicTrigger,
  val predicate: MechanicPredicate,
  val actions: List<MechanicAction>,
  val address: OntologicalAddress,
  val sourceCode: String,
  val provenance: String,
  val version: Int = 1,
)

data class SandboxState(
  val actorChart: HumanDesignChart,
  val targetResonance: Float = 0.65f,
  val doorOpen: Boolean = false,
  val doorAngleDeg: Float = 0f,
  val actorSeated: Boolean = false,
  val lanternLit: Boolean = false,
  val harmony: Float = 0.5f,
  val registers: Map<String, Float> = mapOf("poise" to 1.0f, "combo" to 0f),
  val activeMotionTag: String = "idle",
  val emittedBeats: List<Pair<String, String>> = emptyList(),
  val grantedTools: Set<String> = emptySet(),
  val traceLog: List<String> = emptyList(),
  val executionSteps: Int = 0,
)

data class MechanicTestResult(
  val ruleId: String,
  val ruleName: String,
  val passed: Boolean,
  val assertionMessage: String,
  val stepsExecuted: Int,
)

/**
 * AutoCode Composable Mini-VM & Meta-Compiler:
 * Supports nested control flow (If / Repeat), registers, Human Design predicates,
 * bounded execution guards, and formal unit assertions.
 */
object MechanicSandbox {

  fun compileSemanticMechanics(
    seed: Long,
    playerChart: HumanDesignChart,
    deepRuleNames: List<String>,
  ): List<MechanicRule> {
    val rules = mutableListOf<MechanicRule>()

    val doorAddr = OntologicalAddress.addressEntity(
      seed + 11L, "mech_hinged_door", OntologicalPillar.BEING,
      "ThresholdLatch", "ToggleDoorSwing", "BuildingEntry", "InteractionTick", "HdGateThreshold",
    )
    rules += MechanicRule(
      id = "mech_door_swing",
      name = "Threshold Resonance Latch",
      trigger = MechanicTrigger.ON_INTERACT_DOOR,
      predicate = MechanicPredicate.AlwaysTrue,
      actions = listOf(
        MechanicAction.If(
          condition = MechanicPredicate.TargetDoorClosed,
          thenActions = listOf(
            MechanicAction.ToggleDoorSwing(96f),
            MechanicAction.ApplyKineticImpulse("reach_open"),
            MechanicAction.EmitNarrativeBeat("unlatched the heavy timber door with a brass chime", "Mystery"),
          ),
          elseActions = listOf(
            MechanicAction.ToggleDoorSwing(0f),
            MechanicAction.EmitNarrativeBeat("sealed the threshold latch behind them", "Drama"),
          ),
        ),
      ),
      address = doorAddr,
      sourceCode = renderKotlinSource(
        fnName = "onInteractDoor",
        addr = doorAddr,
        conditionExpr = "actor.distanceTo(door) <= 2.4f",
        bodyLines = listOf(
          "if (!door.isOpen) {",
          "  door.swingTo(96f); actor.compileMotion(\"reach_open\")",
          "  autoNovel.emit(\"unlatched the heavy timber door\", Tone.MYSTERY)",
          "} else { door.swingTo(0f); autoNovel.emit(\"sealed the threshold latch\", Tone.DRAMA) }",
        ),
      ),
      provenance = "AutoCode VM Branching Synthesizer",
    )

    val chairAddr = OntologicalAddress.addressEntity(
      seed + 23L, "mech_chair_seat", OntologicalPillar.EVOLUTION,
      "CarvedChair", "SeatActorOnChair", "CourtyardHearth", "RestCycle", "SacralRecovery",
    )
    rules += MechanicRule(
      id = "mech_chair_sit",
      name = "Hearth Seat & Poise Recovery",
      trigger = MechanicTrigger.ON_SIT_CHAIR,
      predicate = MechanicPredicate.AlwaysTrue,
      actions = listOf(
        MechanicAction.SeatActorOnChair,
        MechanicAction.Repeat(2, listOf(MechanicAction.AddRegister("poise", 0.15f))),
        MechanicAction.ShiftHarmony(0.12f),
        MechanicAction.ApplyKineticImpulse("sit_chair"),
        MechanicAction.EmitNarrativeBeat("settled into the carved oak chair to recover poise", "Life Sim"),
      ),
      address = chairAddr,
      sourceCode = renderKotlinSource(
        fnName = "onSitChair",
        addr = chairAddr,
        conditionExpr = "chair.occupantId == null",
        bodyLines = listOf(
          "actor.toggleSeat(chair)",
          "repeat(2) { reg[\"poise\"] += 0.15f }",
          "actor.shiftHarmony(+0.12f); actor.compileMotion(\"sit_chair\")",
        ),
      ),
      provenance = "AutoCode VM Loop & Kinematics",
    )

    val duelAddr = OntologicalAddress.addressEntity(
      seed + 31L, "mech_duel_parry", OntologicalPillar.MOVEMENT,
      "SplenicParry", "DuelStrike", "FrontierOutpost", "CombatTick", "ReflexWindow",
    )
    rules += MechanicRule(
      id = "mech_duel_parry",
      name = "Splenic Parry & Counter-Strike",
      trigger = MechanicTrigger.ON_DUEL_PARRY,
      predicate = MechanicPredicate.MinResonance(0.15f),
      actions = listOf(
        MechanicAction.If(
          condition = MechanicPredicate.HasDefinedCenter(HdCenter.SPLENIC),
          thenActions = listOf(
            MechanicAction.AddRegister("combo", 2f),
            MechanicAction.ApplyKineticImpulse("dash_strike"),
            MechanicAction.EmitNarrativeBeat("read the rival's tell via Splenic instinct and landed a decisive parry", "Action"),
          ),
          elseActions = listOf(
            MechanicAction.AddRegister("combo", 1f),
            MechanicAction.ApplyKineticImpulse("duel_parry"),
            MechanicAction.EmitNarrativeBeat("angled their cloak to deflect a swift courtyard lunge", "Action"),
          ),
        ),
      ),
      address = duelAddr,
      sourceCode = renderKotlinSource(
        fnName = "onDuelParry",
        addr = duelAddr,
        conditionExpr = "rival.distance <= 3.0f",
        bodyLines = listOf(
          "if (HdCenter.SPLENIC in actor.chart.definedCenters) {",
          "  reg[\"combo\"] += 2f; actor.compileMotion(\"dash_strike\")",
          "} else { reg[\"combo\"] += 1f; actor.compileMotion(\"duel_parry\") }",
        ),
      ),
      provenance = "Human Design Combat Reflex (${playerChart.authority.title})",
    )

    val comedyAddr = OntologicalAddress.addressEntity(
      seed + 53L, "mech_comedy_mishap", OntologicalPillar.MOVEMENT,
      "SlapstickImpulse", "TriggerComedicStumble", "ActiveScene", "EntropySpike", "NotSelfIrony",
    )
    rules += MechanicRule(
      id = "mech_comedy_stumble",
      name = "Theatrical Stumble & Recovery",
      trigger = MechanicTrigger.ON_COMEDY_MISHAP,
      predicate = MechanicPredicate.AlwaysTrue,
      actions = listOf(
        MechanicAction.ApplyKineticImpulse("trip_comically"),
        MechanicAction.ToggleLanternGlow,
        MechanicAction.EmitNarrativeBeat("tripped over a stray astrolabe bracket and landed in a triumphant bow", "Comedy"),
      ),
      address = comedyAddr,
      sourceCode = renderKotlinSource(
        fnName = "onComedyMishap",
        addr = comedyAddr,
        conditionExpr = "entropySpike > 0.35f",
        bodyLines = listOf(
          "actor.compileMotion(\"trip_comically\")",
          "nearbyLantern.lit = !nearbyLantern.lit",
          "autoNovel.emit(\"tripped into a theatrical bow\", Tone.COMEDY)",
        ),
      ),
      provenance = "Klein Deep Rule: ${deepRuleNames.firstOrNull() ?: "Physical Comedy"}",
    )

    val obeliskAddr = OntologicalAddress.addressEntity(
      seed + 71L, "mech_obelisk_decode", OntologicalPillar.DESIGN,
      "AstrolabeObelisk", "GrantTool", "CentralObservatory", "HarmonicPulse", "IncarnationKey",
    )
    rules += MechanicRule(
      id = "mech_obelisk_tool",
      name = "Obelisk Resonance Synthesis",
      trigger = MechanicTrigger.ON_INSPECT_OBELISK,
      predicate = MechanicPredicate.AlwaysTrue,
      actions = listOf(
        MechanicAction.ToggleLanternGlow,
        MechanicAction.GrantTool("Astrolabe Key G${playerChart.primaryAddress.gate}"),
        MechanicAction.ApplyKineticImpulse("dramatic_bow"),
        MechanicAction.EmitNarrativeBeat("decoded the obelisk coordinate and forged an Astrolabe Key", "Sci-Fi"),
      ),
      address = obeliskAddr,
      sourceCode = renderKotlinSource(
        fnName = "onInspectObelisk",
        addr = obeliskAddr,
        conditionExpr = "obelisk.gate == player.chart.primaryAddress.gate || resonance > 0.2f",
        bodyLines = listOf(
          "lantern.lit = true",
          "player.inventory += toolFactory.weave(\"Astrolabe Key\", obelisk.address)",
          "actor.compileMotion(\"dramatic_bow\")",
        ),
      ),
      provenance = "ATO Foundry + Tool Factory",
    )

    return rules
  }

  fun compileFromSemanticDescription(seed: Long, description: String, existingCount: Int): MechanicRule {
    val low = description.lowercase()
    val trigger = when {
      low.contains("parry") || low.contains("duel") || low.contains("strike") -> MechanicTrigger.ON_DUEL_PARRY
      low.contains("door") || low.contains("open") || low.contains("latch") -> MechanicTrigger.ON_INTERACT_DOOR
      low.contains("chair") || low.contains("sit") || low.contains("bench") -> MechanicTrigger.ON_SIT_CHAIR
      low.contains("laugh") || low.contains("trip") || low.contains("comedy") -> MechanicTrigger.ON_COMEDY_MISHAP
      low.contains("obelisk") || low.contains("decode") || low.contains("key") -> MechanicTrigger.ON_INSPECT_OBELISK
      else -> MechanicTrigger.ON_GREET_NPC
    }
    val actions = buildList {
      if (low.contains("door") || low.contains("open")) add(MechanicAction.ToggleDoorSwing(100f))
      if (low.contains("sit") || low.contains("chair")) add(MechanicAction.SeatActorOnChair)
      if (low.contains("light") || low.contains("glow") || low.contains("lantern")) add(MechanicAction.ToggleLanternGlow)
      if (low.contains("parry") || low.contains("duel")) {
        add(MechanicAction.AddRegister("combo", 1f))
        add(MechanicAction.ApplyKineticImpulse("dash_strike"))
      } else if (low.contains("dance")) add(MechanicAction.ApplyKineticImpulse("dance"))
      else if (low.contains("jump") || low.contains("dash")) add(MechanicAction.ApplyKineticImpulse("jump"))
      else if (low.contains("trip") || low.contains("comedy")) add(MechanicAction.ApplyKineticImpulse("trip_comically"))
      else add(MechanicAction.ApplyKineticImpulse("gesture_talk"))
      add(MechanicAction.ShiftHarmony(0.10f))
      add(MechanicAction.EmitNarrativeBeat(description.take(64).ifBlank { "executed custom semantic rule" }, "Action"))
    }
    val id = "mech_custom_${abs(seed + description.hashCode())}_${existingCount + 1}"
    val addr = OntologicalAddress.addressEntity(
      seed + existingCount * 19L, id, OntologicalPillar.EVOLUTION,
      "CustomMechanic", trigger.name, "WorldSandbox", "RuntimeCompile", "CreatorIntent",
    )
    return MechanicRule(
      id = id,
      name = description.trim().take(34).ifBlank { "Custom Semantic Rule" },
      trigger = trigger,
      predicate = MechanicPredicate.AlwaysTrue,
      actions = actions,
      address = addr,
      sourceCode = renderKotlinSource(
        fnName = "customRule_${existingCount + 1}",
        addr = addr,
        conditionExpr = "sandbox.verifyBounds()",
        bodyLines = actions.map { actionToSource(it) },
      ),
      provenance = "AutoCode Meta-Compiler (Composable VM)",
      version = 1,
    )
  }

  fun evaluatePredicate(pred: MechanicPredicate, state: SandboxState): Boolean {
    return when (pred) {
      MechanicPredicate.AlwaysTrue -> true
      MechanicPredicate.TargetDoorClosed -> !state.doorOpen
      is MechanicPredicate.HasDefinedCenter -> pred.center in state.actorChart.definedCenters
      is MechanicPredicate.MinResonance -> state.targetResonance >= pred.threshold
      is MechanicPredicate.MinRegister -> (state.registers[pred.registerName] ?: 0f) >= pred.minValue
      is MechanicPredicate.And -> evaluatePredicate(pred.left, state) && evaluatePredicate(pred.right, state)
    }
  }

  fun executeRule(rule: MechanicRule, initial: SandboxState): SandboxState {
    if (!evaluatePredicate(rule.predicate, initial)) {
      return initial.copy(
        executionSteps = initial.executionSteps + 1,
        traceLog = initial.traceLog + "SKIP ${rule.id}: predicate false",
      )
    }
    return executeActionList(rule.actions, initial)
  }

  private fun executeActionList(actions: List<MechanicAction>, start: SandboxState): SandboxState {
    var cur = start
    for (act in actions) {
      if (cur.executionSteps >= 64) break // bounded VM step budget
      cur = when (act) {
        is MechanicAction.ToggleDoorSwing -> {
          val nextOpen = act.angleDeg > 1f
          cur.copy(
            doorOpen = nextOpen,
            doorAngleDeg = act.angleDeg,
            executionSteps = cur.executionSteps + 1,
            traceLog = cur.traceLog + "doorAngle=${act.angleDeg}",
          )
        }
        MechanicAction.SeatActorOnChair -> cur.copy(
          actorSeated = !cur.actorSeated,
          executionSteps = cur.executionSteps + 1,
          traceLog = cur.traceLog + "seated=${!cur.actorSeated}",
        )
        is MechanicAction.ShiftHarmony -> {
          val nextH = (cur.harmony + act.delta).coerceIn(0f, 1f)
          cur.copy(harmony = nextH, executionSteps = cur.executionSteps + 1)
        }
        is MechanicAction.SetRegister -> {
          val nextR = cur.registers.toMutableMap().apply { put(act.name, act.value) }
          cur.copy(registers = nextR, executionSteps = cur.executionSteps + 1)
        }
        is MechanicAction.AddRegister -> {
          val nextR = cur.registers.toMutableMap()
          nextR[act.name] = ((nextR[act.name] ?: 0f) + act.delta).coerceIn(-100f, 100f)
          cur.copy(registers = nextR, executionSteps = cur.executionSteps + 1)
        }
        is MechanicAction.ApplyKineticImpulse -> cur.copy(
          activeMotionTag = act.motionTag,
          executionSteps = cur.executionSteps + 1,
        )
        is MechanicAction.EmitNarrativeBeat -> cur.copy(
          emittedBeats = cur.emittedBeats + (act.verbPhrase to act.tone),
          executionSteps = cur.executionSteps + 1,
        )
        MechanicAction.ToggleLanternGlow -> cur.copy(
          lanternLit = !cur.lanternLit,
          executionSteps = cur.executionSteps + 1,
        )
        is MechanicAction.GrantTool -> cur.copy(
          grantedTools = cur.grantedTools + act.toolName,
          executionSteps = cur.executionSteps + 1,
        )
        is MechanicAction.If -> {
          val branch = if (evaluatePredicate(act.condition, cur)) act.thenActions else act.elseActions
          executeActionList(branch, cur.copy(executionSteps = cur.executionSteps + 1))
        }
        is MechanicAction.Repeat -> {
          var loopState = cur.copy(executionSteps = cur.executionSteps + 1)
          val bounded = act.times.coerceIn(0, 12)
          for (i in 0 until bounded) {
            if (loopState.executionSteps >= 64) break
            loopState = executeActionList(act.body, loopState)
          }
          loopState
        }
      }
    }
    return cur
  }

  fun runFormalTests(rules: List<MechanicRule>, chart: HumanDesignChart): List<MechanicTestResult> {
    return rules.map { rule ->
      val initial = SandboxState(actorChart = chart, targetResonance = 0.72f, doorOpen = false, harmony = 0.5f)
      val after = executeRule(rule, initial)
      val ok = when (rule.trigger) {
        MechanicTrigger.ON_INTERACT_DOOR -> after.doorOpen && after.executionSteps <= 64
        MechanicTrigger.ON_SIT_CHAIR -> after.actorSeated && (after.registers["poise"] ?: 0f) > 1.0f
        MechanicTrigger.ON_DUEL_PARRY -> (after.registers["combo"] ?: 0f) >= 1f && after.emittedBeats.isNotEmpty()
        MechanicTrigger.ON_INSPECT_OBELISK -> after.emittedBeats.isNotEmpty() && after.executionSteps in 1..64
        else -> after.emittedBeats.isNotEmpty() && after.harmony in 0f..1f && after.executionSteps <= 64
      }
      MechanicTestResult(
        ruleId = rule.id,
        ruleName = rule.name,
        passed = ok,
        assertionMessage = if (ok) "PASS · VM executed ${after.executionSteps} steps" else "FAIL · Postcondition violated",
        stepsExecuted = after.executionSteps,
      )
    }
  }

  private fun actionToSource(act: MechanicAction): String = when (act) {
    is MechanicAction.ToggleDoorSwing -> "door.swingTo(${act.angleDeg}f)"
    MechanicAction.SeatActorOnChair -> "actor.toggleSeat()"
    is MechanicAction.ShiftHarmony -> "actor.shiftHarmony(${act.delta}f)"
    is MechanicAction.SetRegister -> "reg[\"${act.name}\"] = ${act.value}f"
    is MechanicAction.AddRegister -> "reg[\"${act.name}\"] += ${act.delta}f"
    is MechanicAction.ApplyKineticImpulse -> "kinematics.compile(\"${act.motionTag}\")"
    is MechanicAction.EmitNarrativeBeat -> "autoNovel.emit(\"${act.verbPhrase}\", \"${act.tone}\")"
    MechanicAction.ToggleLanternGlow -> "lantern.toggleGlow()"
    is MechanicAction.GrantTool -> "inventory.addTool(\"${act.toolName}\")"
    is MechanicAction.If -> "if (...) { ... }"
    is MechanicAction.Repeat -> "repeat(${act.times}) { ... }"
  }

  private fun renderKotlinSource(
    fnName: String,
    addr: OntologicalAddress,
    conditionExpr: String,
    bodyLines: List<String>,
  ): String {
    val body = bodyLines.joinToString("\n  ")
    return """
      // @OntologicalAddress: ${addr.compactCode}
      fun $fnName(ctx: SandboxVM) {
        if (!($conditionExpr)) return
        $body
      }
    """.trimIndent()
  }
}
