package com.example.swarm.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BookmarkAdd
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Error
import androidx.compose.material.icons.filled.Restore
import androidx.compose.material.icons.filled.VerifiedUser
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.swarm.data.CycleEventEntity
import com.example.swarm.data.ExperimentRecordEntity
import com.example.swarm.data.SnapshotEntity
import com.example.swarm.swarm.AuthorizationBounds
import com.example.swarm.ui.SwarmUiState
import com.example.swarm.ui.components.StatusPill
import kotlin.math.roundToInt

@Composable
fun IntegrityScreen(
    uiState: SwarmUiState,
    experiments: List<ExperimentRecordEntity>,
    cycleEvents: List<CycleEventEntity>,
    snapshots: List<SnapshotEntity>,
    onUpdateBounds: (AuthorizationBounds) -> Unit,
    onCreateSnapshot: (String) -> Unit,
    onRollback: (SnapshotEntity) -> Unit,
    onRunSelfTests: () -> Unit,
    modifier: Modifier = Modifier
) {
    val bounds = uiState.bounds

    Box(modifier = modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 820.dp),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // 1. Authorization Boundaries & Resource Caps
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
                        Text("Authorization Boundaries & Caps", style = MaterialTheme.typography.titleLarge)

                        Text(
                            "Max Swarm Units: ${bounds.maxSwarmUnits}",
                            style = MaterialTheme.typography.labelMedium
                        )
                        Slider(
                            value = bounds.maxSwarmUnits.toFloat(),
                            onValueChange = {
                                onUpdateBounds(bounds.copy(maxSwarmUnits = it.roundToInt().coerceIn(4, 20)))
                            },
                            valueRange = 4f..20f,
                            modifier = Modifier.testTag("max_units_slider")
                        )

                        Text(
                            "Max Quantized Memory: ${bounds.maxMemoryKb} KB",
                            style = MaterialTheme.typography.labelMedium
                        )
                        Slider(
                            value = bounds.maxMemoryKb.toFloat(),
                            onValueChange = {
                                onUpdateBounds(bounds.copy(maxMemoryKb = it.roundToInt().coerceIn(32, 256)))
                            },
                            valueRange = 32f..256f,
                            modifier = Modifier.testTag("max_memory_slider")
                        )

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text("Allow arXiv & GitHub RAG", style = MaterialTheme.typography.bodyLarge)
                                Text(
                                    "Disable to lock swarm into strict air-gapped offline operation.",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                            Switch(
                                checked = bounds.allowNetworkRag,
                                onCheckedChange = { onUpdateBounds(bounds.copy(allowNetworkRag = it)) },
                                modifier = Modifier.testTag("allow_network_switch")
                            )
                        }
                    }
                }
            }

            // 2. Autonomous Verification Suite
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
                            Text("Reproducible Verification Suite", style = MaterialTheme.typography.titleMedium)
                            Button(
                                onClick = onRunSelfTests,
                                modifier = Modifier.testTag("run_verification_button")
                            ) {
                                Icon(Icons.Filled.VerifiedUser, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(Modifier.width(6.dp))
                                Text(stringResource(R.string.action_run_self_tests))
                            }
                        }

                        val report = uiState.selfTestReport
                        if (report != null) {
                            report.checks.forEach { chk ->
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                                    verticalAlignment = Alignment.Top
                                ) {
                                    Icon(
                                        imageVector = if (chk.passed) Icons.Filled.CheckCircle else Icons.Filled.Error,
                                        contentDescription = if (chk.passed) "Passed" else "Failed",
                                        tint = if (chk.passed) MaterialTheme.colorScheme.secondary else MaterialTheme.colorScheme.error,
                                        modifier = Modifier.size(18.dp)
                                    )
                                    Column {
                                        Text(chk.name, style = MaterialTheme.typography.labelLarge)
                                        Text(
                                            chk.detail,
                                            style = MaterialTheme.typography.bodySmall,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // 3. Versioning & Rollback Snapshots
            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Snapshots & Rollback (${snapshots.size})", style = MaterialTheme.typography.titleLarge)
                    FilledTonalButton(
                        onClick = { onCreateSnapshot("Checkpoint c${uiState.cycleCount}") },
                        modifier = Modifier.testTag("create_snapshot_button")
                    ) {
                        Icon(Icons.Filled.BookmarkAdd, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(6.dp))
                        Text(stringResource(R.string.action_create_snapshot))
                    }
                }
            }

            items(snapshots, key = { it.id }) { snap ->
                Card(
                    shape = MaterialTheme.shapes.small,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(14.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(snap.label, style = MaterialTheme.typography.titleMedium)
                            Text(
                                "Cycle ${snap.cycleNumber} · ${snap.unitCount} units · ${snap.knowledgeCount} knowledge",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        FilledTonalButton(
                            onClick = { onRollback(snap) },
                            modifier = Modifier.testTag("rollback_snapshot_${snap.id}")
                        ) {
                            Icon(Icons.Filled.Restore, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text(stringResource(R.string.action_rollback))
                        }
                    }
                }
            }

            // 4. Experiment & Failure-Learning Ledger
            item {
                Text("Scientific Experiments & Lessons (${experiments.size})", style = MaterialTheme.typography.titleLarge)
            }

            if (experiments.isEmpty()) {
                item {
                    Text(
                        text = stringResource(R.string.empty_experiments),
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            } else {
                items(experiments.take(20), key = { it.id }) { exp ->
                    Card(
                        shape = MaterialTheme.shapes.small,
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerLow),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text("Cycle #${exp.cycleNumber}", style = MaterialTheme.typography.labelMedium)
                                StatusPill(
                                    text = if (exp.passed) "VALIDATED" else "FAILED -> RETAINED LESSON",
                                    containerColor = if (exp.passed) MaterialTheme.colorScheme.secondaryContainer
                                    else MaterialTheme.colorScheme.errorContainer,
                                    contentColor = if (exp.passed) MaterialTheme.colorScheme.onSecondaryContainer
                                    else MaterialTheme.colorScheme.onErrorContainer
                                )
                            }
                            Text(exp.hypothesis, style = MaterialTheme.typography.titleSmall)
                            Text(
                                exp.failureLesson,
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
            }

            // 5. Recent Cycle Event Stream
            item {
                Text("Cycle Event Stream (${cycleEvents.size})", style = MaterialTheme.typography.titleLarge)
            }

            items(cycleEvents.take(15), key = { it.id }) { ev ->
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 4.dp),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    verticalAlignment = Alignment.Top
                ) {
                    StatusPill(
                        text = ev.stage,
                        containerColor = if (ev.isFailure) MaterialTheme.colorScheme.errorContainer
                        else MaterialTheme.colorScheme.surfaceContainerHigh,
                        contentColor = if (ev.isFailure) MaterialTheme.colorScheme.onErrorContainer
                        else MaterialTheme.colorScheme.onSurface
                    )
                    Column(modifier = Modifier.weight(1f)) {
                        Text(ev.summary, style = MaterialTheme.typography.bodyMedium)
                        Text(
                            ev.detail,
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
        }
    }
}
