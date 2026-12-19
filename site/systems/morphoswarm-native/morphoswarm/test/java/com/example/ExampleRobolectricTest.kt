package com.example

import android.content.Context
import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import com.example.swarm.data.SwarmDatabase
import com.example.swarm.data.SwarmRepository
import com.example.swarm.swarm.AuthorizationBounds
import com.example.swarm.swarm.SwarmEngine
import com.example.swarm.swarm.TargetArchitectureSpec
import kotlinx.coroutines.runBlocking
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class ExampleRobolectricTest {

    private lateinit var db: SwarmDatabase
    private lateinit var repository: SwarmRepository
    private lateinit var engine: SwarmEngine

    @Before
    fun setup() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        db = Room.inMemoryDatabaseBuilder(context, SwarmDatabase::class.java)
            .allowMainThreadQueries()
            .build()
        repository = SwarmRepository(db.swarmDao())
        engine = SwarmEngine(repository)
    }

    @After
    fun teardown() {
        db.close()
    }

    @Test
    fun `app name matches MorphoSwarm`() {
        val context = ApplicationProvider.getApplicationContext<Context>()
        assertEquals("MorphoSwarm", context.getString(R.string.app_name))
    }

    @Test
    fun `swarm bootstraps runs scientific cycle morphs and instantiates independent descendant`() = runBlocking {
        val units = engine.bootstrap()
        assertTrue(units.size >= 6)

        val seededKnowledge = repository.ensureSeededKnowledge()
        assertTrue(seededKnowledge.isNotEmpty())

        val afterCycle = engine.executeScientificCycle(
            units = units,
            knowledge = emptyList(),
            bounds = AuthorizationBounds(),
            advanceFullCycle = true
        )
        assertTrue(afterCycle.isNotEmpty())
        assertEquals(1, engine.cycleCounter)

        val spec = TargetArchitectureSpec.presets().first()
        val analysis = engine.morphForArchitecture(spec)
        assertTrue(analysis.invariantsPassed)
        assertTrue(analysis.morphedMse <= analysis.baselineMse)

        val descendant = engine.instantiateDescendant(analysis, afterCycle.first())
        val runReport = engine.runDescendantIndependently(descendant)
        assertTrue(runReport.invariantsPassed)
        assertTrue(runReport.outputSignal.isNotEmpty())

        val suite = engine.runVerificationSuite(listOf(descendant))
        assertTrue(suite.allPassed)
    }
}
