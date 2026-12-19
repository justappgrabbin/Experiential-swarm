package com.example.core.world

import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin
import kotlin.math.sqrt

/**
 * Interleaved vertex buffer mesh representation (pos xyz + normal nx ny nz + rgb).
 */
class MeshData(
  val vertices: FloatArray,
  val indices: ShortArray,
) {
  val vertexCount: Int get() = vertices.size / 9
  val indexCount: Int get() = indices.size

  fun isFiniteAndValid(): Boolean {
    if (vertices.isEmpty() || indices.isEmpty()) return false
    for (v in vertices) {
      if (!v.isFinite()) return false
    }
    return indices.size % 3 == 0
  }
}

data class LoftRing(
  val y: Float,
  val rx: Float,
  val rz: Float,
  val zOffset: Float = 0f,
  val rgb: Int,
)

class MeshBuilder {
  private val floats = ArrayList<Float>(1536)
  private val idx = ArrayList<Short>(1024)

  fun addVertex(x: Float, y: Float, z: Float, nx: Float, ny: Float, nz: Float, rgb: Int): Short {
    val len = sqrt(nx * nx + ny * ny + nz * nz).coerceAtLeast(1e-5f)
    val r = ((rgb shr 16) and 0xFF) / 255f
    val g = ((rgb shr 8) and 0xFF) / 255f
    val b = (rgb and 0xFF) / 255f
    val index = (floats.size / 9).toShort()
    floats.add(x); floats.add(y); floats.add(z)
    floats.add(nx / len); floats.add(ny / len); floats.add(nz / len)
    floats.add(r); floats.add(g); floats.add(b)
    return index
  }

  fun addTri(a: Short, b: Short, c: Short) {
    idx.add(a); idx.add(b); idx.add(c)
  }

  fun addQuad(a: Short, b: Short, c: Short, d: Short) {
    addTri(a, b, c)
    addTri(a, c, d)
  }

  /**
   * Smooth multi-ring anatomical lofting along Y with computed slope normals.
   */
  fun addLoftedProfile(rings: List<LoftRing>, segments: Int = 14) {
    if (rings.size < 2) return
    val grid = Array(rings.size) { ShortArray(segments) }
    for (rIdx in rings.indices) {
      val ring = rings[rIdx]
      val prev = rings[(rIdx - 1).coerceAtLeast(0)]
      val next = rings[(rIdx + 1).coerceAtMost(rings.lastIndex)]
      val dy = (next.y - prev.y).coerceAtLeast(0.01f)
      val dr = ((next.rx + next.rz) - (prev.rx + prev.rz)) * 0.5f
      val nySlope = -dr / dy
      for (s in 0 until segments) {
        val a = (s.toFloat() / segments) * (2f * PI.toFloat())
        val ca = cos(a); val sa = sin(a)
        grid[rIdx][s] = addVertex(
          ca * ring.rx,
          ring.y,
          ring.zOffset + sa * ring.rz,
          ca,
          nySlope,
          sa,
          ring.rgb,
        )
      }
    }
    for (r in 0 until rings.lastIndex) {
      for (s in 0 until segments) {
        val ns = (s + 1) % segments
        addQuad(grid[r][s], grid[r][ns], grid[r + 1][ns], grid[r + 1][s])
      }
    }
    val bot = rings.first()
    val top = rings.last()
    val botCenter = addVertex(0f, bot.y, bot.zOffset, 0f, -1f, 0f, bot.rgb)
    val topCenter = addVertex(0f, top.y, top.zOffset, 0f, 1f, 0f, top.rgb)
    for (s in 0 until segments) {
      val ns = (s + 1) % segments
      addTri(botCenter, grid[0][ns], grid[0][s])
      addTri(topCenter, grid.last()[s], grid.last()[ns])
    }
  }

  fun addBox(cx: Float, cy: Float, cz: Float, sx: Float, sy: Float, sz: Float, rgb: Int) {
    val hx = sx * 0.5f; val hy = sy * 0.5f; val hz = sz * 0.5f
    val f0 = addVertex(cx - hx, cy - hy, cz + hz, 0f, 0f, 1f, rgb)
    val f1 = addVertex(cx + hx, cy - hy, cz + hz, 0f, 0f, 1f, rgb)
    val f2 = addVertex(cx + hx, cy + hy, cz + hz, 0f, 0f, 1f, rgb)
    val f3 = addVertex(cx - hx, cy + hy, cz + hz, 0f, 0f, 1f, rgb)
    addQuad(f0, f1, f2, f3)
    val b0 = addVertex(cx + hx, cy - hy, cz - hz, 0f, 0f, -1f, rgb)
    val b1 = addVertex(cx - hx, cy - hy, cz - hz, 0f, 0f, -1f, rgb)
    val b2 = addVertex(cx - hx, cy + hy, cz - hz, 0f, 0f, -1f, rgb)
    val b3 = addVertex(cx + hx, cy + hy, cz - hz, 0f, 0f, -1f, rgb)
    addQuad(b0, b1, b2, b3)
    val l0 = addVertex(cx - hx, cy - hy, cz - hz, -1f, 0f, 0f, rgb)
    val l1 = addVertex(cx - hx, cy - hy, cz + hz, -1f, 0f, 0f, rgb)
    val l2 = addVertex(cx - hx, cy + hy, cz + hz, -1f, 0f, 0f, rgb)
    val l3 = addVertex(cx - hx, cy + hy, cz - hz, -1f, 0f, 0f, rgb)
    addQuad(l0, l1, l2, l3)
    val r0 = addVertex(cx + hx, cy - hy, cz + hz, 1f, 0f, 0f, rgb)
    val r1 = addVertex(cx + hx, cy - hy, cz - hz, 1f, 0f, 0f, rgb)
    val r2 = addVertex(cx + hx, cy + hy, cz - hz, 1f, 0f, 0f, rgb)
    val r3 = addVertex(cx + hx, cy + hy, cz + hz, 1f, 0f, 0f, rgb)
    addQuad(r0, r1, r2, r3)
    val t0 = addVertex(cx - hx, cy + hy, cz + hz, 0f, 1f, 0f, rgb)
    val t1 = addVertex(cx + hx, cy + hy, cz + hz, 0f, 1f, 0f, rgb)
    val t2 = addVertex(cx + hx, cy + hy, cz - hz, 0f, 1f, 0f, rgb)
    val t3 = addVertex(cx - hx, cy + hy, cz - hz, 0f, 1f, 0f, rgb)
    addQuad(t0, t1, t2, t3)
    val d0 = addVertex(cx - hx, cy - hy, cz - hz, 0f, -1f, 0f, rgb)
    val d1 = addVertex(cx + hx, cy - hy, cz - hz, 0f, -1f, 0f, rgb)
    val d2 = addVertex(cx + hx, cy - hy, cz + hz, 0f, -1f, 0f, rgb)
    val d3 = addVertex(cx - hx, cy - hy, cz + hz, 0f, -1f, 0f, rgb)
    addQuad(d0, d1, d2, d3)
  }

  fun addTaperedSegment(
    cx: Float, y0: Float, y1: Float, cz: Float,
    rx0: Float, rz0: Float, rx1: Float, rz1: Float,
    rgb: Int, segments: Int = 10,
  ) {
    val ring0 = ShortArray(segments)
    val ring1 = ShortArray(segments)
    for (i in 0 until segments) {
      val a = (i.toFloat() / segments) * (2f * PI.toFloat())
      val ca = cos(a); val sa = sin(a)
      ring0[i] = addVertex(cx + ca * rx0, y0, cz + sa * rz0, ca, -0.15f, sa, rgb)
      ring1[i] = addVertex(cx + ca * rx1, y1, cz + sa * rz1, ca, 0.15f, sa, rgb)
    }
    for (i in 0 until segments) {
      val next = (i + 1) % segments
      addQuad(ring0[i], ring0[next], ring1[next], ring1[i])
    }
    val botCenter = addVertex(cx, y0, cz, 0f, -1f, 0f, rgb)
    val topCenter = addVertex(cx, y1, cz, 0f, 1f, 0f, rgb)
    for (i in 0 until segments) {
      val next = (i + 1) % segments
      addTri(botCenter, ring0[next], ring0[i])
      addTri(topCenter, ring1[i], ring1[next])
    }
  }

  fun addEllipsoid(cx: Float, cy: Float, cz: Float, rx: Float, ry: Float, rz: Float, rgb: Int, rings: Int = 8, segs: Int = 12) {
    val grid = Array(rings + 1) { ShortArray(segs) }
    for (r in 0..rings) {
      val phi = (r.toFloat() / rings) * PI.toFloat()
      val y = -cos(phi)
      val rad = sin(phi)
      for (s in 0 until segs) {
        val theta = (s.toFloat() / segs) * 2f * PI.toFloat()
        val nx = rad * cos(theta)
        val nz = rad * sin(theta)
        grid[r][s] = addVertex(cx + nx * rx, cy + y * ry, cz + nz * rz, nx, y, nz, rgb)
      }
    }
    for (r in 0 until rings) {
      for (s in 0 until segs) {
        val ns = (s + 1) % segs
        addQuad(grid[r][s], grid[r][ns], grid[r + 1][ns], grid[r + 1][s])
      }
    }
  }

  fun addPitchedRoof(cx: Float, baseY: Float, cz: Float, width: Float, height: Float, depth: Float, rgb: Int) {
    val hw = width * 0.5f; val hd = depth * 0.5f
    val fl = addVertex(cx - hw, baseY, cz + hd, -0.5f, 0.7f, 0.2f, rgb)
    val fr = addVertex(cx + hw, baseY, cz + hd, 0.5f, 0.7f, 0.2f, rgb)
    val bl = addVertex(cx - hw, baseY, cz - hd, -0.5f, 0.7f, -0.2f, rgb)
    val br = addVertex(cx + hw, baseY, cz - hd, 0.5f, 0.7f, -0.2f, rgb)
    val rf = addVertex(cx, baseY + height, cz + hd, 0f, 0.8f, 0.4f, rgb)
    val rb = addVertex(cx, baseY + height, cz - hd, 0f, 0.8f, -0.4f, rgb)
    addQuad(fl, rf, rb, bl)
    addQuad(fr, br, rb, rf)
    addTri(fl, fr, rf)
    addTri(br, bl, rb)
  }

  fun build(): MeshData = MeshData(floats.toFloatArray(), idx.toShortArray())
}

data class HumanoidMeshBundle(
  val torsoAndPelvis: MeshData,
  val headAndHair: MeshData,
  val upperArm: MeshData,
  val forearm: MeshData,
  val thigh: MeshData,
  val shinAndFoot: MeshData,
  val cape: MeshData,
)

object ProceduralMeshBuilder {

  fun buildHumanoidBundle(id: VisualIdentity): HumanoidMeshBundle {
    val sw = id.shoulderWidth
    val wt = id.waistTaper

    // Multi-ring lofted anatomical torso (pelvis -> waist -> ribcage -> clavicle -> collar)
    val torso = MeshBuilder().apply {
      addLoftedProfile(
        listOf(
          LoftRing(0.00f, 0.145f * wt, 0.115f, 0f, id.secondaryRgb),
          LoftRing(0.12f, 0.152f * wt, 0.120f, 0f, id.secondaryRgb),
          LoftRing(0.22f, 0.132f * wt, 0.102f, 0f, id.accentRgb), // belt/sash
          LoftRing(0.32f, 0.142f * wt, 0.108f, 0.01f, id.primaryRgb),
          LoftRing(0.46f, 0.185f * sw, 0.125f, 0.015f, id.primaryRgb), // chest
          LoftRing(0.57f, 0.210f * sw, 0.120f, 0f, id.primaryRgb), // shoulders
          LoftRing(0.63f, 0.095f, 0.090f, 0f, id.accentRgb), // lapel collar
        ),
        segments = 16,
      )
    }.build()

    // Sculpted anatomical cranium, jawline, cheekbones, nose bridge, brow, and hair crown
    val head = MeshBuilder().apply {
      val hs = id.headScale
      addLoftedProfile(
        listOf(
          LoftRing(0.00f, 0.056f * hs, 0.056f * hs, 0f, id.skinRgb),
          LoftRing(0.07f, 0.052f * hs, 0.052f * hs, 0f, id.skinRgb),
          LoftRing(0.11f, 0.082f * hs, 0.096f * hs, 0.018f, id.skinRgb), // jaw
          LoftRing(0.18f, 0.118f * hs, 0.128f * hs, 0.012f, id.skinRgb), // cheek
          LoftRing(0.25f, 0.125f * hs, 0.135f * hs, 0.005f, id.skinRgb), // brow
          LoftRing(0.32f, 0.102f * hs, 0.118f * hs, -0.005f, id.skinRgb), // crown
          LoftRing(0.36f, 0.045f * hs, 0.052f * hs, -0.010f, id.hairRgb),
        ),
        segments = 14,
      )
      // Nose bridge & brow contour
      addTaperedSegment(0f, 0.18f * hs, 0.24f * hs, 0.132f * hs, 0.018f, 0.022f, 0.010f, 0.014f, id.skinRgb, 6)
      // Eyes & pupils
      addBox(-0.044f * hs, 0.23f * hs, 0.122f * hs, 0.024f, 0.016f, 0.018f, 0x1A1E29)
      addBox(0.044f * hs, 0.23f * hs, 0.122f * hs, 0.024f, 0.016f, 0.018f, 0x1A1E29)
      when (id.hairStyle) {
        HairStyle.CROWN -> {
          addEllipsoid(0f, 0.29f * hs, -0.01f, 0.136f * hs, 0.105f * hs, 0.142f * hs, id.hairRgb, 6, 12)
          addTaperedSegment(0f, 0.34f * hs, 0.42f * hs, -0.02f, 0.09f, 0.09f, 0.04f, 0.04f, id.accentRgb, 10)
        }
        HairStyle.BOB -> {
          addEllipsoid(0f, 0.25f * hs, -0.02f, 0.142f * hs, 0.135f * hs, 0.148f * hs, id.hairRgb, 6, 12)
        }
        HairStyle.SWEPT -> {
          addEllipsoid(0f, 0.28f * hs, -0.03f, 0.134f * hs, 0.10f * hs, 0.16f * hs, id.hairRgb, 6, 12)
        }
        HairStyle.BRAIDS -> {
          addEllipsoid(0f, 0.28f * hs, -0.01f, 0.134f * hs, 0.10f * hs, 0.14f * hs, id.hairRgb, 6, 12)
          addTaperedSegment(-0.11f * hs, 0.02f, 0.24f * hs, -0.04f, 0.03f, 0.03f, 0.04f, 0.04f, id.hairRgb, 8)
          addTaperedSegment(0.11f * hs, 0.02f, 0.24f * hs, -0.04f, 0.03f, 0.03f, 0.04f, 0.04f, id.hairRgb, 8)
        }
      }
    }.build()

    val upperArm = MeshBuilder().apply {
      addLoftedProfile(
        listOf(
          LoftRing(-0.26f, 0.044f, 0.044f, 0f, id.primaryRgb),
          LoftRing(-0.13f, 0.056f, 0.054f, 0f, id.primaryRgb),
          LoftRing(0.00f, 0.066f, 0.064f, 0f, id.primaryRgb),
        ),
        segments = 10,
      )
    }.build()

    val forearm = MeshBuilder().apply {
      addLoftedProfile(
        listOf(
          LoftRing(-0.24f, 0.034f, 0.032f, 0f, id.skinRgb),
          LoftRing(-0.20f, 0.045f, 0.045f, 0f, id.accentRgb), // cuff
          LoftRing(-0.10f, 0.044f, 0.044f, 0f, id.primaryRgb),
          LoftRing(0.00f, 0.046f, 0.046f, 0f, id.primaryRgb),
        ),
        segments = 10,
      )
      addEllipsoid(0f, -0.265f, 0.01f, 0.038f, 0.048f, 0.030f, id.skinRgb, 5, 8)
    }.build()

    val thigh = MeshBuilder().apply {
      addLoftedProfile(
        listOf(
          LoftRing(-0.38f, 0.062f, 0.062f, 0f, id.secondaryRgb),
          LoftRing(-0.18f, 0.078f, 0.078f, 0f, id.secondaryRgb),
          LoftRing(0.00f, 0.088f, 0.085f, 0f, id.secondaryRgb),
        ),
        segments = 10,
      )
    }.build()

    val shinAndFoot = MeshBuilder().apply {
      addLoftedProfile(
        listOf(
          LoftRing(-0.38f, 0.046f, 0.046f, 0f, 0x26201E),
          LoftRing(-0.26f, 0.056f, 0.056f, 0f, 0x2E2623), // boot cuff
          LoftRing(-0.12f, 0.058f, 0.058f, 0f, id.secondaryRgb),
          LoftRing(0.00f, 0.064f, 0.064f, 0f, id.secondaryRgb),
        ),
        segments = 10,
      )
      addBox(0f, -0.41f, 0.045f, 0.082f, 0.062f, 0.165f, 0x26201E)
    }.build()

    // Multi-panel draped cloak with gold hem
    val cape = MeshBuilder().apply {
      addBox(0f, -0.28f, -0.02f, 0.36f * sw, 0.56f, 0.025f, id.secondaryRgb)
      addBox(0f, -0.60f, -0.03f, 0.42f * sw, 0.12f, 0.028f, id.accentRgb)
    }.build()

    return HumanoidMeshBundle(torso, head, upperArm, forearm, thigh, shinAndFoot, cape)
  }

  fun buildHingedDoorMesh(width: Float = 1.15f, height: Float = 2.1f): MeshData {
    return MeshBuilder().apply {
      addBox(width * 0.5f, height * 0.5f, 0f, width, height, 0.10f, 0x6D4529)
      addBox(width * 0.5f, height * 0.5f, 0.055f, width * 0.78f, height * 0.82f, 0.02f, 0x8B5A38)
      addBox(width * 0.84f, height * 0.48f, 0.09f, 0.12f, 0.18f, 0.06f, 0xE5B84B)
      addBox(width * 0.84f, height * 0.48f, -0.09f, 0.12f, 0.18f, 0.06f, 0xE5B84B)
    }.build()
  }

  fun buildChairMesh(woodRgb: Int = 0x7A4E2D, cushionRgb: Int = 0x9C3542): MeshData {
    return MeshBuilder().apply {
      addBox(-0.22f, 0.22f, -0.22f, 0.07f, 0.44f, 0.07f, woodRgb)
      addBox(0.22f, 0.22f, -0.22f, 0.07f, 0.44f, 0.07f, woodRgb)
      addBox(-0.22f, 0.22f, 0.22f, 0.07f, 0.44f, 0.07f, woodRgb)
      addBox(0.22f, 0.22f, 0.22f, 0.07f, 0.44f, 0.07f, woodRgb)
      addBox(0f, 0.43f, 0f, 0.56f, 0.06f, 0.56f, woodRgb)
      addBox(0f, 0.475f, 0f, 0.48f, 0.04f, 0.48f, cushionRgb)
      addBox(-0.22f, 0.78f, -0.23f, 0.07f, 0.68f, 0.07f, woodRgb)
      addBox(0.22f, 0.78f, -0.23f, 0.07f, 0.68f, 0.07f, woodRgb)
      addBox(0f, 0.92f, -0.23f, 0.48f, 0.28f, 0.06f, woodRgb)
      addBox(0f, 0.92f, -0.20f, 0.34f, 0.16f, 0.03f, 0xE5B84B)
    }.build()
  }

  fun buildBuildingShellMesh(width: Float = 4.6f, height: Float = 2.9f, depth: Float = 4.2f, wallRgb: Int, roofRgb: Int): MeshData {
    return MeshBuilder().apply {
      val hw = width * 0.5f; val hd = depth * 0.5f
      addBox(0f, 0.04f, 0f, width + 0.3f, 0.08f, depth + 0.3f, 0x475066)
      addBox(0f, height * 0.5f, -hd, width, height, 0.22f, wallRgb)
      addBox(-hw, height * 0.5f, 0f, 0.22f, height, depth, wallRgb)
      addBox(hw, height * 0.5f, 0f, 0.22f, height, depth, wallRgb)
      val sideW = (width - 1.25f) * 0.5f
      addBox(-hw + sideW * 0.5f, height * 0.5f, hd, sideW, height, 0.22f, wallRgb)
      addBox(hw - sideW * 0.5f, height * 0.5f, hd, sideW, height, 0.22f, wallRgb)
      addBox(0f, 2.52f, hd, 1.30f, height - 2.12f, 0.24f, 0x3D465C)
      addBox(-hw - 0.04f, 1.55f, 0f, 0.10f, 0.75f, 0.85f, 0xF5CB69)
      addBox(hw + 0.04f, 1.55f, 0f, 0.10f, 0.75f, 0.85f, 0xF5CB69)
      // Interior hearth table
      addBox(0f, 0.42f, -0.9f, 1.1f, 0.08f, 0.7f, 0x6D4529)
      addBox(-0.42f, 0.21f, -0.9f, 0.08f, 0.42f, 0.55f, 0x56351E)
      addBox(0.42f, 0.21f, -0.9f, 0.08f, 0.42f, 0.55f, 0x56351E)
      addPitchedRoof(0f, height, 0f, width + 0.6f, 1.45f, depth + 0.6f, roofRgb)
    }.build()
  }

  fun buildLanternPostMesh(lit: Boolean): MeshData {
    return MeshBuilder().apply {
      addTaperedSegment(0f, 0f, 2.2f, 0f, 0.08f, 0.08f, 0.05f, 0.05f, 0x2F374A, 8)
      addBox(0f, 2.22f, 0.16f, 0.10f, 0.08f, 0.36f, 0x2F374A)
      addBox(0f, 2.02f, 0.30f, 0.24f, 0.30f, 0.24f, if (lit) 0xFFE07D else 0x56617A)
    }.build()
  }

  fun buildObeliskMesh(): MeshData {
    return MeshBuilder().apply {
      addBox(0f, 0.22f, 0f, 1.4f, 0.44f, 1.4f, 0x303A52)
      addTaperedSegment(0f, 0.44f, 3.1f, 0f, 0.46f, 0.46f, 0.16f, 0.16f, 0x1E2942, 4)
      addEllipsoid(0f, 3.45f, 0f, 0.26f, 0.26f, 0.26f, 0x4FD1C5, 6, 10)
    }.build()
  }

  fun buildTreeMesh(foliageRgb: Int = 0x2D6B59): MeshData {
    return MeshBuilder().apply {
      addTaperedSegment(0f, 0f, 1.9f, 0f, 0.20f, 0.20f, 0.11f, 0.11f, 0x5D3E28, 8)
      addEllipsoid(0f, 2.4f, 0f, 1.05f, 0.95f, 1.05f, foliageRgb, 6, 10)
      addEllipsoid(0.45f, 2.95f, 0.25f, 0.72f, 0.68f, 0.72f, foliageRgb, 5, 8)
      addEllipsoid(-0.42f, 2.85f, -0.22f, 0.68f, 0.62f, 0.68f, foliageRgb, 5, 8)
    }.build()
  }

  fun buildSwarmMoteMesh(rgb: Int): MeshData {
    return MeshBuilder().apply {
      addEllipsoid(0f, 0f, 0f, 0.14f, 0.14f, 0.14f, rgb, 4, 6)
    }.build()
  }

  fun buildTerrainChunk(
    chunkX: Int,
    chunkZ: Int,
    chunkSize: Float = 16f,
    gridDivs: Int = 8,
  ): MeshData {
    val mb = MeshBuilder()
    val step = chunkSize / gridDivs
    val startX = chunkX * chunkSize - chunkSize * 0.5f
    val startZ = chunkZ * chunkSize - chunkSize * 0.5f

    val verts = Array(gridDivs + 1) { ShortArray(gridDivs + 1) }
    for (iz in 0..gridDivs) {
      for (ix in 0..gridDivs) {
        val wx = startX + ix * step
        val wz = startZ + iz * step
        val h = terrainHeightAt(wx, wz)
        val onCentralPlaza = (wx * wx + wz * wz) < 85f
        val rgb = when {
          onCentralPlaza -> 0x353E52
          h > 0.75f -> 0x3B4457 // Observatory ridge
          (kotlin.math.abs(chunkX) + kotlin.math.abs(chunkZ)) % 2 == 1 -> 0x203534 // Cedar glade
          else -> 0x1B2B2E
        }
        verts[iz][ix] = mb.addVertex(wx, h, wz, 0f, 1f, 0f, rgb)
      }
    }
    for (iz in 0 until gridDivs) {
      for (ix in 0 until gridDivs) {
        mb.addQuad(verts[iz][ix], verts[iz + 1][ix], verts[iz + 1][ix + 1], verts[iz][ix + 1])
      }
    }
    return mb.build()
  }

  fun terrainHeightAt(x: Float, z: Float): Float {
    val distSq = x * x + z * z
    val plazaBlend = ((distSq - 90f) / 110f).coerceIn(0f, 1f)
    val undulation = 0.75f * sin(x * 0.11f) * cos(z * 0.09f) + 0.35f * sin((x + z) * 0.19f)
    return undulation * plazaBlend
  }
}
