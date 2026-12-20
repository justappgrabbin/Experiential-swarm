package com.example.swarm.data

import android.content.Context
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import kotlinx.coroutines.flow.Flow

@Entity(tableName = "knowledge_artifacts")
data class KnowledgeArtifactEntity(
    @PrimaryKey val id: String,
    val title: String,
    val sourceType: String,
    val sourceRef: String,
    val domain: String,
    val summary: String,
    val equationsJoined: String,
    val primitivesJoined: String,
    val relationsJoined: String,
    val hypervectorHex: String,
    val validationStatus: String,
    val validationScore: Double,
    val validationNotes: String,
    val createdAt: Long = System.currentTimeMillis()
)

@Entity(tableName = "swarm_units")
data class SwarmUnitEntity(
    @PrimaryKey val id: String,
    val ontologicalAddress: String,
    val label: String,
    val role: String,
    val generation: Int,
    val energy: Double,
    val fitness: Double,
    val localMemoryHex: String,
    val primitivesJoined: String,
    val relationshipsJson: String,
    val cyclesCompleted: Int,
    val reproductionsCount: Int,
    val posX: Float,
    val posY: Float
)

@Entity(tableName = "experiment_records")
data class ExperimentRecordEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val cycleNumber: Int,
    val stage: String,
    val hypothesis: String,
    val primitiveChain: String,
    val mseBefore: Double,
    val mseAfter: Double,
    val passed: Boolean,
    val failureLesson: String,
    val cpuMicros: Long,
    val hypervectorHex: String,
    val timestamp: Long = System.currentTimeMillis()
)

@Entity(tableName = "descendants")
data class DescendantEntity(
    @PrimaryKey val id: String,
    val name: String,
    val parentUnitId: String,
    val targetArchitecture: String,
    val domain: String,
    val serializedGraphJson: String,
    val inheritedVectorHex: String,
    val generation: Int,
    val fitness: Double,
    val mseScore: Double,
    val cyclesRun: Int,
    val resourceBytes: Int,
    val verifiedIndependent: Boolean,
    val createdAt: Long = System.currentTimeMillis()
)

@Entity(tableName = "cycle_events")
data class CycleEventEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val cycleNumber: Int,
    val stage: String,
    val summary: String,
    val detail: String,
    val isFailure: Boolean,
    val timestamp: Long = System.currentTimeMillis()
)

@Entity(tableName = "snapshots")
data class SnapshotEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val label: String,
    val cycleNumber: Int,
    val unitCount: Int,
    val knowledgeCount: Int,
    val descendantCount: Int,
    val unitsPayloadJson: String,
    val createdAt: Long = System.currentTimeMillis()
)

@Dao
interface SwarmDao {
    @Query("SELECT * FROM knowledge_artifacts ORDER BY createdAt DESC")
    fun observeKnowledge(): Flow<List<KnowledgeArtifactEntity>>

    @Query("SELECT * FROM knowledge_artifacts")
    suspend fun getAllKnowledgeOnce(): List<KnowledgeArtifactEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertKnowledge(items: List<KnowledgeArtifactEntity>)

    @Query("SELECT * FROM swarm_units ORDER BY generation ASC, id ASC")
    fun observeUnits(): Flow<List<SwarmUnitEntity>>

    @Query("SELECT * FROM swarm_units")
    suspend fun getAllUnitsOnce(): List<SwarmUnitEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertUnits(units: List<SwarmUnitEntity>)

    @Query("DELETE FROM swarm_units")
    suspend fun clearUnits()

    @Query("SELECT * FROM experiment_records ORDER BY id DESC LIMIT 120")
    fun observeExperiments(): Flow<List<ExperimentRecordEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertExperiment(record: ExperimentRecordEntity)

    @Query("SELECT * FROM descendants ORDER BY createdAt DESC")
    fun observeDescendants(): Flow<List<DescendantEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertDescendant(descendant: DescendantEntity)

    @Query("DELETE FROM descendants WHERE id = :id")
    suspend fun deleteDescendant(id: String)

    @Query("SELECT * FROM cycle_events ORDER BY id DESC LIMIT 150")
    fun observeCycleEvents(): Flow<List<CycleEventEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertCycleEvent(event: CycleEventEntity)

    @Query("SELECT * FROM snapshots ORDER BY id DESC LIMIT 20")
    fun observeSnapshots(): Flow<List<SnapshotEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertSnapshot(snapshot: SnapshotEntity)
}

@Database(
    entities = [
        KnowledgeArtifactEntity::class,
        SwarmUnitEntity::class,
        ExperimentRecordEntity::class,
        DescendantEntity::class,
        CycleEventEntity::class,
        SnapshotEntity::class
    ],
    version = 1,
    exportSchema = false
)
abstract class SwarmDatabase : RoomDatabase() {
    abstract fun swarmDao(): SwarmDao

    companion object {
        @Volatile
        private var INSTANCE: SwarmDatabase? = null

        fun getInstance(context: Context): SwarmDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    SwarmDatabase::class.java,
                    "morphoswarm_substrate.db"
                ).build().also { INSTANCE = it }
            }
        }
    }
}
