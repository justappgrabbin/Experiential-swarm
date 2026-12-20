package com.example

import android.os.Bundle
import com.example.swarm.ui.screens.LegacyMorphScreen
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoFixHigh
import androidx.compose.material.icons.filled.Biotech
import androidx.compose.material.icons.filled.DarkMode
import androidx.compose.material.icons.filled.Hub
import androidx.compose.material.icons.filled.LightMode
import androidx.compose.material.icons.filled.MenuBook
import androidx.compose.material.icons.filled.Shield
import androidx.compose.material.icons.outlined.AutoFixHigh
import androidx.compose.material.icons.outlined.Biotech
import androidx.compose.material.icons.outlined.Hub
import androidx.compose.material.icons.outlined.MenuBook
import androidx.compose.material.icons.outlined.Shield
import androidx.compose.material3.CenterAlignedTopAppBar
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.swarm.ui.SwarmViewModel
import com.example.swarm.ui.screens.HdcLabScreen
import com.example.swarm.ui.screens.IntegrityScreen
import com.example.swarm.ui.screens.KnowledgeScreen
import com.example.swarm.ui.screens.MorphogenesisScreen
import com.example.swarm.ui.screens.ObservatoryScreen
import com.example.ui.theme.MorphoSwarmTheme

enum class SwarmDestination(
    val route: String,
    val labelRes: Int,
    val selectedIcon: ImageVector,
    val unselectedIcon: ImageVector
) {
    OBSERVATORY("observatory", R.string.nav_observatory, Icons.Filled.Hub, Icons.Outlined.Hub),
    MORPHOGENESIS("morphogenesis", R.string.nav_morphogenesis, Icons.Filled.AutoFixHigh, Icons.Outlined.AutoFixHigh),
    KNOWLEDGE("knowledge", R.string.nav_knowledge, Icons.Filled.MenuBook, Icons.Outlined.MenuBook),
    HDC_LAB("hdc_lab", R.string.nav_lab, Icons.Filled.Biotech, Icons.Outlined.Biotech),
    LIVING("living", R.string.nav_living, Icons.Filled.Hub, Icons.Outlined.Hub),
    INTEGRITY("integrity", R.string.nav_integrity, Icons.Filled.Shield, Icons.Outlined.Shield)
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val systemDark = isSystemInDarkTheme()
            var darkTheme by rememberSaveable { mutableStateOf(true) }
            MorphoSwarmTheme(darkTheme = darkTheme) {
                MorphoSwarmApp(
                    darkTheme = darkTheme,
                    onToggleTheme = { darkTheme = !darkTheme }
                )
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun MorphoSwarmApp(
    darkTheme: Boolean,
    onToggleTheme: () -> Unit,
    viewModel: SwarmViewModel = viewModel()
) {
    var currentTab by rememberSaveable { mutableStateOf(SwarmDestination.OBSERVATORY) }

    val uiState by viewModel.uiState.collectAsStateWithLifecycle()
    val units by viewModel.units.collectAsStateWithLifecycle()
    val knowledge by viewModel.knowledge.collectAsStateWithLifecycle()
    val experiments by viewModel.experiments.collectAsStateWithLifecycle()
    val descendants by viewModel.descendants.collectAsStateWithLifecycle()
    val cycleEvents by viewModel.cycleEvents.collectAsStateWithLifecycle()
    val snapshots by viewModel.snapshots.collectAsStateWithLifecycle()

    if (currentTab != SwarmDestination.OBSERVATORY) {
        BackHandler { currentTab = SwarmDestination.OBSERVATORY }
    }

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val useRail = maxWidth >= 700.dp

        Scaffold(
            contentWindowInsets = WindowInsets.safeDrawing,
            topBar = {
                CenterAlignedTopAppBar(
                    title = {
                        Text(
                            text = stringResource(R.string.app_name),
                            style = MaterialTheme.typography.titleLarge
                        )
                    },
                    actions = {
                        IconButton(
                            onClick = onToggleTheme,
                            modifier = Modifier.testTag("theme_toggle_button")
                        ) {
                            Icon(
                                imageVector = if (darkTheme) Icons.Filled.LightMode else Icons.Filled.DarkMode,
                                contentDescription = if (darkTheme) "Switch to light theme" else "Switch to dark theme"
                            )
                        }
                    },
                    colors = TopAppBarDefaults.centerAlignedTopAppBarColors(
                        containerColor = MaterialTheme.colorScheme.background
                    )
                )
            },
            bottomBar = {
                if (!useRail) {
                    NavigationBar {
                        SwarmDestination.entries.forEach { dest ->
                            val selected = currentTab == dest
                            NavigationBarItem(
                                selected = selected,
                                onClick = { currentTab = dest },
                                icon = {
                                    Icon(
                                        imageVector = if (selected) dest.selectedIcon else dest.unselectedIcon,
                                        contentDescription = stringResource(dest.labelRes)
                                    )
                                },
                                label = {
                                    Text(
                                        text = stringResource(dest.labelRes),
                                        style = MaterialTheme.typography.labelSmall,
                                        maxLines = 1
                                    )
                                },
                                modifier = Modifier.testTag("nav_${dest.route}")
                            )
                        }
                    }
                }
            }
        ) { innerPadding ->
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding)
            ) {
                if (useRail) {
                    NavigationRail {
                        SwarmDestination.entries.forEach { dest ->
                            val selected = currentTab == dest
                            NavigationRailItem(
                                selected = selected,
                                onClick = { currentTab = dest },
                                icon = {
                                    Icon(
                                        imageVector = if (selected) dest.selectedIcon else dest.unselectedIcon,
                                        contentDescription = stringResource(dest.labelRes)
                                    )
                                },
                                label = { Text(stringResource(dest.labelRes)) },
                                modifier = Modifier.testTag("nav_${dest.route}")
                            )
                        }
                    }
                }

                Box(modifier = Modifier.weight(1f).fillMaxSize()) {
                    when (currentTab) {
                        SwarmDestination.OBSERVATORY -> ObservatoryScreen(
                            uiState = uiState,
                            units = units,
                            knowledgeCount = knowledge.size,
                            descendantCount = descendants.size,
                            onStepCycle = viewModel::stepCycle,
                            onToggleAutoLoop = viewModel::toggleAutonomousLoop,
                            onSelectUnit = viewModel::selectUnit,
                            onReplicateUnit = viewModel::replicateSelectedUnit
                        )

                        SwarmDestination.MORPHOGENESIS -> MorphogenesisScreen(
                            uiState = uiState,
                            descendants = descendants,
                            onSelectSpec = viewModel::analyzeTargetArchitecture,
                            onAnalyzeCustomSpec = viewModel::analyzeCustomArchitecture,
                            onInstantiateDescendant = viewModel::instantiateDescendantFromAnalysis,
                            onOpenDescendant = viewModel::openDescendantRunner,
                            onCloseDescendant = viewModel::closeDescendantRunner,
                            onExecuteDescendant = viewModel::executeActiveDescendant,
                            onDeleteDescendant = viewModel::removeDescendant
                        )

                        SwarmDestination.KNOWLEDGE -> KnowledgeScreen(
                            uiState = uiState,
                            knowledge = knowledge,
                            onUpdateQuery = viewModel::updateRagQuery,
                            onFetchArxiv = viewModel::acquireFromArxiv,
                            onFetchGitHub = viewModel::acquireFromGitHub,
                            onIngestLocalText = viewModel::ingestLocalText,
                            onRunAnalogy = viewModel::runVsaAnalogy,
                            onProbeEquation = viewModel::probeEquation
                        )

                        SwarmDestination.HDC_LAB -> HdcLabScreen(
                            uiState = uiState,
                            onComputeHdc = viewModel::computeHdcOperation
                        )

                        SwarmDestination.LIVING -> LegacyMorphScreen(onIngest = viewModel::ingestLocalText)

                        SwarmDestination.INTEGRITY -> IntegrityScreen(
                            uiState = uiState,
                            experiments = experiments,
                            cycleEvents = cycleEvents,
                            snapshots = snapshots,
                            onUpdateBounds = viewModel::updateBounds,
                            onCreateSnapshot = viewModel::createSnapshot,
                            onRollback = viewModel::rollbackToSnapshot,
                            onRunSelfTests = viewModel::runSelfTests
                        )
                    }
                }
            }
        }
    }
}
