package com.example.core.world

import com.example.core.ontology.HumanDesignChart
import com.example.core.ontology.HumanDesignEngine
import com.example.core.ontology.OntologicalAddress
import com.example.core.ontology.OntologicalPillar
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.roundToInt
import kotlin.math.sin
import kotlin.random.Random

enum class WeatherMode(val label: String, val skyTopRgb: Int, val skyBottomRgb: Int) {
  CLEAR_TWILIGHT("Astral Twilight", 0x0B1021, 0x1D2947),
  GOLDEN_DAWN("Amber Dawn", 0x241B35, 0x7A4B3A),
  ETHER_RAIN("Ether Mist & Rain", 0x0F1C26, 0x233F4A),
  STARLIGHT_NIGHT("Observatory Midnight", 0x060912, 0x121B33),
}

enum class PropKind {
  HINGED_DOOR,
  SITTABLE_CHAIR,
  LANTERN_POST,
  ASTROLABE_OBELISK,
}

data class WorldBuilding(
  val id: String,
  val name: String,
  val x: Float,
  val z: Float,
  val yawDeg: Float,
  val width: Float,
  val depth: Float,
  val wallRgb: Int,
  val roofRgb: Int,
  val address: OntologicalAddress,
)

data class InteractiveProp(
  val id: String,
  val label: String,
  val kind: PropKind,
  val x: Float,
  val y: Float,
  val z: Float,
  val yawDeg: Float,
  val isOpen: Boolean = false,
  val doorAngleDeg: Float = 0f,
  val targetDoorAngleDeg: Float = 0f,
  val isLit: Boolean = true,
  val occupiedById: String? = null,
  val address: OntologicalAddress,
)

data class WorldTree(
  val id: String,
  val x: Float,
  val y: Float,
  val z: Float,
  val scale: Float,
  val foliageRgb: Int,
)

data class WorldCharacter(
  val id: String,
  val name: String,
  val role: String,
  val isPlayer: Boolean,
  val isRival: Boolean = false,
  val x: Float,
  val y: Float,
  val z: Float,
  val yawDeg: Float,
  val speed: Float,
  val actionTag: String,
  val actionTimer: Float,
  val seatedChairId: String? = null,
  val homeX: Float,
  val homeZ: Float,
  val affinity: Float = 0.5f,
  val poiseMomentum: Float = 1.0f,
  val chart: HumanDesignChart,
  val visual: VisualIdentity,
  val lastLine: String = "",
)

data class WorldChunkKey(val cx: Int, val cz: Int)

data class WorldState(
  val universeTitle: String,
  val seed: Long,
  val weather: WeatherMode,
  val buildings: List<WorldBuilding>,
  val props: List<InteractiveProp>,
  val trees: List<WorldTree>,
  val characters: List<WorldCharacter>,
  val activeChunkKeys: Set<WorldChunkKey>,
  val generatedChunks: Set<WorldChunkKey>,
  val simTimeSec: Float = 0f,
  val pathConnected: Boolean = true,
  val locationNames: List<String>,
) {
  val player: WorldCharacter get() = characters.first { it.isPlayer }
}

/**
 * Unbounded procedural world generator & incremental chunk streamer.
 * Generates new districts, buildings, doors, chairs, trees, and rival/NPC encounters
 * on-the-fly as the player explores any WorldChunkKey(cx, cz).
 */
object WorldGenerator {

  private const val CHUNK_SIZE = 16f

  fun generateWorld(
    seed: Long,
    universeTitle: String,
    characterSeeds: List<Triple<String, String, HumanDesignChart>>,
    inspirationPalette: List<Int>,
    weather: WeatherMode,
  ): WorldState {
    val buildings = mutableListOf<WorldBuilding>()
    val props = mutableListOf<InteractiveProp>()
    val trees = mutableListOf<WorldTree>()

    // Origin Meridian Plaza (Chunk 0,0)
    val originBuildings = listOf(
      WorldBuilding(
        id = "bld_observatory",
        name = "Astrolabe Lodge",
        x = -5.8f, z = -4.2f, yawDeg = 22f, width = 4.6f, depth = 4.2f,
        wallRgb = 0x3C465E, roofRgb = 0x7A313D,
        address = OntologicalAddress.addressEntity(seed + 1, "bld_observatory", OntologicalPillar.BEING, "Astrolabe Lodge", "Sanctuary", "WestPlaza", "Epoch0", "ObservatoryHearth"),
      ),
      WorldBuilding(
        id = "bld_archive",
        name = "Chronicle Pavilion",
        x = 6.2f, z = -3.8f, yawDeg = -25f, width = 4.4f, depth = 4.0f,
        wallRgb = 0x4A433B, roofRgb = 0x265952,
        address = OntologicalAddress.addressEntity(seed + 2, "bld_archive", OntologicalPillar.BEING, "Chronicle Pavilion", "Library", "EastPlaza", "Epoch0", "MemoryVault"),
      ),
    )
    buildings.addAll(originBuildings)
    originBuildings.forEachIndexed { idx, b ->
      props.addAll(buildDoorAndChairForBuilding(seed + 10 + idx * 10, b))
    }

    listOf(Triple(-2.0f, 1.4f, 135f), Triple(2.0f, 1.4f, -135f), Triple(0f, 3.1f, 180f)).forEachIndexed { idx, (cx, cz, yaw) ->
      props += InteractiveProp(
        id = "chair_plaza_$idx",
        label = "Courtyard Chair ${idx + 1}",
        kind = PropKind.SITTABLE_CHAIR,
        x = cx, y = 0f, z = cz, yawDeg = yaw,
        address = OntologicalAddress.addressEntity(seed + 30 + idx, "chair_plaza_$idx", OntologicalPillar.EVOLUTION, "Courtyard Chair ${idx + 1}", "CarvedSeat", "MeridianPlaza", "Static", "CouncilSeat"),
      )
    }

    props += InteractiveProp(
      id = "obelisk_central",
      label = "Meridian Astrolabe Obelisk",
      kind = PropKind.ASTROLABE_OBELISK,
      x = 0f, y = 0f, z = -6.0f, yawDeg = 0f,
      address = OntologicalAddress.addressEntity(seed + 50, "obelisk_central", OntologicalPillar.DESIGN, "Meridian Obelisk", "OntologicalBeacon", "PlazaNorth", "TransitNow", "AxisMundi"),
    )

    listOf(Pair(-2.8f, -1.6f), Pair(2.8f, -1.6f), Pair(-3.2f, 4.4f), Pair(3.2f, 4.4f)).forEachIndexed { idx, (lx, lz) ->
      props += InteractiveProp(
        id = "lantern_$idx",
        label = "Brass Lantern ${idx + 1}",
        kind = PropKind.LANTERN_POST,
        x = lx, y = ProceduralMeshBuilder.terrainHeightAt(lx, lz), z = lz,
        yawDeg = if (lx < 0) 90f else -90f, isLit = true,
        address = OntologicalAddress.addressEntity(seed + 60 + idx, "lantern_$idx", OntologicalPillar.BEING, "Brass Lantern", "LightSource", "Plaza", "Dusk", "Visibility"),
      )
    }

    val spawnCoords = listOf(
      Triple(0f, 5.2f, 180f),
      Triple(-1.9f, -0.5f, 25f),
      Triple(2.3f, 0.2f, -35f),
      Triple(3.5f, -5.5f, 160f),
    )
    val chars = characterSeeds.mapIndexed { idx, (name, role, chart) ->
      val (sx, sz, syaw) = spawnCoords.getOrElse(idx) { Triple(idx * 1.5f, 3f, 0f) }
      val visual = TzolskinVisualEncoder.encode("char_$idx", chart, chart.primaryAddress, inspirationPalette)
      WorldCharacter(
        id = "char_$idx",
        name = name,
        role = role,
        isPlayer = idx == 0,
        isRival = role.contains("Rival", true) || role.contains("Challenger", true),
        x = sx, y = ProceduralMeshBuilder.terrainHeightAt(sx, sz), z = sz,
        yawDeg = syaw, speed = 0f, actionTag = "idle", actionTimer = 0f,
        homeX = sx, homeZ = sz, affinity = 0.55f,
        chart = chart, visual = visual,
      )
    }.toMutableList()

    // Stream initial 3x3 chunk neighborhood around origin
    val activeChunks = streamChunkKeysAround(0f, 0f)
    val generated = mutableSetOf(WorldChunkKey(0, 0))
    for (ck in activeChunks) {
      if (ck !in generated) {
        populateOuterChunk(seed, ck, buildings, props, trees, chars, inspirationPalette)
        generated.add(ck)
      }
    }

    val connected = verifyPathConnected(chars.first().x, chars.first().z, 0f, -4.8f, buildings)

    return WorldState(
      universeTitle = universeTitle,
      seed = seed,
      weather = weather,
      buildings = buildings,
      props = props,
      trees = trees,
      characters = chars,
      activeChunkKeys = activeChunks,
      generatedChunks = generated,
      pathConnected = connected,
      locationNames = listOf("Meridian Plaza") + buildings.map { it.name }.distinct().take(6),
    )
  }

  private fun buildDoorAndChairForBuilding(baseSeed: Long, b: WorldBuilding): List<InteractiveProp> {
    val rad = b.yawDeg * PI.toFloat() / 180f
    val sinY = sin(rad); val cosY = cos(rad)
    val wx = b.x + (-0.575f) * cosY + (b.depth * 0.5f) * sinY
    val wz = b.z - (-0.575f) * sinY + (b.depth * 0.5f) * cosY
    val door = InteractiveProp(
      id = "door_${b.id}",
      label = "${b.name} Door",
      kind = PropKind.HINGED_DOOR,
      x = wx, y = ProceduralMeshBuilder.terrainHeightAt(b.x, b.z), z = wz,
      yawDeg = b.yawDeg,
      address = OntologicalAddress.addressEntity(baseSeed + 1, "door_${b.id}", OntologicalPillar.MOVEMENT, "${b.name} Door", "HingedPortal", b.name, "Static", "ThresholdControl"),
    )
    val cz = b.z + (-0.4f) * cosY
    val cx = b.x + (-0.4f) * sinY
    val chair = InteractiveProp(
      id = "chair_in_${b.id}",
      label = "${b.name} Armchair",
      kind = PropKind.SITTABLE_CHAIR,
      x = cx, y = ProceduralMeshBuilder.terrainHeightAt(b.x, b.z) + 0.08f, z = cz,
      yawDeg = b.yawDeg,
      address = OntologicalAddress.addressEntity(baseSeed + 2, "chair_in_${b.id}", OntologicalPillar.EVOLUTION, "${b.name} Armchair", "CarvedSeat", b.name, "Static", "RestAnchor"),
    )
    return listOf(door, chair)
  }

  private fun populateOuterChunk(
    worldSeed: Long,
    ck: WorldChunkKey,
    buildings: MutableList<WorldBuilding>,
    props: MutableList<InteractiveProp>,
    trees: MutableList<WorldTree>,
    chars: MutableList<WorldCharacter>,
    palette: List<Int>,
  ) {
    val chunkSeed = worldSeed + ck.cx * 73856093L + ck.cz * 19349663L
    val rng = Random(chunkSeed)
    val centerX = ck.cx * CHUNK_SIZE
    val centerZ = ck.cz * CHUNK_SIZE

    // Add 3-5 trees per outer chunk
    val treeCount = 3 + rng.nextInt(3)
    for (i in 0 until treeCount) {
      val tx = centerX + (rng.nextFloat() - 0.5f) * 12f
      val tz = centerZ + (rng.nextFloat() - 0.5f) * 12f
      trees += WorldTree(
        id = "tree_${ck.cx}_${ck.cz}_$i",
        x = tx,
        y = ProceduralMeshBuilder.terrainHeightAt(tx, tz),
        z = tz,
        scale = 0.85f + rng.nextFloat() * 0.5f,
        foliageRgb = if ((ck.cx + ck.cz + i) % 2 == 0) 0x2A6656 else 0x3A7A58,
      )
    }

    // Deterministically spawn outpost cottage + hinged door + chair + lantern on alternating chunks
    if (abs(ck.cx + ck.cz) % 2 == 1) {
      val bx = centerX + (rng.nextFloat() - 0.5f) * 4f
      val bz = centerZ + (rng.nextFloat() - 0.5f) * 4f
      val districtNames = listOf("Windmill Outpost", "Lantern Gatehouse", "Cedar Watch", "Solstice Shrine", "Tidal Studio")
      val bName = "${districtNames[abs(ck.cx * 3 + ck.cz) % districtNames.size]} (${ck.cx},${ck.cz})"
      val bId = "bld_${ck.cx}_${ck.cz}"
      val b = WorldBuilding(
        id = bId,
        name = bName,
        x = bx, z = bz, yawDeg = (rng.nextInt(4) * 45f) - 45f,
        width = 4.2f, depth = 3.8f,
        wallRgb = if (ck.cx % 2 == 0) 0x454E66 else 0x54453B,
        roofRgb = if (ck.cz % 2 == 0) 0x6D3642 else 0x2A5E56,
        address = OntologicalAddress.addressEntity(chunkSeed, bId, OntologicalPillar.BEING, bName, "Outpost", "Chunk(${ck.cx},${ck.cz})", "Streamed", "FrontierAnchor"),
      )
      buildings += b
      props.addAll(buildDoorAndChairForBuilding(chunkSeed + 5, b))
      props += InteractiveProp(
        id = "lantern_${ck.cx}_${ck.cz}",
        label = "Outpost Lantern",
        kind = PropKind.LANTERN_POST,
        x = bx + 2.6f, y = ProceduralMeshBuilder.terrainHeightAt(bx + 2.6f, bz + 2.4f), z = bz + 2.4f,
        yawDeg = -90f, isLit = true,
        address = OntologicalAddress.addressEntity(chunkSeed + 9, "lantern_${ck.cx}_${ck.cz}", OntologicalPillar.BEING, "Outpost Lantern", "LightSource", bName, "Streamed", "Wayfinder"),
      )

      // Spawn a procedural challenger/wanderer in newly discovered chunks (capped at 12 active NPCs)
      if (chars.size < 12) {
        val npcId = "npc_${ck.cx}_${ck.cz}"
        val npcNames = listOf("Kestrel", "Bram", "Lyra", "Thane", "Corin", "Maren")
        val npcName = npcNames[abs(ck.cx * 5 + ck.cz * 3) % npcNames.size]
        val epoch = HumanDesignEngine.npcSeedToEpochDays(npcId + worldSeed)
        val npcChart = HumanDesignEngine.generateChart(npcId, npcName, "Wayfarer-Challenger", bName, epoch)
        val vis = TzolskinVisualEncoder.encode(npcId, npcChart, npcChart.primaryAddress, palette)
        val sx = bx + 3.2f; val sz = bz + 3.2f
        chars += WorldCharacter(
          id = npcId, name = npcName, role = "Chunk Rival", isPlayer = false, isRival = true,
          x = sx, y = ProceduralMeshBuilder.terrainHeightAt(sx, sz), z = sz,
          yawDeg = 180f, speed = 0f, actionTag = "idle", actionTimer = 0f,
          homeX = sx, homeZ = sz, chart = npcChart, visual = vis,
        )
      }
    }
  }

  fun streamChunkKeysAround(px: Float, pz: Float): Set<WorldChunkKey> {
    val cx = (px / CHUNK_SIZE).roundToInt()
    val cz = (pz / CHUNK_SIZE).roundToInt()
    val set = mutableSetOf<WorldChunkKey>()
    for (dz in -1..1) {
      for (dx in -1..1) {
        set.add(WorldChunkKey(cx + dx, cz + dz))
      }
    }
    return set
  }

  fun stepSimulation(
    state: WorldState,
    dt: Float,
    moveInputX: Float,
    moveInputZ: Float,
  ): WorldState {
    val clampedDt = dt.coerceIn(0.001f, 0.05f)
    val nextTime = state.simTimeSec + clampedDt

    val nextProps = state.props.map { prop ->
      if (prop.kind == PropKind.HINGED_DOOR) {
        val diff = prop.targetDoorAngleDeg - prop.doorAngleDeg
        val step = diff * (clampedDt * 6.5f).coerceAtMost(1f)
        prop.copy(doorAngleDeg = prop.doorAngleDeg + step)
      } else prop
    }.toMutableList()

    val nextBuildings = state.buildings.toMutableList()
    val nextTrees = state.trees.toMutableList()
    val nextChars = state.characters.mapIndexed { idx, ch ->
      if (ch.isPlayer) {
        stepPlayer(ch, moveInputX, moveInputZ, clampedDt, nextBuildings, nextProps)
      } else {
        stepNpcSteering(ch, idx, nextTime, clampedDt, nextBuildings, state.characters.first())
      }
    }.toMutableList()

    val player = nextChars.first()
    val activeChunks = streamChunkKeysAround(player.x, player.z)
    val generated = state.generatedChunks.toMutableSet()
    for (ck in activeChunks) {
      if (ck !in generated) {
        populateOuterChunk(state.seed, ck, nextBuildings, nextProps, nextTrees, nextChars, emptyList())
        generated.add(ck)
      }
    }

    return state.copy(
      buildings = nextBuildings,
      props = nextProps,
      trees = nextTrees,
      characters = nextChars,
      activeChunkKeys = activeChunks,
      generatedChunks = generated,
      simTimeSec = nextTime,
      locationNames = (listOf("Meridian Plaza") + nextBuildings.map { it.name }).distinct(),
    )
  }

  private fun stepPlayer(
    player: WorldCharacter,
    joyX: Float,
    joyZ: Float,
    dt: Float,
    buildings: List<WorldBuilding>,
    props: List<InteractiveProp>,
  ): WorldCharacter {
    val mag = hypot(joyX, joyZ)
    val nextTimer = (player.actionTimer - dt).coerceAtLeast(0f)

    if (mag > 0.08f) {
      val speed = (3.8f * player.chart.sacralMomentum.coerceIn(0.70f, 1.25f)) * mag.coerceAtMost(1f)
      val nx = player.x + (joyX / mag) * speed * dt
      val nz = player.z + (joyZ / mag) * speed * dt
      val (resolvedX, resolvedZ) = resolveBuildingCollisions(player.x, player.z, nx, nz, buildings, props)
      val yaw = atan2(joyX, joyZ) * 180f / PI.toFloat()
      val groundY = ProceduralMeshBuilder.terrainHeightAt(resolvedX, resolvedZ)
      return player.copy(
        x = resolvedX,
        y = groundY,
        z = resolvedZ,
        yawDeg = yaw,
        speed = speed,
        seatedChairId = null,
        actionTag = if (speed > 3.0f) "run" else "walk",
        actionTimer = 0f,
      )
    }

    if (player.seatedChairId != null) {
      val chair = props.find { it.id == player.seatedChairId }
      if (chair != null) {
        return player.copy(
          x = chair.x,
          y = chair.y,
          z = chair.z,
          yawDeg = chair.yawDeg,
          speed = 0f,
          actionTag = "sit_chair",
        )
      }
    }

    val tag = if (nextTimer > 0f) player.actionTag else "idle"
    return player.copy(
      speed = 0f,
      actionTag = tag,
      actionTimer = nextTimer,
      y = ProceduralMeshBuilder.terrainHeightAt(player.x, player.z),
    )
  }

  private fun stepNpcSteering(
    npc: WorldCharacter,
    index: Int,
    t: Float,
    dt: Float,
    buildings: List<WorldBuilding>,
    player: WorldCharacter,
  ): WorldCharacter {
    val timer = (npc.actionTimer - dt).coerceAtLeast(0f)
    if (npc.seatedChairId != null) {
      return npc.copy(actionTag = "sit_chair", speed = 0f, actionTimer = timer)
    }
    if (timer > 0f) {
      val yawToPlayer = atan2(player.x - npc.x, player.z - npc.z) * 180f / PI.toFloat()
      return npc.copy(yawDeg = yawToPlayer, speed = 0f, actionTimer = timer)
    }
    val orbitAngle = t * (0.28f + (index % 5) * 0.06f) + index * 2.1f
    val targetX = npc.homeX + cos(orbitAngle) * 1.4f
    val targetZ = npc.homeZ + sin(orbitAngle) * 1.4f
    val dx = targetX - npc.x
    val dz = targetZ - npc.z
    val dist = hypot(dx, dz)
    if (dist < 0.06f) return npc.copy(speed = 0f, actionTag = "idle")
    val stepSpeed = 0.85f
    val nx = npc.x + (dx / dist) * stepSpeed * dt
    val nz = npc.z + (dz / dist) * stepSpeed * dt
    val (rx, rz) = resolveBuildingCollisions(npc.x, npc.z, nx, nz, buildings, emptyList())
    val yaw = atan2(dx, dz) * 180f / PI.toFloat()
    return npc.copy(
      x = rx,
      y = ProceduralMeshBuilder.terrainHeightAt(rx, rz),
      z = rz,
      yawDeg = yaw,
      speed = stepSpeed,
      actionTag = "walk",
    )
  }

  private fun resolveBuildingCollisions(
    oldX: Float, oldZ: Float, newX: Float, newZ: Float,
    buildings: List<WorldBuilding>,
    props: List<InteractiveProp>,
  ): Pair<Float, Float> {
    var x = newX; var z = newZ
    for (b in buildings) {
      val rad = -b.yawDeg * PI.toFloat() / 180f
      val dx = x - b.x; val dz = z - b.z
      val lx = dx * cos(rad) - dz * sin(rad)
      val lz = dx * sin(rad) + dz * cos(rad)
      val hw = b.width * 0.5f + 0.3f
      val hd = b.depth * 0.5f + 0.3f
      if (abs(lx) < hw && abs(lz) < hd) {
        val door = props.find { it.id == "door_${b.id}" }
        val inDoorCorridor = abs(lx) < 0.55f && lz > hd - 1.1f && (door?.isOpen == true)
        if (!inDoorCorridor) {
          x = oldX
          z = oldZ
        }
      }
    }
    return x to z
  }

  fun verifyPathConnected(
    startX: Float,
    startZ: Float,
    goalX: Float,
    goalZ: Float,
    buildings: List<WorldBuilding>,
  ): Boolean {
    val minC = -14; val maxC = 14
    fun isBlocked(gx: Int, gz: Int): Boolean {
      val fx = gx.toFloat(); val fz = gz.toFloat()
      return buildings.any { b -> hypot(fx - b.x, fz - b.z) < 2.2f }
    }
    val sx = startX.roundToInt().coerceIn(minC, maxC)
    val sz = startZ.roundToInt().coerceIn(minC, maxC)
    val tx = goalX.roundToInt().coerceIn(minC, maxC)
    val tz = goalZ.roundToInt().coerceIn(minC, maxC)

    val visited = HashSet<Int>()
    val q = ArrayDeque<Pair<Int, Int>>()
    q.add(sx to sz)
    visited.add((sx + 32) * 100 + (sz + 32))
    val dirs = arrayOf(1 to 0, -1 to 0, 0 to 1, 0 to -1)
    while (q.isNotEmpty()) {
      val (cx, cz) = q.removeFirst()
      if (cx == tx && cz == tz) return true
      for ((dx, dz) in dirs) {
        val nx = cx + dx; val nz = cz + dz
        if (nx in minC..maxC && nz in minC..maxC && !isBlocked(nx, nz)) {
          val key = (nx + 32) * 100 + (nz + 32)
          if (visited.add(key)) q.add(nx to nz)
        }
      }
    }
    return false
  }
}
