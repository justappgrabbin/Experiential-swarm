package com.example.swarm.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.unit.dp
import com.example.swarm.primitives.PrimitiveKind
import com.example.swarm.ui.HdcOp
import com.example.swarm.ui.SwarmUiState
import com.example.swarm.ui.components.HebbianHeatmapCanvas
import com.example.swarm.ui.components.HypervectorBitGrid
import com.example.swarm.ui.components.StatusPill

@Composable
fun HdcLabScreen(
    uiState: SwarmUiState,
    onComputeHdc: (String, String, HdcOp) -> Unit,
    modifier: Modifier = Modifier
) {
    val sandbox = uiState.hdcSandbox
    var seedA by remember(sandbox.seedA) { mutableStateOf(sandbox.seedA) }
    var seedB by remember(sandbox.seedB) { mutableStateOf(sandbox.seedB) }

    Box(modifier = modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 820.dp),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // 1. 2048-bit Hyperdimensional Algebra Sandbox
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
                            Text(
                                text = "Hyperdimensional VSA Sandbox",
                                style = MaterialTheme.typography.titleLarge
                            )
                            StatusPill(
                                text = "2048-bit · 256B",
                                containerColor = MaterialTheme.colorScheme.primaryContainer,
                                contentColor = MaterialTheme.colorScheme.onPrimaryContainer
                            )
                        }

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            OutlinedTextField(
                                value = seedA,
                                onValueChange = {
                                    seedA = it
                                    onComputeHdc(it, seedB, sandbox.op)
                                },
                                label = { Text("Vector A Symbol") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            OutlinedTextField(
                                value = seedB,
                                onValueChange = {
                                    seedB = it
                                    onComputeHdc(seedA, it, sandbox.op)
                                },
                                label = { Text("Vector B Symbol") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                        }

                        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            items(HdcOp.entries) { op ->
                                FilterChip(
                                    selected = sandbox.op == op,
                                    onClick = { onComputeHdc(seedA, seedB, op) },
                                    label = { Text(op.label) },
                                    modifier = Modifier.testTag("hdc_op_${op.name}")
                                )
                            }
                        }

                        Text("Vector A", style = MaterialTheme.typography.labelSmall)
                        HypervectorBitGrid(sandbox.vecA, MaterialTheme.colorScheme.primary)
                        Text("Vector B", style = MaterialTheme.typography.labelSmall)
                        HypervectorBitGrid(sandbox.vecB, MaterialTheme.colorScheme.tertiary)
                        Text("Result (${sandbox.op.label})", style = MaterialTheme.typography.labelSmall)
                        HypervectorBitGrid(sandbox.resultVec, MaterialTheme.colorScheme.secondary)

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(
                                text = "sim(R, A) = ${"%.3f".format(sandbox.simToA)}",
                                style = MaterialTheme.typography.bodySmall
                            )
                            Text(
                                text = "sim(R, B) = ${"%.3f".format(sandbox.simToB)}",
                                style = MaterialTheme.typography.bodySmall
                            )
                            Text(
                                text = "density = ${(sandbox.resultDensity * 100).toInt()}%",
                                style = MaterialTheme.typography.bodySmall
                            )
                        }
                    }
                }
            }

            // 2. Live Hebbian & Anti-Hebbian Synaptic Plasticity Matrix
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
                                text = "Hebbian & Anti-Hebbian Plasticity (8×8)",
                                style = MaterialTheme.typography.titleMedium
                            )
                            StatusPill(
                                text = "Oja-Normalized",
                                containerColor = MaterialTheme.colorScheme.secondaryContainer,
                                contentColor = MaterialTheme.colorScheme.onSecondaryContainer
                            )
                        }
                        Text(
                            text = "Emerald cells = excitatory Hebbian co-activation; Coral cells = anti-Hebbian lateral decorrelation.",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        HebbianHeatmapCanvas(matrix = uiState.hebbianSnapshot)
                    }
                }
            }

            // 3. Q-Learning Primitive Selection Weights & Registry
            item {
                Text(
                    text = "Computational Primitives & Q-Fitness",
                    style = MaterialTheme.typography.titleLarge
                )
            }

            items(PrimitiveKind.entries, key = { it.name }) { kind ->
                val q = uiState.qScores[kind] ?: 0.5
                Card(
                    shape = MaterialTheme.shapes.small,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(kind.displayName, style = MaterialTheme.typography.titleMedium)
                            StatusPill(
                                text = "${kind.baseCostMicros} µs · Q=${"%.2f".format(q)}",
                                containerColor = MaterialTheme.colorScheme.surfaceContainerHigh,
                                contentColor = MaterialTheme.colorScheme.onSurface
                            )
                        }
                        Surface(
                            color = MaterialTheme.colorScheme.surfaceContainerLowest,
                            shape = MaterialTheme.shapes.extraSmall,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = kind.formula,
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.primary,
                                modifier = Modifier.padding(8.dp)
                            )
                        }
                        LinearProgressIndicator(
                            progress = { (q / 1.5).toFloat().coerceIn(0.05f, 1f) },
                            modifier = Modifier.fillMaxWidth(),
                            color = MaterialTheme.colorScheme.secondary
                        )
                    }
                }
            }
        }
    }
}
