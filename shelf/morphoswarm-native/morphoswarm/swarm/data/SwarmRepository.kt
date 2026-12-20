package com.example.swarm.data

import com.example.swarm.hdc.Hypervector
import com.example.swarm.knowledge.ExtractedKnowledge
import com.example.swarm.knowledge.KnowledgeSourceType
import com.example.swarm.knowledge.OfflineKnowledgeCorpus
import com.example.swarm.knowledge.ValidationStatus
import com.example.swarm.primitives.PrimitiveKind
import kotlinx.coroutines.flow.Flow
import org.json.JSONArray
import org.json.JSONObject

class SwarmRepository(private val dao: SwarmDao) {

    val knowledgeFlow: Flow<List<KnowledgeArtifactEntity>> = dao.observeKnowledge()
    val unitsFlow: Flow<List<SwarmUnitEntity>> = dao.observeUnits()
    val experimentsFlow: Flow<List<ExperimentRecordEntity>> = dao.observeExperiments()
    val descendantsFlow: Flow<List<DescendantEntity>> = dao.observeDescendants()
    val cycleEventsFlow: Flow<List<CycleEventEntity>> = dao.observeCycleEvents()
    val snapshotsFlow: Flow<List<SnapshotEntity>> = dao.observeSnapshots()

    suspend fun ensureSeededKnowledge(): List<KnowledgeArtifactEntity> {
        val existing = dao.getAllKnowledgeOnce()
        if (existing.isNotEmpty()) return existing
        val seeded = OfflineKnowledgeCorpus.seedArtifacts().map { it.toEntity() }
        dao.upsertKnowledge(seeded)
        return seeded
    }

    suspend fun saveKnowledge(items: List<ExtractedKnowledge>) {
        dao.upsertKnowledge(items.map { it.toEntity() })
    }

    suspend fun getUnitsOnce(): List<SwarmUnitEntity> = dao.getAllUnitsOnce()

    suspend fun saveUnits(units: List<SwarmUnitEntity>) {
        dao.upsertUnits(units)
    }

    suspend fun replaceUnits(units: List<SwarmUnitEntity>) {
        dao.clearUnits()
        dao.upsertUnits(units)
    }

    suspend fun logExperiment(record: ExperimentRecordEntity) {
        dao.insertExperiment(record)
    }

    suspend fun saveDescendant(descendant: DescendantEntity) {
        dao.upsertDescendant(descendant)
    }

    suspend fun deleteDescendant(id: String) {
        dao.deleteDescendant(id)
    }

    suspend fun logCycleEvent(event: CycleEventEntity) {
        dao.insertCycleEvent(event)
    }

    suspend fun saveSnapshot(
        label: String,
        cycleNumber: Int,
        units: List<SwarmUnitEntity>,
        knowledgeCount: Int,
        descendantCount: Int
    ) {
        val arr = JSONArray()
        for (u in units) {
            arr.put(
                JSONObject()
                    .put("id", u.id)
                    .put("ontologicalAddress", u.ontologicalAddress)
                    .put("label", u.label)
                    .put("role", u.role)
                    .put("generation", u.generation)
                    .put("energy", u.energy)
                    .put("fitness", u.fitness)
                    .put("localMemoryHex", u.localMemoryHex)
                    .put("primitivesJoined", u.primitivesJoined)
                    .put("relationshipsJson", u.relationshipsJson)
                    .put("cyclesCompleted", u.cyclesCompleted)
                    .put("reproductionsCount", u.reproductionsCount)
                    .put("posX", u.posX.toDouble())
                    .put("posY", u.posY.toDouble())
            )
        }
        dao.insertSnapshot(
            SnapshotEntity(
                label = label,
                cycleNumber = cycleNumber,
                unitCount = units.size,
                knowledgeCount = knowledgeCount,
                descendantCount = descendantCount,
                unitsPayloadJson = arr.toString()
            )
        )
    }

    suspend fun restoreUnitsFromSnapshot(snapshot: SnapshotEntity): List<SwarmUnitEntity> {
        val arr = JSONArray(snapshot.unitsPayloadJson)
        val restored = mutableListOf<SwarmUnitEntity>()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            restored.add(
                SwarmUnitEntity(
                    id = o.getString("id"),
                    ontologicalAddress = o.getString("ontologicalAddress"),
                    label = o.getString("label"),
                    role = o.getString("role"),
                    generation = o.getInt("generation"),
                    energy = o.getDouble("energy"),
                    fitness = o.getDouble("fitness"),
                    localMemoryHex = o.getString("localMemoryHex"),
                    primitivesJoined = o.getString("primitivesJoined"),
                    relationshipsJson = o.getString("relationshipsJson"),
                    cyclesCompleted = o.getInt("cyclesCompleted"),
                    reproductionsCount = o.getInt("reproductionsCount"),
                    posX = o.getDouble("posX").toFloat(),
                    posY = o.getDouble("posY").toFloat()
                )
            )
        }
        dao.clearUnits()
        dao.upsertUnits(restored)
        return restored
    }
}

fun ExtractedKnowledge.toEntity(): KnowledgeArtifactEntity = KnowledgeArtifactEntity(
    id = id,
    title = title,
    sourceType = sourceType.name,
    sourceRef = sourceRef,
    domain = domain,
    summary = summary,
    equationsJoined = equations.joinToString(" | "),
    primitivesJoined = mappedPrimitives.joinToString(",") { it.name },
    relationsJoined = causalRelations.joinToString(" | "),
    hypervectorHex = hypervector.toHex(),
    validationStatus = validationStatus.name,
    validationScore = validationScore,
    validationNotes = validationNotes
)

fun KnowledgeArtifactEntity.toDomain(): ExtractedKnowledge = ExtractedKnowledge(
    id = id,
    title = title,
    sourceType = runCatching { KnowledgeSourceType.valueOf(sourceType) }.getOrDefault(KnowledgeSourceType.OFFLINE_CORPUS),
    sourceRef = sourceRef,
    domain = domain,
    summary = summary,
    equations = equationsJoined.split(" | ").filter { it.isNotBlank() },
    mappedPrimitives = primitivesJoined.split(",")
        .mapNotNull { name -> runCatching { PrimitiveKind.valueOf(name.trim()) }.getOrNull() },
    causalRelations = relationsJoined.split(" | ").filter { it.isNotBlank() },
    hypervector = Hypervector.fromHex(hypervectorHex),
    validationStatus = runCatching { ValidationStatus.valueOf(validationStatus) }.getOrDefault(ValidationStatus.EXPERIMENTAL),
    validationScore = validationScore,
    validationNotes = validationNotes
)
