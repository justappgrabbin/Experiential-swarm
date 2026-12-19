package com.example.core.world

import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin

/**
 * Mathematical skeletal pose solved at runtime without prerecorded animations.
 * Drives hierarchical joint rotations in degrees for the 15-bone humanoid rig.
 */
data class HumanoidPose(
  val pelvisOffsetY: Float = 0f,
  val torsoPitchDeg: Float = 0f,
  val torsoYawDeg: Float = 0f,
  val headYawDeg: Float = 0f,
  val headPitchDeg: Float = 0f,
  val leftShoulderPitchDeg: Float = 0f,
  val leftElbowPitchDeg: Float = -12f,
  val rightShoulderPitchDeg: Float = 0f,
  val rightElbowPitchDeg: Float = -12f,
  val leftHipPitchDeg: Float = 0f,
  val leftKneePitchDeg: Float = 0f,
  val rightHipPitchDeg: Float = 0f,
  val rightKneePitchDeg: Float = 0f,
  val capeSwingDeg: Float = 6f,
) {
  fun isWithinAnatomicalBounds(): Boolean {
    return listOf(
      torsoPitchDeg, headPitchDeg,
      leftShoulderPitchDeg, rightShoulderPitchDeg,
      leftHipPitchDeg, rightHipPitchDeg,
    ).all { it.isFinite() && abs(it) <= 170f }
  }
}

/**
 * Semantic Action -> Movement Compiler (Procedural Locomotion & Choreography).
 * Compiles semantic action descriptors into continuous mathematical kinematics.
 */
object SkeletonAnimator {

  fun solvePose(actionTag: String, timeSec: Float, moveSpeed: Float): HumanoidPose {
    val t = timeSec
    return when (actionTag) {
      "sit_chair" -> {
        val breathe = sin(t * 2.1f) * 1.5f
        HumanoidPose(
          pelvisOffsetY = -0.34f,
          torsoPitchDeg = -4f + breathe * 0.4f,
          headYawDeg = sin(t * 0.9f) * 14f,
          leftShoulderPitchDeg = -22f,
          leftElbowPitchDeg = -58f,
          rightShoulderPitchDeg = -22f,
          rightElbowPitchDeg = -58f,
          leftHipPitchDeg = -88f,
          leftKneePitchDeg = 88f,
          rightHipPitchDeg = -88f,
          rightKneePitchDeg = 88f,
          capeSwingDeg = 18f,
        )
      }
      "walk", "run" -> {
        val freq = if (actionTag == "run") 10.5f else 6.4f
        val amp = if (actionTag == "run") 44f else 28f
        val phase = t * freq
        val s = sin(phase)
        val c = cos(phase)
        val bob = abs(s) * (if (actionTag == "run") 0.08f else 0.045f)
        HumanoidPose(
          pelvisOffsetY = bob,
          torsoPitchDeg = if (actionTag == "run") 12f else 5f,
          torsoYawDeg = s * 6f,
          headPitchDeg = -3f,
          leftShoulderPitchDeg = s * amp * 0.85f,
          leftElbowPitchDeg = -20f - abs(s) * 24f,
          rightShoulderPitchDeg = -s * amp * 0.85f,
          rightElbowPitchDeg = -20f - abs(s) * 24f,
          leftHipPitchDeg = -s * amp,
          leftKneePitchDeg = (c.coerceAtLeast(0f)) * 42f,
          rightHipPitchDeg = s * amp,
          rightKneePitchDeg = ((-c).coerceAtLeast(0f)) * 42f,
          capeSwingDeg = 14f + moveSpeed * 6f + sin(t * 5f) * 5f,
        )
      }
      "jump" -> {
        val phase = (t * 4.5f) % PI.toFloat()
        val lift = sin(phase) * 0.65f
        HumanoidPose(
          pelvisOffsetY = lift,
          torsoPitchDeg = -8f,
          leftShoulderPitchDeg = -115f,
          leftElbowPitchDeg = -25f,
          rightShoulderPitchDeg = -115f,
          rightElbowPitchDeg = -25f,
          leftHipPitchDeg = -38f,
          leftKneePitchDeg = 68f,
          rightHipPitchDeg = -25f,
          rightKneePitchDeg = 48f,
          capeSwingDeg = 38f,
        )
      }
      "dance" -> {
        val groove = sin(t * 5.2f)
        val sway = cos(t * 2.6f)
        HumanoidPose(
          pelvisOffsetY = abs(groove) * 0.07f,
          torsoPitchDeg = groove * 8f,
          torsoYawDeg = sway * 22f,
          headYawDeg = -sway * 15f,
          leftShoulderPitchDeg = -65f + groove * 38f,
          leftElbowPitchDeg = -55f,
          rightShoulderPitchDeg = -65f - groove * 38f,
          rightElbowPitchDeg = -55f,
          leftHipPitchDeg = -16f + groove * 18f,
          leftKneePitchDeg = 22f,
          rightHipPitchDeg = -16f - groove * 18f,
          rightKneePitchDeg = 22f,
          capeSwingDeg = 24f + abs(sway) * 16f,
        )
      }
      "trip_comically" -> {
        val wobble = sin(t * 14f)
        HumanoidPose(
          pelvisOffsetY = -0.10f + abs(wobble) * 0.06f,
          torsoPitchDeg = 26f + wobble * 12f,
          torsoYawDeg = wobble * 24f,
          headPitchDeg = -18f,
          leftShoulderPitchDeg = -95f + wobble * 55f,
          leftElbowPitchDeg = -15f,
          rightShoulderPitchDeg = -95f - wobble * 55f,
          rightElbowPitchDeg = -15f,
          leftHipPitchDeg = -32f + wobble * 20f,
          leftKneePitchDeg = 44f,
          rightHipPitchDeg = 18f - wobble * 18f,
          rightKneePitchDeg = 25f,
          capeSwingDeg = 46f,
        )
      }
      "dramatic_bow" -> {
        val dip = (sin(t * 2.4f) * 0.5f + 0.5f)
        HumanoidPose(
          pelvisOffsetY = -0.05f * dip,
          torsoPitchDeg = 42f * dip,
          headPitchDeg = 18f * dip,
          leftShoulderPitchDeg = 24f * dip,
          leftElbowPitchDeg = -48f * dip,
          rightShoulderPitchDeg = -62f * dip,
          rightElbowPitchDeg = -65f * dip,
          leftHipPitchDeg = -18f * dip,
          leftKneePitchDeg = 18f * dip,
          capeSwingDeg = 28f * dip + 8f,
        )
      }
      "duel_parry" -> {
        val guard = sin(t * 9.0f)
        HumanoidPose(
          pelvisOffsetY = -0.06f,
          torsoPitchDeg = 10f,
          torsoYawDeg = -28f + guard * 14f,
          headYawDeg = 22f,
          leftShoulderPitchDeg = -45f,
          leftElbowPitchDeg = -75f,
          rightShoulderPitchDeg = -92f + guard * 28f,
          rightElbowPitchDeg = -34f,
          leftHipPitchDeg = -24f,
          leftKneePitchDeg = 28f,
          rightHipPitchDeg = 16f,
          rightKneePitchDeg = 12f,
          capeSwingDeg = 32f,
        )
      }
      "dash_strike" -> {
        val lunge = (sin(t * 6.5f) * 0.5f + 0.5f)
        HumanoidPose(
          pelvisOffsetY = -0.08f * lunge,
          torsoPitchDeg = 22f * lunge,
          torsoYawDeg = 24f * lunge,
          rightShoulderPitchDeg = -110f * lunge,
          rightElbowPitchDeg = -12f,
          leftShoulderPitchDeg = 35f * lunge,
          leftHipPitchDeg = -42f * lunge,
          leftKneePitchDeg = 46f * lunge,
          rightHipPitchDeg = 28f * lunge,
          capeSwingDeg = 44f,
        )
      }
      "reach_open", "gesture_talk" -> {
        val wave = sin(t * 4.2f)
        HumanoidPose(
          pelvisOffsetY = sin(t * 2.1f) * 0.015f,
          torsoYawDeg = wave * 8f,
          headYawDeg = sin(t * 1.8f) * 10f,
          rightShoulderPitchDeg = -68f + wave * 18f,
          rightElbowPitchDeg = -32f,
          leftShoulderPitchDeg = -22f - wave * 14f,
          leftElbowPitchDeg = -38f,
          capeSwingDeg = 8f + abs(wave) * 6f,
        )
      }
      else -> {
        // Breathing idle
        val breath = sin(t * 1.8f)
        HumanoidPose(
          pelvisOffsetY = breath * 0.012f,
          torsoPitchDeg = breath * 1.2f,
          headYawDeg = sin(t * 0.7f) * 8f,
          leftShoulderPitchDeg = breath * 2.5f,
          rightShoulderPitchDeg = -breath * 2.5f,
          capeSwingDeg = 6f + sin(t * 1.5f) * 3f,
        )
      }
    }
  }
}
