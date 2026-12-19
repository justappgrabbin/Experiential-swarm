package com.example.swarm.ui.components

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.swarm.hdc.Hypervector
import com.example.swarm.primitives.MorphogenicGraph
import com.example.swarm.swarm.SwarmUnitState
import com.example.swarm.swarm.UnitRole
import kotlin.math.abs
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min

@Composable
fun roleColor(role: UnitRole): Color = when (role) {
    UnitRole.SCOUT -> MaterialTheme.colorScheme.primary
    UnitRole.DECOMPOSER -> MaterialTheme.colorScheme.secondary
    UnitRole.ARCHITECT -> MaterialTheme.colorScheme.tertiary
    UnitRole.VALIDATOR -> Color(0xFF38BDF8)
    UnitRole.SYNTHESIZER -> Color(0xFFA78BFA)
    UnitRole.SENTINEL -> Color(0xFF2DD4BF)
}

@Composable
fun StatusPill(
    text: String,
    containerColor: Color,
    contentColor: Color,
    modifier: Modifier = Modifier
) {
    Surface(
        color = containerColor,
        contentColor = contentColor,
        shape = MaterialTheme.shapes.extraSmall,
        modifier = modifier
    ) {
        Text(
            text = text,
            style = MaterialTheme.typography.labelSmall,
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
        )
    }
}

@Composable
fun SwarmTopologyCanvas(
    units: List<SwarmUnitState>,
    selectedUnitId: String?,
    onSelectUnit: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val primary = MaterialTheme.colorScheme.primary
    val secondary = MaterialTheme.colorScheme.secondary
    val tertiary = MaterialTheme.colorScheme.tertiary
    val surfaceHigh = MaterialTheme.colorScheme.surfaceContainerHigh
    val outline = MaterialTheme.colorScheme.outline
    val onSurface = MaterialTheme.colorScheme.onSurface
    val textMeasurer = rememberTextMeasurer()

    val infiniteTransition = rememberInfiniteTransition(label = "swarm_pulse")
    val pulse by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(2200, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "pulse_phase"
    )

    val unitColors = units.associate { u ->
        val c = when (u.role) {
            UnitRole.SCOUT -> primary
            UnitRole.DECOMPOSER -> secondary
            UnitRole.ARCHITECT -> tertiary
            UnitRole.VALIDATOR -> Color(0xFF38BDF8)
            UnitRole.SYNTHESIZER -> Color(0xFFA78BFA)
            UnitRole.SENTINEL -> Color(0xFF2DD4BF)
        }
        u.id to c
    }

    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .height(250.dp)
            .pointerInput(units) {
                detectTapGestures { offset ->
                    val w = size.width.toFloat()
                    val h = size.height.toFloat()
                    val hit = units.minByOrNull { u ->
                        hypot(offset.x - u.posX * w, offset.y - u.posY * h)
                    }
                    if (hit != null && hypot(offset.x - hit.posX * w, offset.y - hit.posY * h) < 72f) {
                        onSelectUnit(hit.id)
                    }
                }
            }
    ) {
        val w = size.width
        val h = size.height

        // Subtle coordinate grid
        val step = 36.dp.toPx()
        var gx = step
        while (gx < w) {
            drawLine(outline.copy(alpha = 0.14f), Offset(gx, 0f), Offset(gx, h), 1f)
            gx += step
        }
        var gy = step
        while (gy < h) {
            drawLine(outline.copy(alpha = 0.14f), Offset(0f, gy), Offset(w, gy), 1f)
            gy += step
        }

        val positions = units.associate { it.id to Offset(it.posX * w, it.posY * h) }

        // Draw decentralized peer relationships + animated synaptic packet pulses
        units.forEachIndexed { idx, unit ->
            val from = positions[unit.id] ?: return@forEachIndexed
            unit.relationships.forEach { (peerId, trust) ->
                val to = positions[peerId]
                if (to != null && unit.id < peerId) {
                    val alpha = (0.18f + (trust.toFloat() * 0.35f)).coerceIn(0.15f, 0.55f)
                    drawLine(
                        color = primary.copy(alpha = alpha),
                        start = from,
                        end = to,
                        strokeWidth = (1.2f + trust.toFloat() * 1.8f)
                    )
                    val t = (pulse + idx * 0.17f) % 1f
                    val packetPos = Offset(
                        from.x + (to.x - from.x) * t,
                        from.y + (to.y - from.y) * t
                    )
                    drawCircle(
                        color = secondary.copy(alpha = 0.85f),
                        radius = 3.dp.toPx(),
                        center = packetPos
                    )
                }
            }
        }

        // Draw unit nodes with energy rings and ontological badges
        for (unit in units) {
            val center = positions[unit.id] ?: continue
            val isSelected = unit.id == selectedUnitId
            val nodeColor = unitColors[unit.id] ?: primary
            val baseRadius = if (isSelected) 20.dp.toPx() else 16.dp.toPx()

            if (isSelected) {
                drawCircle(
                    brush = Brush.radialGradient(
                        colors = listOf(nodeColor.copy(alpha = 0.42f), Color.Transparent),
                        center = center,
                        radius = baseRadius * 2.1f
                    ),
                    radius = baseRadius * 2.1f,
                    center = center
                )
            }

            // Outer energy arc
            drawArc(
                color = nodeColor,
                startAngle = -90f,
                sweepAngle = (unit.energy.toFloat() * 360f).coerceIn(20f, 360f),
                useCenter = false,
                topLeft = Offset(center.x - baseRadius - 4.dp.toPx(), center.y - baseRadius - 4.dp.toPx()),
                size = Size((baseRadius + 4.dp.toPx()) * 2, (baseRadius + 4.dp.toPx()) * 2),
                style = Stroke(width = 2.5.dp.toPx(), cap = StrokeCap.Round)
            )

            drawCircle(
                color = surfaceHigh,
                radius = baseRadius,
                center = center
            )
            drawCircle(
                color = nodeColor.copy(alpha = if (isSelected) 0.95f else 0.72f),
                radius = baseRadius,
                center = center,
                style = Stroke(width = if (isSelected) 2.5.dp.toPx() else 1.5.dp.toPx())
            )

            val labelLayout = textMeasurer.measure(
                text = unit.role.badge,
                style = TextStyle(color = onSurface, fontSize = 10.sp)
            )
            drawText(
                textLayoutResult = labelLayout,
                topLeft = Offset(
                    center.x - labelLayout.size.width / 2f,
                    center.y - labelLayout.size.height / 2f
                )
            )
        }
    }
}

@Composable
fun HypervectorBitGrid(
    hypervector: Hypervector,
    accentColor: Color = MaterialTheme.colorScheme.primary,
    modifier: Modifier = Modifier
) {
    val bits = hypervector.sampleBits(64)
    val offColor = MaterialTheme.colorScheme.surfaceContainerHigh
    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .height(26.dp)
    ) {
        val cols = 32
        val rows = 2
        val cellW = size.width / cols
        val cellH = size.height / rows
        val pad = 1.5.dp.toPx()
        bits.forEachIndexed { idx, on ->
            val r = idx / cols
            val c = idx % cols
            drawRoundRect(
                color = if (on) accentColor else offColor,
                topLeft = Offset(c * cellW + pad, r * cellH + pad),
                size = Size(max(1f, cellW - pad * 2), max(1f, cellH - pad * 2)),
                cornerRadius = CornerRadius(2.dp.toPx(), 2.dp.toPx())
            )
        }
    }
}

@Composable
fun SparklineCanvas(
    values: List<Double>,
    lineColor: Color,
    modifier: Modifier = Modifier
) {
    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .height(64.dp)
    ) {
        if (values.size < 2) return@Canvas
        val minVal = values.minOrNull() ?: 0.0
        val maxVal = values.maxOrNull() ?: 1.0
        val span = max(1e-4, maxVal - minVal)
        val path = Path()
        val fillPath = Path()
        val stepX = size.width / (values.size - 1)

        values.forEachIndexed { i, v ->
            val x = i * stepX
            val norm = ((v - minVal) / span).toFloat()
            val y = size.height - norm * (size.height - 10.dp.toPx()) - 5.dp.toPx()
            if (i == 0) {
                path.moveTo(x, y)
                fillPath.moveTo(x, size.height)
                fillPath.lineTo(x, y)
            } else {
                path.lineTo(x, y)
                fillPath.lineTo(x, y)
            }
            if (i == values.lastIndex) {
                fillPath.lineTo(x, size.height)
                fillPath.close()
            }
        }
        drawPath(
            path = fillPath,
            brush = Brush.verticalGradient(
                colors = listOf(lineColor.copy(alpha = 0.28f), Color.Transparent)
            )
        )
        drawPath(
            path = path,
            color = lineColor,
            style = Stroke(width = 2.5.dp.toPx(), cap = StrokeCap.Round)
        )
    }
}

@Composable
fun MorphogenicDagCanvas(
    graph: MorphogenicGraph,
    modifier: Modifier = Modifier
) {
    val primary = MaterialTheme.colorScheme.primary
    val secondary = MaterialTheme.colorScheme.secondary
    val surfaceHigh = MaterialTheme.colorScheme.surfaceContainerHigh
    val onSurface = MaterialTheme.colorScheme.onSurface
    val measurer = rememberTextMeasurer()

    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .height(130.dp)
    ) {
        val nodes = graph.nodes
        if (nodes.isEmpty()) return@Canvas
        val w = size.width
        val h = size.height
        val count = nodes.size
        val coords = HashMap<String, Offset>()
        nodes.forEachIndexed { idx, node ->
            val x = ((idx + 0.5f) / count) * w
            val y = if (idx % 2 == 0) h * 0.42f else h * 0.62f
            coords[node.id] = Offset(x, y)
        }

        for (edge in graph.edges) {
            val from = coords[edge.fromId] ?: continue
            val to = coords[edge.toId] ?: continue
            drawLine(
                color = secondary.copy(alpha = 0.78f),
                start = from,
                end = to,
                strokeWidth = (1.5f + edge.weight.toFloat() * 1.5f).coerceIn(1.5f, 4.5f),
                cap = StrokeCap.Round
            )
        }

        for (node in nodes) {
            val c = coords[node.id] ?: continue
            val boxW = min(96.dp.toPx(), w / max(1, count) - 10.dp.toPx())
            val boxH = 38.dp.toPx()
            drawRoundRect(
                color = surfaceHigh,
                topLeft = Offset(c.x - boxW / 2f, c.y - boxH / 2f),
                size = Size(boxW, boxH),
                cornerRadius = CornerRadius(10.dp.toPx(), 10.dp.toPx())
            )
            drawRoundRect(
                color = primary,
                topLeft = Offset(c.x - boxW / 2f, c.y - boxH / 2f),
                size = Size(boxW, boxH),
                cornerRadius = CornerRadius(10.dp.toPx(), 10.dp.toPx()),
                style = Stroke(width = 1.5.dp.toPx())
            )
            val shortName = node.kind.displayName.split(" ").firstOrNull() ?: node.kind.name
            val layout = measurer.measure(
                text = shortName,
                style = TextStyle(color = onSurface, fontSize = 10.sp)
            )
            drawText(
                textLayoutResult = layout,
                topLeft = Offset(c.x - layout.size.width / 2f, c.y - layout.size.height / 2f)
            )
        }
    }
}

@Composable
fun WaveformComparisonCanvas(
    inputSignal: DoubleArray,
    targetSignal: DoubleArray,
    outputSignal: DoubleArray,
    modifier: Modifier = Modifier
) {
    val muted = MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.45f)
    val targetColor = MaterialTheme.colorScheme.tertiary
    val outputColor = MaterialTheme.colorScheme.secondary

    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .height(150.dp)
    ) {
        val all = (inputSignal.toList() + targetSignal.toList() + outputSignal.toList())
        if (all.isEmpty()) return@Canvas
        val minV = all.minOrNull() ?: -1.0
        val maxV = all.maxOrNull() ?: 1.0
        val span = max(1e-4, maxV - minV)

        fun drawSeries(series: DoubleArray, color: Color, strokeDp: Float) {
            if (series.size < 2) return
            val path = Path()
            val stepX = size.width / (series.size - 1)
            series.forEachIndexed { idx, v ->
                val x = idx * stepX
                val norm = ((v - minV) / span).toFloat()
                val y = size.height - norm * (size.height - 16.dp.toPx()) - 8.dp.toPx()
                if (idx == 0) path.moveTo(x, y) else path.lineTo(x, y)
            }
            drawPath(path, color = color, style = Stroke(width = strokeDp.dp.toPx(), cap = StrokeCap.Round))
        }

        drawSeries(inputSignal, muted, 1.4f)
        drawSeries(targetSignal, targetColor, 1.8f)
        drawSeries(outputSignal, outputColor, 2.8f)
    }
}

@Composable
fun HebbianHeatmapCanvas(
    matrix: List<List<Double>>,
    modifier: Modifier = Modifier
) {
    val posColor = MaterialTheme.colorScheme.secondary
    val negColor = MaterialTheme.colorScheme.error
    val neutral = MaterialTheme.colorScheme.surfaceContainerHigh

    Canvas(
        modifier = modifier
            .fillMaxWidth()
            .height(132.dp)
    ) {
        val rows = matrix.size
        if (rows == 0) return@Canvas
        val cols = matrix[0].size
        val cellW = size.width / cols
        val cellH = size.height / rows
        val pad = 2.dp.toPx()

        for (r in 0 until rows) {
            for (c in 0 until cols) {
                val w = matrix[r][c]
                val intensity = min(1f, abs(w.toFloat()))
                val color = when {
                    w > 0.05 -> posColor.copy(alpha = 0.2f + 0.8f * intensity)
                    w < -0.05 -> negColor.copy(alpha = 0.2f + 0.8f * intensity)
                    else -> neutral
                }
                drawRoundRect(
                    color = color,
                    topLeft = Offset(c * cellW + pad, r * cellH + pad),
                    size = Size(max(2f, cellW - pad * 2), max(2f, cellH - pad * 2)),
                    cornerRadius = CornerRadius(3.dp.toPx(), 3.dp.toPx())
                )
            }
        }
    }
}

@Composable
fun WaveformLegendRow() {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        StatusPill("Raw Input", MaterialTheme.colorScheme.surfaceContainerHigh, MaterialTheme.colorScheme.onSurfaceVariant)
        StatusPill("Target Reference", MaterialTheme.colorScheme.tertiaryContainer, MaterialTheme.colorScheme.onTertiaryContainer)
        StatusPill("Descendant Output", MaterialTheme.colorScheme.secondaryContainer, MaterialTheme.colorScheme.onSecondaryContainer)
    }
}
