package com.example.swarm.ui.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AccountTree
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Bolt
import androidx.compose.material.icons.filled.Memory
import androidx.compose.material.icons.filled.Pause
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.SkipNext
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.swarm.swarm.CycleStage
import com.example.swarm.swarm.SwarmUnitState
import com.example.swarm.ui.SwarmUiState
import com.example.swarm.ui.components.HypervectorBitGrid
import com.example.swarm.ui.components.SparklineCanvas
import com.example.swarm.ui.components.StatusPill
import com.example.swarm.ui.components.SwarmTopologyCanvas
import com.example.swarm.ui.components.roleColor

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ObservatoryScreen(
    uiState: SwarmUiState,
    units: List<SwarmUnitState>,
    knowledgeCount: Int,
    descendantCount: Int,
    onStepCycle: () -> Unit,
    onToggleAutoLoop: () -> Unit,
    onSelectUnit: (String) -> Unit,
    onReplicateUnit: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val selectedUnit = units.find { it.id == uiState.selectedUnitId } ?: units.firstOrNull()

    Box(modifier = modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 820.dp),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // 1. Hero Substrate Header
            item {
                Card(
                    shape = MaterialTheme.shapes.large,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(168.dp)
                    ) {
                        Image(
                            painter = painterResource(id = R.drawable.img_swarm_substrate_1797546524636),
                            contentDescription = stringResource(R.string.hero_banner_desc),
                            contentScale = ContentScale.Crop,
                            modifier = Modifier.fillMaxSize()
                        )
                        Box(
                            modifier = Modifier
                                .fillMaxSize()
                                .background(
                                    Brush.verticalGradient(
                                        colors = listOf(
                                            Color.Black.copy(alpha = 0.25f),
                                            Color(0xFF070E17).copy(alpha = 0.92f)
                                        )
                                    )
                                )
                        )
                        Column(
                            modifier = Modifier
                                .fillMaxSize()
                                .padding(16.dp),
                            verticalArrangement = Arrangement.SpaceBetween
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                StatusPill(
                                    text = stringResource(R.string.offline_ready_badge),
                                    containerColor = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.9f),
                                    contentColor = MaterialTheme.colorScheme.onPrimaryContainer
                                )
                                StatusPill(
                                    text = "CYCLE #${uiState.cycleCount}",
                                    containerColor = MaterialTheme.colorScheme.secondaryContainer.copy(alpha = 0.9f),
                                    contentColor = MaterialTheme.colorScheme.onSecondaryContainer
                                )
                            }
                            Column {
                                Text(
                                    text = "MorphoSwarm Substrate",
                                    style = MaterialTheme.typography.headlineMedium,
                                    color = Color(0xFFE6F0FA)
                                )
                                Text(
                                    text = "${units.size} Decentralized Units · $knowledgeCount Knowledge Artifacts · $descendantCount Descendants",
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = Color(0xFFA7C0D8),
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                        }
                    }
                }
            }

            // 2. 13-Stage Autonomous Scientific Cycle Controls
            item {
                Card(
                    shape = MaterialTheme.shapes.medium,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerLow),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(
                                    text = "Autonomous Scientific Process",
                                    style = MaterialTheme.typography.titleLarge
                                )
                                Text(
                                    text = "${uiState.currentStage.label}: ${uiState.currentStage.verb}",
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = MaterialTheme.colorScheme.primary
                                )
                            }
                            StatusPill(
                                text = "${uiState.lastCpuMicros} µs",
                                containerColor = MaterialTheme.colorScheme.surfaceContainerHigh,
                                contentColor = MaterialTheme.colorScheme.onSurface
                            )
                        }

                        LazyRow(
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            items(CycleStage.entries) { stage ->
                                val active = stage == uiState.currentStage
                                Surface(
                                    color = if (active) MaterialTheme.colorScheme.primary
                                    else MaterialTheme.colorScheme.surfaceContainerHigh,
                                    contentColor = if (active) MaterialTheme.colorScheme.onPrimary
                                    else MaterialTheme.colorScheme.onSurfaceVariant,
                                    shape = MaterialTheme.shapes.extraSmall
                                ) {
                                    Text(
                                        text = stage.label,
                                        style = MaterialTheme.typography.labelSmall,
                                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 5.dp)
                                    )
                                }
                            }
                        }

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Button(
                                onClick = onStepCycle,
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("step_cycle_button")
                            ) {
                                Icon(
                                    imageVector = Icons.Filled.SkipNext,
                                    contentDescription = "Step scientific cycle",
                                    modifier = Modifier.size(18.dp)
                                )
                                Spacer(Modifier.width(6.dp))
                                Text(stringResource(R.string.action_run_cycle))
                            }

                            FilledTonalButton(
                                onClick = onToggleAutoLoop,
                                colors = if (uiState.isAutonomousRunning) {
                                    ButtonDefaults.filledTonalButtonColors(
                                        containerColor = MaterialTheme.colorScheme.secondaryContainer,
                                        contentColor = MaterialTheme.colorScheme.onSecondaryContainer
                                    )
                                } else {
                                    ButtonDefaults.filledTonalButtonColors()
                                },
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("toggle_autonomous_loop_button")
                            ) {
                                Icon(
                                    imageVector = if (uiState.isAutonomousRunning) Icons.Filled.Pause else Icons.Filled.PlayArrow,
                                    contentDescription = "Toggle autonomous loop",
                                    modifier = Modifier.size(18.dp)
                                )
                                Spacer(Modifier.width(6.dp))
                                Text(
                                    if (uiState.isAutonomousRunning) stringResource(R.string.action_stop_auto)
                                    else stringResource(R.string.action_toggle_auto)
                                )
                            }
                        }
                    }
                }
            }

            // 3. Interactive Decentralized Swarm Topology Canvas
            item {
                OutlinedCard(
                    shape = MaterialTheme.shapes.medium,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "Decentralized Swarm Topology",
                                style = MaterialTheme.typography.titleLarge
                            )
                            Text(
                                text = "Tap node to inspect",
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }

                        SwarmTopologyCanvas(
                            units = units,
                            selectedUnitId = selectedUnit?.id,
                            onSelectUnit = onSelectUnit,
                            modifier = Modifier
                                .clip(MaterialTheme.shapes.small)
                                .background(MaterialTheme.colorScheme.surfaceContainerLowest)
                                .testTag("swarm_topology_canvas")
                        )

                        // Quick Unit Selector Chips
                        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            items(units, key = { it.id }) { unit ->
                                val selected = unit.id == selectedUnit?.id
                                Surface(
                                    onClick = { onSelectUnit(unit.id) },
                                    color = if (selected) roleColor(unit.role).copy(alpha = 0.22f)
                                    else MaterialTheme.colorScheme.surfaceContainerHigh,
                                    contentColor = MaterialTheme.colorScheme.onSurface,
                                    shape = MaterialTheme.shapes.small,
                                    modifier = Modifier.testTag("unit_chip_${unit.id}")
                                ) {
                                    Row(
                                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp),
                                        verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                                    ) {
                                        Text(
                                            text = unit.label,
                                            style = MaterialTheme.typography.labelMedium,
                                            fontWeight = FontWeight.SemiBold
                                        )
                                        Text(
                                            text = "G${unit.generation}",
                                            style = MaterialTheme.typography.labelSmall,
                                            color = roleColor(unit.role)
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // 4. Selected Unit Ontological & Local Memory Inspector
            if (selectedUnit != null) {
                item {
                    Card(
                        shape = MaterialTheme.shapes.medium,
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = "${selectedUnit.label} · ${selectedUnit.role.title}",
                                        style = MaterialTheme.typography.titleMedium
                                    )
                                    Text(
                                        text = selectedUnit.ontologicalAddress,
                                        style = MaterialTheme.typography.bodySmall,
                                        color = MaterialTheme.colorScheme.primary
                                    )
                                    Text(
                                        text = "Hexagram #${selectedUnit.hexagramNumber} (${selectedUnit.hexagramName}) · Peer Inbox: ${selectedUnit.inboxCount}",
                                        style = MaterialTheme.typography.labelSmall,
                                        color = MaterialTheme.colorScheme.tertiary
                                    )
                                }
                                StatusPill(
                                    text = "FIT ${(selectedUnit.fitness * 100).toInt()}%",
                                    containerColor = MaterialTheme.colorScheme.secondaryContainer,
                                    contentColor = MaterialTheme.colorScheme.onSecondaryContainer
                                )
                            }

                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(12.dp)
                            ) {
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = "Energy ${(selectedUnit.energy * 100).toInt()}%",
                                        style = MaterialTheme.typography.labelSmall
                                    )
                                    Spacer(Modifier.height(4.dp))
                                    LinearProgressIndicator(
                                        progress = { selectedUnit.energy.toFloat() },
                                        modifier = Modifier.fillMaxWidth(),
                                        color = roleColor(selectedUnit.role)
                                    )
                                }
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = "Cycles ${selectedUnit.cyclesCompleted} · Spawns ${selectedUnit.reproductionsCount}",
                                        style = MaterialTheme.typography.labelSmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                            }

                            Text(
                                text = "Local 2048-bit VSA Memory Signature",
                                style = MaterialTheme.typography.labelMedium,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            HypervectorBitGrid(
                                hypervector = selectedUnit.localMemory,
                                accentColor = roleColor(selectedUnit.role)
                            )

                            FlowRow(
                                horizontalArrangement = Arrangement.spacedBy(6.dp),
                                verticalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                selectedUnit.primitives.forEach { p ->
                                    StatusPill(
                                        text = p.displayName,
                                        containerColor = MaterialTheme.colorScheme.surfaceContainerHigh,
                                        contentColor = MaterialTheme.colorScheme.onSurface
                                    )
                                }
                            }

                            FilledTonalButton(
                                onClick = { onReplicateUnit(selectedUnit.id) },
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .testTag("replicate_unit_button")
                            ) {
                                Icon(
                                    imageVector = Icons.Filled.AccountTree,
                                    contentDescription = "Bud specialized descendant unit",
                                    modifier = Modifier.size(18.dp)
                                )
                                Spacer(Modifier.width(8.dp))
                                Text("Differentiate & Replicate Unit")
                            }
                        }
                    }
                }
            }

            // 5. Predictive Free-Energy & Edge Resource Telemetry
            item {
                Card(
                    shape = MaterialTheme.shapes.medium,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerLow),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "Predictive Free-Energy & Resource Footprint",
                                style = MaterialTheme.typography.titleMedium
                            )
                            Icon(
                                imageVector = Icons.Filled.Memory,
                                contentDescription = null,
                                tint = MaterialTheme.colorScheme.primary
                            )
                        }
                        SparklineCanvas(
                            values = uiState.freeEnergyHistory,
                            lineColor = MaterialTheme.colorScheme.primary
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            TelemetryStat(
                                icon = Icons.Filled.Bolt,
                                label = "Free Energy",
                                value = "${"%.3f".format(uiState.freeEnergy)}"
                            )
                            TelemetryStat(
                                icon = Icons.Filled.AutoAwesome,
                                label = "Curiosity Drive",
                                value = "${"%.2f".format(uiState.curiosity)}"
                            )
                            TelemetryStat(
                                icon = Icons.Filled.Memory,
                                label = "Quantized RAM",
                                value = "${uiState.memoryUsedKb} KB / ${uiState.bounds.maxMemoryKb} KB"
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun TelemetryStat(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    label: String,
    value: String
) {
    Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            Icon(icon, contentDescription = null, modifier = Modifier.size(14.dp), tint = MaterialTheme.colorScheme.secondary)
            Text(label, style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        Text(value, style = MaterialTheme.typography.titleSmall)
    }
}
