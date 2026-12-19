package com.example.swarm.knowledge

import android.util.Xml
import com.example.swarm.hdc.Hypervector
import com.example.swarm.primitives.GraphEdge
import com.example.swarm.primitives.GraphNode
import com.example.swarm.primitives.MorphogenicGraph
import com.example.swarm.primitives.PrimitiveKind
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.OkHttpClient
import okhttp3.Request
import org.json.JSONArray
import org.json.JSONObject
import org.xmlpull.v1.XmlPullParser
import java.io.StringReader
import java.net.URLEncoder
import java.util.concurrent.TimeUnit
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.sin

enum class KnowledgeSourceType {
    OFFLINE_CORPUS,
    ARXIV,
    GITHUB,
    LOCAL_FILE
}

enum class ValidationStatus {
    VALIDATED,
    EXPERIMENTAL,
    REJECTED
}

data class EquationProbeResult(
    val sourceEquation: String,
    val canonicalAst: String,
    val compiledSuccessfully: Boolean,
    val outputSignal: DoubleArray,
    val lastValue: Double,
    val kleinDuals: Map<KleinSymmetry, Double>,
    val validationStatus: ValidationStatus,
    val validationScore: Double,
    val note: String
)

data class ExtractedKnowledge(
    val id: String,
    val title: String,
    val sourceType: KnowledgeSourceType,
    val sourceRef: String,
    val domain: String,
    val summary: String,
    val equations: List<String>,
    val mappedPrimitives: List<PrimitiveKind>,
    val causalRelations: List<String>,
    val hypervector: Hypervector,
    val validationStatus: ValidationStatus,
    val validationScore: Double,
    val validationNotes: String
)

sealed interface RagFetchResult {
    data class Success(val items: List<ExtractedKnowledge>) : RagFetchResult
    data class OfflineOrError(val message: String) : RagFetchResult
}

/**
 * Zero-LLM Structural & Symbolic Knowledge Extractor.
 * Compiles explicit mathematical equations via EquationCompiler into real ASTs,
 * parses code function definitions/imports, and performs truthful validation
 * (rejecting mechanisms that fail to improve over noisy baseline).
 */
object KnowledgeExtractor {

    private val equationRegex = Regex(
        """([A-Za-z_][A-Za-z0-9_\[\]\(\)]{0,18}\s*[:=]\s*[^.;\n]{3,90})|([∑∫∂Δ∇][^\n.;]{3,65})"""
    )

    private val causalRegex = Regex(
        """([A-Za-z_][A-Za-z0-9_ ]{2,22})\s*(?:->|=>|causes|drives|modulates|depends on|imports)\s*([A-Za-z_][A-Za-z0-9_ ]{2,22})""",
        RegexOption.IGNORE_CASE
    )

    private val codeFuncRegex = Regex(
        """(?:fun|def|function)\s+([A-Za-z_][A-Za-z0-9_]{1,32})\s*\("""
    )

    private val keywordMap: List<Pair<List<String>, PrimitiveKind>> = listOf(
        listOf("kalman", "covariance", "state estimation", "state-space") to PrimitiveKind.KALMAN_1D,
        listOf("entropy", "shannon", "information", "kullback", "mutual info") to PrimitiveKind.SHANNON_ENTROPY,
        listOf("granger", "causal", "causality", "lag", "directed") to PrimitiveKind.GRANGER_COUPLING,
        listOf("fourier", "spectral", "frequency", "harmonic", "dft", "fft") to PrimitiveKind.DFT_RESONANCE,
        listOf("pid", "feedback", "setpoint", "homeostasis", "control", "regulator") to PrimitiveKind.PID_REGULATOR,
        listOf("anomaly", "outlier", "spike", "mad", "robust", "fault") to PrimitiveKind.SPIKE_DETECTOR,
        listOf("exponential", "ema", "low-pass", "filter", "smooth") to PrimitiveKind.EMA_SMOOTH,
        listOf("moving average", "window", "rolling", "kernel") to PrimitiveKind.MOVING_AVERAGE,
        listOf("z-score", "standardize", "normalize", "variance") to PrimitiveKind.Z_SCORE_NORM,
        listOf("derivative", "gradient", "velocity", "rate of change", "difference") to PrimitiveKind.FIRST_DIFFERENCE,
        listOf("integral", "accumulate", "leaky", "membrane", "potential") to PrimitiveKind.CUMULATIVE_INTEGRAL,
        listOf("regression", "trend", "least squares", "linear", "fit") to PrimitiveKind.LINEAR_TREND,
        listOf("logistic", "sigmoid", "activation", "threshold", "gate", "hebbian") to PrimitiveKind.LOGISTIC_NONLINEAR,
        listOf("clamp", "bound", "invariant", "safety", "stability") to PrimitiveKind.CLAMP_STABILIZER
    )

    fun extractAndValidate(
        id: String,
        title: String,
        sourceType: KnowledgeSourceType,
        sourceRef: String,
        rawText: String,
        hintDomain: String? = null
    ): ExtractedKnowledge {
        val normalized = rawText.replace("\r", "\n").trim()
        val lower = normalized.lowercase()

        // 1. Compile symbolic mathematical equations directly into executable ASTs
        val compiledEquations = EquationCompiler.extractAllCompiled(normalized)
        val equations = (compiledEquations.map { it.sourceEquation } +
            equationRegex.findAll(normalized).map { it.value.trim() }.filter { it.length in 5..90 })
            .distinct()
            .take(5)

        // 2. Extract code functions & causal/dependency edges
        val funcs = codeFuncRegex.findAll(normalized).map { "fn ${it.groupValues[1]}()" }.take(3).toList()
        val relations = (causalRegex.findAll(normalized)
            .map { "${it.groupValues[1].trim()} -> ${it.groupValues[2].trim()}" }
            .toList() + funcs)
            .distinct()
            .take(5)

        // 3. Map primitives: prioritize compiled AST expressions first, then keyword cues
        val keywordPrimitives = keywordMap
            .filter { (keys, _) -> keys.any { k -> lower.contains(k) } }
            .map { it.second }
            .distinct()

        val matchedPrimitives = buildList {
            if (compiledEquations.isNotEmpty()) add(PrimitiveKind.COMPILED_EXPRESSION)
            addAll(keywordPrimitives)
        }.distinct().ifEmpty {
            listOf(PrimitiveKind.EMA_SMOOTH, PrimitiveKind.Z_SCORE_NORM)
        }.take(4)

        val domain = hintDomain ?: inferDomain(lower, matchedPrimitives)

        // 4. Construct 2048-bit multiscale VSA hypervector representation
        val domainVec = Hypervector.fromSeed("domain::$domain")
        val titleVec = Hypervector.fromSeed("title::${title.lowercase()}")
        val astVecs = compiledEquations.mapIndexed { idx, eq ->
            Hypervector.fromSeed("ast::${eq.ast.toCanonicalString()}").permute(idx + 1)
        }
        val primVecs = matchedPrimitives.mapIndexed { idx, p ->
            Hypervector.fromSeed("prim::${p.name}").permute(idx + 3)
        }
        val relVecs = relations.mapIndexed { idx, r ->
            Hypervector.fromSeed("rel::$r").permute(idx + 7)
        }
        val combinedVec = Hypervector.bundle(
            listOf(domainVec, titleVec) + astVecs + primVecs + relVecs,
            "knowledge_$id"
        )

        // 5. Truthful validation gate using compiled ASTs when available
        val (status, score, note) = validateMechanism(
            primitives = matchedPrimitives,
            compiledEquation = compiledEquations.firstOrNull()
        )

        val summary = normalized
            .replace(Regex("\\s+"), " ")
            .take(260)
            .let { if (normalized.length > 260) "$it…" else it }

        return ExtractedKnowledge(
            id = id,
            title = title.trim(),
            sourceType = sourceType,
            sourceRef = sourceRef,
            domain = domain,
            summary = summary,
            equations = equations,
            mappedPrimitives = matchedPrimitives,
            causalRelations = relations,
            hypervector = combinedVec,
            validationStatus = status,
            validationScore = score,
            validationNotes = note
        )
    }

    /**
     * Compile and evaluate an arbitrary mathematical equation directly on [testInput]
     * without keyword lookup, returning exact numerical output + Klein Z2xZ2 duals
     * and truthful validation status.
     */
    fun probeEquation(rawEquation: String, testInput: DoubleArray): EquationProbeResult {
        val compiled = EquationCompiler.compile(rawEquation)
            ?: return EquationProbeResult(
                sourceEquation = rawEquation,
                canonicalAst = "Parse failed",
                compiledSuccessfully = false,
                outputSignal = DoubleArray(0),
                lastValue = Double.NaN,
                kleinDuals = emptyMap(),
                validationStatus = ValidationStatus.REJECTED,
                validationScore = 0.0,
                note = "Unsupported syntax; could not compile executable AST"
            )

        val output = compiled.execute(testInput)
        val kleinDuals = KleinSymmetry.entries.associateWith { sym ->
            val transformedAst = KleinComposer.transform(compiled.ast, sym)
            val outSym = CompiledEquation(rawEquation, transformedAst, compiled.maxLag, compiled.complexity)
                .execute(testInput)
            outSym.lastOrNull() ?: 0.0
        }
        val (status, score, note) = validateMechanism(
            primitives = listOf(PrimitiveKind.COMPILED_EXPRESSION),
            compiledEquation = compiled
        )
        return EquationProbeResult(
            sourceEquation = rawEquation,
            canonicalAst = compiled.ast.toCanonicalString(),
            compiledSuccessfully = true,
            outputSignal = output,
            lastValue = output.lastOrNull() ?: 0.0,
            kleinDuals = kleinDuals,
            validationStatus = status,
            validationScore = score,
            note = note
        )
    }

    /**
     * Truthful validation gate:
     * Executes the actual compiled equation AST (or candidate primitive graph) on a clean+noisy
     * benchmark. Strictly REJECTS mechanisms that perform worse than the raw noisy baseline
     * (`mseAfter >= baselineMse`) or violate finite numerical bounds.
     */
    fun validateMechanism(
        primitives: List<PrimitiveKind>,
        compiledEquation: CompiledEquation? = null
    ): Triple<ValidationStatus, Double, String> {
        if (primitives.isEmpty() && compiledEquation == null) {
            return Triple(ValidationStatus.REJECTED, 0.0, "No executable primitives or equations extracted")
        }

        val n = 48
        val clean = DoubleArray(n) { t -> sin(2.0 * PI * t / 16.0) + 0.3 * cos(2.0 * PI * t / 8.0) }
        val noisy = DoubleArray(n) { t -> clean[t] + ((t * 17 % 7) - 3) * 0.14 }
        val baselineMse = clean.indices.sumOf { (noisy[it] - clean[it]) * (noisy[it] - clean[it]) } / n

        val nodes = if (compiledEquation != null) {
            mutableListOf(
                GraphNode(
                    id = "ast_0",
                    kind = PrimitiveKind.COMPILED_EXPRESSION,
                    expressionSource = compiledEquation.sourceEquation
                )
            )
        } else {
            primitives.mapIndexed { idx, kind ->
                GraphNode("v_$idx", kind, paramA = 0.30, paramB = 0.08)
            }.toMutableList()
        }
        val edges = mutableListOf<GraphEdge>()
        for (i in 0 until nodes.size - 1) {
            edges.add(GraphEdge(nodes[i].id, nodes[i + 1].id, weight = 1.0))
        }
        val graph = MorphogenicGraph("val_${primitives.hashCode()}", "ValidationProbe", nodes, edges)

        val res = graph.execute(noisy, clean)
        if (!res.invariantsPassed) {
            return Triple(ValidationStatus.REJECTED, 0.05, "Failed numerical finiteness invariant")
        }

        // Truthful comparison against raw noisy baseline:
        // If mseAfter >= baselineMse, mechanism degraded the signal -> strictly REJECTED!
        if (res.mseAgainstTarget >= baselineMse) {
            val degradedRatio = (baselineMse / max(1e-6, res.mseAgainstTarget)).coerceIn(0.05, 0.34)
            return Triple(
                ValidationStatus.REJECTED,
                degradedRatio,
                "Rejected: MSE ${"%.4f".format(res.mseAgainstTarget)} >= noisy baseline ${"%.4f".format(baselineMse)}"
            )
        }

        val improvement = ((baselineMse - res.mseAgainstTarget) / max(1e-6, baselineMse)).coerceIn(0.0, 1.0)
        val score = (0.45 + 0.54 * improvement).coerceIn(0.0, 0.99)
        val tag = if (compiledEquation != null) "Compiled AST" else "${primitives.size} primitives"

        return if (score >= 0.55) {
            Triple(
                ValidationStatus.VALIDATED,
                score,
                "Verified $tag: MSE ${"%.4f".format(res.mseAgainstTarget)} < baseline ${"%.4f".format(baselineMse)} (-${(improvement * 100).toInt()}%)"
            )
        } else {
            Triple(
                ValidationStatus.EXPERIMENTAL,
                score,
                "Marginal gain (-${(improvement * 100).toInt()}% MSE); needs adaptation"
            )
        }
    }

    private fun inferDomain(lower: String, primitives: List<PrimitiveKind>): String = when {
        lower.contains("autopoie") || lower.contains("morphogen") -> "Morphogenesis & Autopoiesis"
        lower.contains("hyperdimensional") || lower.contains("symbolic") -> "Hyperdimensional Computing"
        lower.contains("kalman") || lower.contains("pid") || lower.contains("control") -> "Cybernetics & Control"
        lower.contains("entropy") || lower.contains("free energy") || lower.contains("predictive") -> "Information & Predictive Coding"
        lower.contains("granger") || lower.contains("causal") -> "Causal Systems"
        else -> primitives.firstOrNull()?.domain ?: "Computational Systems"
    }
}

/**
 * Real HTTP RAG client querying arXiv Atom API and GitHub Contents + Search APIs
 * (pulling actual READMEs and source files, not metadata alone) with zero LLMs or paid keys.
 */
class RagNetworkClient {
    private val client = OkHttpClient.Builder()
        .connectTimeout(8, TimeUnit.SECONDS)
        .readTimeout(10, TimeUnit.SECONDS)
        .build()

    suspend fun searchArxiv(query: String, maxResults: Int = 4): RagFetchResult =
        withContext(Dispatchers.IO) {
            runCatching {
                val encoded = URLEncoder.encode(query.trim(), "UTF-8")
                val url = "https://export.arxiv.org/api/query?search_query=all:$encoded&start=0&max_results=$maxResults"
                val req = Request.Builder()
                    .url(url)
                    .header("User-Agent", "MorphoSwarm-Android/1.0")
                    .build()
                client.newCall(req).execute().use { resp ->
                    if (!resp.isSuccessful) {
                        return@withContext RagFetchResult.OfflineOrError("arXiv HTTP ${resp.code}")
                    }
                    val xml = resp.body?.string().orEmpty()
                    val parsed = parseArxivAtom(xml)
                    if (parsed.isEmpty()) {
                        RagFetchResult.OfflineOrError("No arXiv papers matched \"$query\"")
                    } else {
                        RagFetchResult.Success(parsed)
                    }
                }
            }.getOrElse { err ->
                RagFetchResult.OfflineOrError("Offline or unreachable (${err.javaClass.simpleName})")
            }
        }

    suspend fun searchGitHub(query: String, maxResults: Int = 3): RagFetchResult =
        withContext(Dispatchers.IO) {
            runCatching {
                val encoded = URLEncoder.encode(query.trim(), "UTF-8")
                val url = "https://api.github.com/search/repositories?q=$encoded&sort=stars&per_page=$maxResults"
                val req = Request.Builder()
                    .url(url)
                    .header("Accept", "application/vnd.github+json")
                    .header("User-Agent", "MorphoSwarm-Android/1.0")
                    .build()
                client.newCall(req).execute().use { resp ->
                    if (!resp.isSuccessful) {
                        return@withContext RagFetchResult.OfflineOrError("GitHub HTTP ${resp.code}")
                    }
                    val jsonText = resp.body?.string().orEmpty()
                    val root = JSONObject(jsonText)
                    val items = root.optJSONArray("items") ?: return@withContext RagFetchResult.OfflineOrError("Empty GitHub response")
                    val results = mutableListOf<ExtractedKnowledge>()
                    for (i in 0 until items.length()) {
                        val repo = items.getJSONObject(i)
                        val fullName = repo.optString("full_name", "repo_$i")
                        val desc = repo.optString("description", "")
                        val htmlUrl = repo.optString("html_url", "")
                        val lang = repo.optString("language", "Code")

                        // Fetch actual README & top code file from repository contents
                        val repoSourceSnippet = fetchRepoSourceAndReadme(fullName)
                        val combined = "$fullName ($lang). $desc\n$repoSourceSnippet"
                        results.add(
                            KnowledgeExtractor.extractAndValidate(
                                id = "gh_${fullName.hashCode()}",
                                title = fullName,
                                sourceType = KnowledgeSourceType.GITHUB,
                                sourceRef = htmlUrl,
                                rawText = combined,
                                hintDomain = "$lang Source Repository"
                            )
                        )
                    }
                    RagFetchResult.Success(results)
                }
            }.getOrElse { err ->
                RagFetchResult.OfflineOrError("Offline or unreachable (${err.javaClass.simpleName})")
            }
        }

    private fun fetchRepoSourceAndReadme(fullName: String): String {
        val sb = StringBuilder()
        runCatching {
            val contentsUrl = "https://api.github.com/repos/$fullName/contents"
            val req = Request.Builder()
                .url(contentsUrl)
                .header("Accept", "application/vnd.github+json")
                .header("User-Agent", "MorphoSwarm-Android/1.0")
                .build()
            client.newCall(req).execute().use { resp ->
                if (!resp.isSuccessful) return@runCatching
                val arr = JSONArray(resp.body?.string().orEmpty())
                val interesting = mutableListOf<String>()
                for (i in 0 until arr.length()) {
                    val f = arr.getJSONObject(i)
                    val name = f.optString("name", "")
                    val downloadUrl = f.optString("download_url", "")
                    if (downloadUrl.isNotBlank() && (
                            name.equals("README.md", true) ||
                                name.endsWith(".py") ||
                                name.endsWith(".js") ||
                                name.endsWith(".kt") ||
                                name.endsWith(".ts")
                            )
                    ) {
                        interesting.add(downloadUrl)
                    }
                }
                interesting.take(2).forEach { dlUrl ->
                    runCatching {
                        val fileReq = Request.Builder().url(dlUrl).header("User-Agent", "MorphoSwarm-Android/1.0").build()
                        client.newCall(fileReq).execute().use { fResp ->
                            if (fResp.isSuccessful) {
                                sb.append("\n").append(fResp.body?.string().orEmpty().take(2500))
                            }
                        }
                    }
                }
            }
        }
        return sb.toString()
    }

    private fun parseArxivAtom(xml: String): List<ExtractedKnowledge> {
        val results = mutableListOf<ExtractedKnowledge>()
        val parser = Xml.newPullParser()
        parser.setInput(StringReader(xml))
        var event = parser.eventType
        var inEntry = false
        var tag = ""
        var title = ""
        var summary = ""
        var idUrl = ""

        while (event != XmlPullParser.END_DOCUMENT) {
            when (event) {
                XmlPullParser.START_TAG -> {
                    tag = parser.name ?: ""
                    if (tag == "entry") {
                        inEntry = true
                        title = ""
                        summary = ""
                        idUrl = ""
                    }
                }
                XmlPullParser.TEXT -> {
                    if (inEntry) {
                        when (tag) {
                            "title" -> title += parser.text
                            "summary" -> summary += parser.text
                            "id" -> idUrl += parser.text
                        }
                    }
                }
                XmlPullParser.END_TAG -> {
                    if (parser.name == "entry" && inEntry) {
                        inEntry = false
                        val cleanTitle = title.replace(Regex("\\s+"), " ").trim()
                        val cleanSummary = summary.replace(Regex("\\s+"), " ").trim()
                        if (cleanTitle.isNotBlank()) {
                            results.add(
                                KnowledgeExtractor.extractAndValidate(
                                    id = "arxiv_${cleanTitle.hashCode()}",
                                    title = cleanTitle,
                                    sourceType = KnowledgeSourceType.ARXIV,
                                    sourceRef = idUrl.trim(),
                                    rawText = "$cleanTitle\n$cleanSummary"
                                )
                            )
                        }
                    }
                    tag = ""
                }
            }
            event = parser.next()
        }
        return results
    }
}

object OfflineKnowledgeCorpus {
    fun seedArtifacts(): List<ExtractedKnowledge> = listOf(
        KnowledgeExtractor.extractAndValidate(
            id = "seed_kanerva_hdc",
            title = "Hyperdimensional Computing & Vector Symbolic Architectures",
            sourceType = KnowledgeSourceType.OFFLINE_CORPUS,
            sourceRef = "corpus://kanerva-2009-vsa",
            rawText = "High-dimensional binary spatter codes encode compositional symbols via XOR binding and majority bundling.\n" +
                "y[t] = 0.35 * x[t] + 0.65 * y[t-1]\n" +
                "Role -> Filler -> Composite Associative Memory. Clamp safety invariant bounds projection.",
            hintDomain = "Hyperdimensional Computing"
        ),
        KnowledgeExtractor.extractAndValidate(
            id = "seed_kalman_filter",
            title = "Recursive Optimal State Estimation (Kalman Filter)",
            sourceType = KnowledgeSourceType.OFFLINE_CORPUS,
            sourceRef = "corpus://kalman-1960-state",
            rawText = "Kalman state estimation fuses noisy measurements with a linear predictive transition model.\n" +
                "y[t] = 0.25 * x[t] + 0.75 * y[t-1]\n" +
                "Covariance update -> Kalman gain -> denoised state.",
            hintDomain = "State Estimation"
        ),
        KnowledgeExtractor.extractAndValidate(
            id = "seed_ma_two_point",
            title = "2-Point Finite Impulse Moving Average",
            sourceType = KnowledgeSourceType.OFFLINE_CORPUS,
            sourceRef = "corpus://fir-2pt-avg",
            rawText = "Two-tap finite impulse response smoothing equation:\n" +
                "y[t] = (x[t] + x[t-1]) / 2\n" +
                "Input[t] -> Delay[t-1] -> Average Filter",
            hintDomain = "Signal Processing"
        ),
        KnowledgeExtractor.extractAndValidate(
            id = "seed_ma_four_point",
            title = "4-Point Finite Impulse Moving Average",
            sourceType = KnowledgeSourceType.OFFLINE_CORPUS,
            sourceRef = "corpus://fir-4pt-avg",
            rawText = "Four-tap finite impulse response smoothing equation:\n" +
                "y[t] = (x[t] + x[t-1] + x[t-2] + x[t-3]) / 4\n" +
                "Window[4] -> Noise Attenuation -> Smooth Signal",
            hintDomain = "Signal Processing"
        ),
        KnowledgeExtractor.extractAndValidate(
            id = "seed_friston_fep",
            title = "Predictive Processing & Variational Free Energy",
            sourceType = KnowledgeSourceType.OFFLINE_CORPUS,
            sourceRef = "corpus://friston-free-energy",
            rawText = "Biological self-organization minimizes prediction error and Shannon information entropy.\n" +
                "y[t] = 0.2 * x[t] + 0.5 * x[t-1] + 0.3 * y[t-1]\n" +
                "Prediction error -> derivative gradient -> latent state update.",
            hintDomain = "Information & Predictive Coding"
        ),
        KnowledgeExtractor.extractAndValidate(
            id = "seed_pid_autopoiesis",
            title = "Autopoietic Homeostasis via PID & Leaky Integration",
            sourceType = KnowledgeSourceType.OFFLINE_CORPUS,
            sourceRef = "corpus://varela-maturana-pid",
            rawText = "Autopoietic organisms maintain internal organization against perturbations via feedback control.\n" +
                "y[t] = 0.4 * x[t] + 0.3 * x[t-1] + 0.3 * y[t-1]\n" +
                "Error -> leaky integral -> PID homeostasis regulator.",
            hintDomain = "Morphogenesis & Autopoiesis"
        )
    )
}
