package com.example.swarm.ui.screens

import android.net.Uri
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Code
import androidx.compose.material.icons.filled.CompareArrows
import androidx.compose.material.icons.filled.EditNote
import androidx.compose.material.icons.filled.FolderOpen
import androidx.compose.material.icons.filled.Science
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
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
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import com.example.R
import com.example.swarm.knowledge.ExtractedKnowledge
import com.example.swarm.knowledge.ValidationStatus
import com.example.swarm.ui.SwarmUiState
import com.example.swarm.ui.components.HypervectorBitGrid
import com.example.swarm.ui.components.StatusPill

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun KnowledgeScreen(
    uiState: SwarmUiState,
    knowledge: List<ExtractedKnowledge>,
    onUpdateQuery: (String) -> Unit,
    onFetchArxiv: (String) -> Unit,
    onFetchGitHub: (String) -> Unit,
    onIngestLocalText: (String, String) -> Unit,
    onRunAnalogy: (String, String, String) -> Unit,
    onProbeEquation: (String, String) -> Unit,
    modifier: Modifier = Modifier
) {
    val context = LocalContext.current
    var showPasteDialog by remember { mutableStateOf(false) }

    if (showPasteDialog) {
        BackHandler { showPasteDialog = false }
    }

    val documentPicker = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.OpenDocument()
    ) { uri: Uri? ->
        if (uri != null) {
            runCatching {
                val text = context.contentResolver.openInputStream(uri)
                    ?.bufferedReader()
                    ?.use { it.readText().take(12_000) }
                    .orEmpty()
                val name = uri.lastPathSegment?.substringAfterLast('/') ?: "Local Document"
                if (text.isNotBlank()) {
                    onIngestLocalText(name, text)
                }
            }
        }
    }

    Box(modifier = modifier.fillMaxSize(), contentAlignment = Alignment.TopCenter) {
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .widthIn(max = 820.dp),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // 1. Autonomous RAG & Local Document Acquisition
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
                        Text(
                            text = "Autonomous RAG & Document Ingestion",
                            style = MaterialTheme.typography.titleLarge
                        )
                        Text(
                            text = "Zero-LLM deterministic parser extracts equations, causal edges, and executable primitives, then validates them in sandbox before memory consolidation.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )

                        OutlinedTextField(
                            value = uiState.ragQuery,
                            onValueChange = onUpdateQuery,
                            label = { Text("Research topic, paper, or code mechanism") },
                            singleLine = true,
                            modifier = Modifier
                                .fillMaxWidth()
                                .testTag("rag_query_input")
                        )

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Button(
                                onClick = { onFetchArxiv(uiState.ragQuery) },
                                enabled = !uiState.isRagLoading,
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("fetch_arxiv_button")
                            ) {
                                Icon(Icons.Filled.Science, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(Modifier.width(6.dp))
                                Text("arXiv")
                            }
                            FilledTonalButton(
                                onClick = { onFetchGitHub(uiState.ragQuery) },
                                enabled = !uiState.isRagLoading,
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("fetch_github_button")
                            ) {
                                Icon(Icons.Filled.Code, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(Modifier.width(6.dp))
                                Text("GitHub")
                            }
                        }

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            OutlinedButton(
                                onClick = { documentPicker.launch(arrayOf("text/*", "application/json")) },
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("import_file_button")
                            ) {
                                Icon(Icons.Filled.FolderOpen, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(Modifier.width(6.dp))
                                Text(stringResource(R.string.action_ingest_file))
                            }
                            OutlinedButton(
                                onClick = { showPasteDialog = true },
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("paste_knowledge_button")
                            ) {
                                Icon(Icons.Filled.EditNote, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(Modifier.width(6.dp))
                                Text("Paste Spec")
                            }
                        }

                        if (uiState.isRagLoading) {
                            LinearProgressIndicator(modifier = Modifier.fillMaxWidth())
                        }
                        if (!uiState.ragStatusMessage.isNullOrBlank()) {
                            Surface(
                                color = MaterialTheme.colorScheme.surfaceContainerHigh,
                                shape = MaterialTheme.shapes.small,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Text(
                                    text = uiState.ragStatusMessage,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.primary,
                                    modifier = Modifier.padding(10.dp)
                                )
                            }
                        }
                    }
                }
            }

            // 1b. Symbolic Equation AST Compiler & Truthful Validation Probe
            item {
                var eqText by remember { mutableStateOf("y[t] = (x[t] + x[t-1]) / 2") }
                var vecText by remember { mutableStateOf("2, 4, 8") }
                val probe = uiState.equationProbe

                OutlinedCard(
                    shape = MaterialTheme.shapes.medium,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = "Symbolic Equation Compiler & Klein Duals",
                            style = MaterialTheme.typography.titleMedium
                        )
                        Text(
                            text = "Compiles arbitrary recurrences directly into an executable AST and verifies against raw noisy baseline.",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )

                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            FilledTonalButton(
                                onClick = {
                                    eqText = "y[t] = (x[t] + x[t-1]) / 2"
                                    vecText = "2, 4, 8"
                                    onProbeEquation(eqText, vecText)
                                },
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("probe_2pt_button")
                            ) { Text("2-Pt MA") }
                            FilledTonalButton(
                                onClick = {
                                    eqText = "y[t] = (x[t] + x[t-1] + x[t-2] + x[t-3]) / 4"
                                    vecText = "0, 2, 4, 6"
                                    onProbeEquation(eqText, vecText)
                                },
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("probe_4pt_button")
                            ) { Text("4-Pt MA") }
                            FilledTonalButton(
                                onClick = {
                                    eqText = "y[t] = x[t] * 4.5"
                                    vecText = "1, 2, 3"
                                    onProbeEquation(eqText, vecText)
                                },
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("probe_bad_button")
                            ) { Text("Degrade Test") }
                        }

                        OutlinedTextField(
                            value = eqText,
                            onValueChange = { eqText = it },
                            label = { Text("Equation (e.g. y[t] = (x[t] + x[t-1]) / 2)") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth()
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            OutlinedTextField(
                                value = vecText,
                                onValueChange = { vecText = it },
                                label = { Text("Test input CSV") },
                                singleLine = true,
                                modifier = Modifier.weight(1f)
                            )
                            Button(
                                onClick = { onProbeEquation(eqText, vecText) },
                                modifier = Modifier.testTag("compile_probe_button")
                            ) {
                                Text("Compile")
                            }
                        }

                        if (probe != null) {
                            Surface(
                                color = MaterialTheme.colorScheme.surfaceContainer,
                                shape = MaterialTheme.shapes.small,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Column(
                                    modifier = Modifier.padding(10.dp),
                                    verticalArrangement = Arrangement.spacedBy(4.dp)
                                ) {
                                    Row(
                                        modifier = Modifier.fillMaxWidth(),
                                        horizontalArrangement = Arrangement.SpaceBetween,
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Text(
                                            text = "Output = ${"%.2f".format(probe.lastValue)}  [${probe.outputSignal.joinToString(", ") { "%.1f".format(it) }}]",
                                            style = MaterialTheme.typography.titleSmall,
                                            color = MaterialTheme.colorScheme.secondary
                                        )
                                        StatusPill(
                                            text = "${probe.validationStatus.name} ${(probe.validationScore * 100).toInt()}%",
                                            containerColor = if (probe.validationStatus == ValidationStatus.REJECTED)
                                                MaterialTheme.colorScheme.errorContainer else MaterialTheme.colorScheme.secondaryContainer,
                                            contentColor = if (probe.validationStatus == ValidationStatus.REJECTED)
                                                MaterialTheme.colorScheme.onErrorContainer else MaterialTheme.colorScheme.onSecondaryContainer
                                        )
                                    }
                                    Text("AST: ${probe.canonicalAst}", style = MaterialTheme.typography.bodySmall)
                                    if (probe.kleinDuals.isNotEmpty()) {
                                        Text(
                                            text = "Klein Z2×Z2: " + probe.kleinDuals.entries.joinToString(" | ") { (k, v) -> "${k.code}=${"%.2f".format(v)}" },
                                            style = MaterialTheme.typography.labelSmall,
                                            color = MaterialTheme.colorScheme.primary
                                        )
                                    }
                                    Text(
                                        text = probe.note,
                                        style = MaterialTheme.typography.labelSmall,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                            }
                        }
                    }
                }
            }

            // 2. Cross-Domain VSA Structural Analogy Transfer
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
                                text = "Cross-Domain Structural Analogy",
                                style = MaterialTheme.typography.titleMedium
                            )
                            Icon(
                                imageVector = Icons.Filled.CompareArrows,
                                contentDescription = null,
                                tint = MaterialTheme.colorScheme.secondary
                            )
                        }
                        Text(
                            text = "Query B ⊗ A ⊗ C across 2048-bit VSA memory to transfer mechanisms between unrelated domains:",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            FilledTonalButton(
                                onClick = {
                                    onRunAnalogy("seed_kalman_filter", "prim_KALMAN_1D", "seed_pid_autopoiesis")
                                },
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("analogy_control_button")
                            ) {
                                Text("Kalman : Filter :: PID : ?")
                            }
                            FilledTonalButton(
                                onClick = {
                                    onRunAnalogy("seed_friston_fep", "prim_SHANNON_ENTROPY", "seed_granger_causal")
                                },
                                modifier = Modifier
                                    .weight(1f)
                                    .testTag("analogy_causal_button")
                            ) {
                                Text("Friston : Entropy :: Granger : ?")
                            }
                        }

                        uiState.analogyMatches.forEach { match ->
                            Surface(
                                color = MaterialTheme.colorScheme.surfaceContainer,
                                shape = MaterialTheme.shapes.small,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Row(
                                    modifier = Modifier.padding(10.dp),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(match.entry.label, style = MaterialTheme.typography.titleSmall)
                                        Text(
                                            "${match.entry.domain} · ${match.entry.scale.name}",
                                            style = MaterialTheme.typography.labelSmall,
                                            color = MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    }
                                    StatusPill(
                                        text = "sim ${"%.2f".format(match.similarity)}",
                                        containerColor = MaterialTheme.colorScheme.secondaryContainer,
                                        contentColor = MaterialTheme.colorScheme.onSecondaryContainer
                                    )
                                }
                            }
                        }
                    }
                }
            }

            // 3. Consolidated Knowledge Artifacts
            item {
                Text(
                    text = "Validated Knowledge Memory (${knowledge.size})",
                    style = MaterialTheme.typography.titleLarge
                )
            }

            items(knowledge, key = { it.id }) { item ->
                Card(
                    shape = MaterialTheme.shapes.medium,
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer),
                    modifier = Modifier.fillMaxWidth()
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
                            StatusPill(
                                text = "${item.sourceType.name} · ${item.domain}",
                                containerColor = MaterialTheme.colorScheme.surfaceContainerHigh,
                                contentColor = MaterialTheme.colorScheme.onSurface
                            )
                            val (bg, fg) = when (item.validationStatus) {
                                ValidationStatus.VALIDATED -> MaterialTheme.colorScheme.secondaryContainer to MaterialTheme.colorScheme.onSecondaryContainer
                                ValidationStatus.EXPERIMENTAL -> MaterialTheme.colorScheme.tertiaryContainer to MaterialTheme.colorScheme.onTertiaryContainer
                                ValidationStatus.REJECTED -> MaterialTheme.colorScheme.errorContainer to MaterialTheme.colorScheme.onErrorContainer
                            }
                            StatusPill(
                                text = "${item.validationStatus.name} ${(item.validationScore * 100).toInt()}%",
                                containerColor = bg,
                                contentColor = fg
                            )
                        }

                        Text(item.title, style = MaterialTheme.typography.titleMedium)
                        Text(
                            item.summary,
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )

                        if (item.equations.isNotEmpty()) {
                            Surface(
                                color = MaterialTheme.colorScheme.surfaceContainerLowest,
                                shape = MaterialTheme.shapes.small,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Text(
                                    text = item.equations.joinToString("\n"),
                                    style = MaterialTheme.typography.bodySmall,
                                    color = MaterialTheme.colorScheme.primary,
                                    modifier = Modifier.padding(10.dp)
                                )
                            }
                        }

                        if (item.causalRelations.isNotEmpty()) {
                            Text(
                                text = "Relations: ${item.causalRelations.joinToString(" | ")}",
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.tertiary
                            )
                        }

                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(6.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            item.mappedPrimitives.forEach { p ->
                                StatusPill(
                                    text = p.displayName,
                                    containerColor = MaterialTheme.colorScheme.primaryContainer,
                                    contentColor = MaterialTheme.colorScheme.onPrimaryContainer
                                )
                            }
                        }

                        HypervectorBitGrid(hypervector = item.hypervector)
                        Text(
                            text = item.validationNotes,
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
        }
    }

    if (showPasteDialog) {
        var docTitle by remember { mutableStateOf("Spectral Entropy Formulation") }
        var docBody by remember {
            mutableStateOf(
                "H(X) = -sum p * log2(p). Spectral DFT peaks -> entropy reduction -> Kalman state stabilization."
            )
        }
        AlertDialog(
            onDismissRequest = { showPasteDialog = false },
            title = { Text("Ingest Paper, Code, or Equations") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlinedTextField(
                        value = docTitle,
                        onValueChange = { docTitle = it },
                        label = { Text("Title") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth()
                    )
                    OutlinedTextField(
                        value = docBody,
                        onValueChange = { docBody = it },
                        label = { Text("Text, equations, or code snippet") },
                        minLines = 4,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            },
            confirmButton = {
                Button(
                    onClick = {
                        onIngestLocalText(docTitle, docBody)
                        showPasteDialog = false
                    },
                    modifier = Modifier.testTag("confirm_paste_knowledge_button")
                ) {
                    Text("Extract & Validate")
                }
            },
            dismissButton = {
                TextButton(onClick = { showPasteDialog = false }) { Text("Cancel") }
            }
        )
    }
}
