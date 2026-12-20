package com.example.swarm.ui.screens

import androidx.activity.compose.BackHandler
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
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.AutoFixHigh
import androidx.compose.material.icons.filled.Biotech
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.DeleteOutline
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.RocketLaunch
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.swarm.data.DescendantEntity
import com.example.swarm.swarm.TargetArchitectureSpec
import com.example.swarm.ui.SwarmUiState
import com.example.swarm.ui.components.HypervectorBitGrid
import com.example.swarm.ui.components.MorphogenicDagCanvas
import com.example.swarm.ui.components.SparklineCanvas
import com.example.swarm.ui.components.StatusPill
import com.example.swarm.ui.components.WaveformComparisonCanvas
import com.example.swarm.ui.components.WaveformLegendRow
import com.example.swarm.hdc.Hypervector

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun MorphogenesisScreen(
    uiState: SwarmUiState,
    descendants: List<DescendantEntity>,
    onSelectSpec: (TargetArchitectureSpec) -> Unit,
    onAnalyzeCustomSpec: (String, String) -> Unit,
    onInstantiateDescendant: () -> Unit,
    onOpenDescendant: (DescendantEntity) -> Unit,
    onCloseDescendant: () -> Unit,
    onExecuteDescendant: (String?, Boolean) -> Unit,
    onDeleteDescendant: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val presets = remember { TargetArchitectureSpec.presets() }
    var showCustomDialog by remember { mutableStateOf(false) }

    val activeDescendant = uiState.activeDescendant
    if (activeDescendant != null) {
        BackHandler { onCloseDescendant() }
    }
    if (showCustomDialog) {
        BackHandler { showCustomDialog = false }
    }

    Box(modifier = modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 820.dp),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // 1. Target Software Architecture Selector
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
                                    text = "Morphogenic Architecture Target",
                                    style = MaterialTheme.typography.titleLarge
                                )
                                Text(
                                    text = "Introduce an authorized system spec; the swarm diagnoses gaps and becomes the solution.",
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                            FilledTonalButton(
                                onClick = { showCustomDialog = true },
                                modifier = Modifier.testTag("custom_architecture_button")
                            ) {
                                Icon(Icons.Filled.Add, contentDescription = "Custom architecture", modifier = Modifier.size(18.dp))
                                Spacer(Modifier.width(4.dp))
                                Text("Custom")
                            }
                        }

                        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            items(presets, key = { it.id }) { spec ->
                                FilterChip(
                                    selected = uiState.selectedSpecId == spec.id,
                                    onClick = { onSelectSpec(spec) },
                                    label = { Text(spec.title) },
                                    modifier = Modifier.testTag("arch_chip_${spec.id}")
                                )
                            }
                        }

                        if (uiState.isMorphing) {
                            LinearProgressIndicator(modifier = Modifier.fillMaxWidth())
                        }
                    }
                }
            }

            // 2. Synthesized Morphogenic Solution & Verification
            val analysis = uiState.morphAnalysis
            if (analysis != null) {
                item {
                    OutlinedCard(
                        shape = MaterialTheme.shapes.medium,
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
                                    Text(analysis.spec.title, style = MaterialTheme.typography.titleLarge)
                                    Text(
                                        analysis.spec.targetObjective,
                                        style = MaterialTheme.typography.bodyMedium,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                                StatusPill(
                                    text = if (analysis.invariantsPassed) "VERIFIED" else "UNSTABLE",
                                    containerColor = if (analysis.invariantsPassed) MaterialTheme.colorScheme.secondaryContainer
                                    else MaterialTheme.colorScheme.errorContainer,
                                    contentColor = if (analysis.invariantsPassed) MaterialTheme.colorScheme.onSecondaryContainer
                                    else MaterialTheme.colorScheme.onErrorContainer
                                )
                            }

                            Text(
                                text = "Diagnosed Deficiencies",
                                style = MaterialTheme.typography.labelMedium,
                                color = MaterialTheme.colorScheme.tertiary
                            )
                            analysis.identifiedDeficiencies.forEach { gap ->
                                Text("• $gap", style = MaterialTheme.typography.bodyMedium)
                            }

                            Surface(
                                color = MaterialTheme.colorScheme.surfaceContainer,
                                shape = MaterialTheme.shapes.small,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Text(
                                    text = analysis.analogyTransferNote,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.primary,
                                    modifier = Modifier.padding(10.dp)
                                )
                            }

                            Text(
                                text = "Synthesized Computational DAG (${analysis.synthesizedGraph.nodes.size} nodes)",
                                style = MaterialTheme.typography.labelMedium,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                            MorphogenicDagCanvas(graph = analysis.synthesizedGraph)

                            FlowRow(
                                horizontalArrangement = Arrangement.spacedBy(6.dp),
                                verticalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                analysis.requiredPrimitives.forEach { p ->
                                    StatusPill(
                                        text = p.displayName,
                                        containerColor = MaterialTheme.colorScheme.primaryContainer,
                                        contentColor = MaterialTheme.colorScheme.onPrimaryContainer
                                    )
                                }
                            }

                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                MetricBox("Baseline MSE", "%.3f".format(analysis.baselineMse))
                                MetricBox("Morphed MSE", "%.3f".format(analysis.morphedMse))
                                MetricBox("Fitness", "${(analysis.fitness * 100).toInt()}%")
                                MetricBox("CPU", "${analysis.executionMicros} µs")
                            }

                            if (analysis.fitnessHistory.size >= 2) {
                                Text(
                                    text = "Evolutionary Fitness Trajectory (${analysis.rejectedMutations} rejected mutations)",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                                SparklineCanvas(
                                    values = analysis.fitnessHistory,
                                    lineColor = MaterialTheme.colorScheme.secondary
                                )
                            }

                            if (analysis.emittedKotlinSource.isNotBlank()) {
                                var showJs by remember { mutableStateOf(false) }
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text(
                                        text = "Emitted Standalone Source (${if (showJs) "JavaScript" else "Kotlin"})",
                                        style = MaterialTheme.typography.labelMedium,
                                        color = MaterialTheme.colorScheme.primary
                                    )
                                    TextButton(onClick = { showJs = !showJs }) {
                                        Text(if (showJs) "Show Kotlin" else "Show JS")
                                    }
                                }
                                Surface(
                                    color = MaterialTheme.colorScheme.surfaceContainerLowest,
                                    shape = MaterialTheme.shapes.small,
                                    modifier = Modifier.fillMaxWidth()
                                ) {
                                    Text(
                                        text = if (showJs) analysis.emittedJsSource else analysis.emittedKotlinSource,
                                        style = MaterialTheme.typography.bodySmall,
                                        modifier = Modifier.padding(10.dp)
                                    )
                                }
                            }

                            Button(
                                onClick = onInstantiateDescendant,
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .testTag("instantiate_descendant_button")
                            ) {
                                Icon(Icons.Filled.RocketLaunch, contentDescription = "Instantiate independent descendant", modifier = Modifier.size(18.dp))
                                Spacer(Modifier.width(8.dp))
                                Text(stringResource(R.string.action_instantiate_descendant))
                            }
                        }
                    }
                }
            }

            // 3. Independent Persistent Descendants
            item {
                Text(
                    text = "Independent Persistent Descendants (${descendants.size})",
                    style = MaterialTheme.typography.titleLarge
                )
            }

            if (descendants.isEmpty()) {
                item {
                    Card(
                        shape = MaterialTheme.shapes.medium,
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerLow),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(20.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Filled.Biotech,
                                contentDescription = null,
                                tint = MaterialTheme.colorScheme.primary,
                                modifier = Modifier.size(32.dp)
                            )
                            Text(
                                text = stringResource(R.string.empty_descendants),
                                style = MaterialTheme.typography.bodyMedium,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
            } else {
                items(descendants, key = { it.id }) { desc ->
                    Card(
                        onClick = { onOpenDescendant(desc) },
                        shape = MaterialTheme.shapes.medium,
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer),
                        modifier = Modifier
                            .fillMaxWidth()
                            .testTag("descendant_card_${desc.id}")
                    ) {
                        Column(
                            modifier = Modifier.padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(desc.name, style = MaterialTheme.typography.titleMedium)
                                    Text(
                                        "${desc.targetArchitecture} · Gen ${desc.generation} · ${desc.resourceBytes} B",
                                        style = MaterialTheme.typography.bodySmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                                IconButton(
                                    onClick = { onDeleteDescendant(desc.id) },
                                    modifier = Modifier.testTag("delete_descendant_${desc.id}")
                                ) {
                                    Icon(
                                        imageVector = Icons.Filled.DeleteOutline,
                                        contentDescription = "Delete descendant",
                                        modifier = Modifier.size(20.dp)
                                    )
                                }
                            }
                            HypervectorBitGrid(
                                hypervector = Hypervector.fromHex(desc.inheritedVectorHex),
                                accentColor = MaterialTheme.colorScheme.secondary
                            )
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                StatusPill(
                                    text = if (desc.verifiedIndependent) "INDEPENDENT OK" else "NEEDS TUNING",
                                    containerColor = MaterialTheme.colorScheme.secondaryContainer,
                                    contentColor = MaterialTheme.colorScheme.onSecondaryContainer
                                )
                                Text(
                                    text = "MSE ${"%.3f".format(desc.mseScore)} · Runs ${desc.cyclesRun}",
                                    style = MaterialTheme.typography.labelMedium
                                )
                            }
                        }
                    }
                }
            }
        }
    }

    // Custom Target Architecture Dialog
    if (showCustomDialog) {
        var customTitle by remember { mutableStateOf("Edge Vibration Kalman Guard") }
        var customBody by remember {
            mutableStateOf(
                "Stream: noisy vibration samples. Missing: Kalman state estimation, MAD spike detection, and bounded clamp stabilizer."
            )
        }
        AlertDialog(
            onDismissRequest = { showCustomDialog = false },
            title = { Text("Introduce Target Architecture") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlinedTextField(
                        value = customTitle,
                        onValueChange = { customTitle = it },
                        label = { Text("Architecture Name") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth()
                    )
                    OutlinedTextField(
                        value = customBody,
                        onValueChange = { customBody = it },
                        label = { Text("Spec, Code, or Capability Gaps") },
                        minLines = 3,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            },
            confirmButton = {
                Button(
                    onClick = {
                        onAnalyzeCustomSpec(customTitle, customBody)
                        showCustomDialog = false
                    },
                    modifier = Modifier.testTag("confirm_custom_arch_button")
                ) {
                    Icon(Icons.Filled.AutoFixHigh, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("Morph Swarm")
                }
            },
            dismissButton = {
                TextButton(onClick = { showCustomDialog = false }) { Text("Cancel") }
            }
        )
    }

    // Independent Descendant Sandbox Dialog
    if (activeDescendant != null) {
        var customCsv by remember { mutableStateOf("") }
        var onlineAdapt by remember { mutableStateOf(true) }
        val report = uiState.descendantReport

        AlertDialog(
            onDismissRequest = onCloseDescendant,
            title = {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(activeDescendant.name, style = MaterialTheme.typography.titleLarge)
                        Text(
                            "Standalone Execution · ${activeDescendant.resourceBytes} bytes",
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.secondary
                        )
                    }
                    IconButton(onClick = onCloseDescendant) {
                        Icon(Icons.Filled.Close, contentDescription = "Close descendant runner")
                    }
                }
            },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    if (report != null) {
                        WaveformLegendRow()
                        WaveformComparisonCanvas(
                            inputSignal = report.inputSignal,
                            targetSignal = report.targetSignal,
                            outputSignal = report.outputSignal
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text("MSE: ${"%.4f".format(report.mse)}", style = MaterialTheme.typography.titleSmall)
                            Text("CPU: ${report.executionMicros} µs", style = MaterialTheme.typography.titleSmall)
                        }
                        report.nodeSummaries.take(3).forEach { line ->
                            Text("• $line", style = MaterialTheme.typography.bodySmall)
                        }
                    }
                    OutlinedTextField(
                        value = customCsv,
                        onValueChange = { customCsv = it },
                        label = { Text("Optional CSV signal (e.g. 0.2, 0.9, 3.8, 0.4, 0.3, 0.1)") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth()
                    )
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Checkbox(checked = onlineAdapt, onCheckedChange = { onlineAdapt = it })
                        Text("Online neuroplastic adaptation", style = MaterialTheme.typography.bodyMedium)
                    }
                }
            },
            confirmButton = {
                Button(
                    onClick = { onExecuteDescendant(customCsv.ifBlank { null }, onlineAdapt) },
                    modifier = Modifier.testTag("run_descendant_button")
                ) {
                    Icon(Icons.Filled.PlayArrow, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(4.dp))
                    Text("Run Standalone")
                }
            },
            dismissButton = {
                OutlinedButton(onClick = onCloseDescendant) { Text("Done") }
            }
        )
    }
}

@Composable
private fun MetricBox(label: String, value: String) {
    Column {
        Text(label, style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Text(value, style = MaterialTheme.typography.titleSmall)
    }
}
