package com.example.core.semantic

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.pdf.PdfRenderer
import android.net.Uri
import android.os.ParcelFileDescriptor
import java.io.ByteArrayOutputStream
import java.util.zip.Inflater
import java.util.zip.ZipInputStream
import kotlin.math.abs

enum class AdventureGenre(val label: String, val toneHint: String) {
  COMEDY("Comedy", "wry irony, physical mishaps, absurd misunderstandings"),
  DRAMA("Drama", "high emotional stakes, loyalty tests, quiet revelations"),
  ACTION("Action", "kinetic chases, narrow escapes, decisive confrontation"),
  FANTASY("Fantasy", "arcane resonance, living architecture, mythic trials"),
  MYSTERY("Mystery", "hidden motives, locked rooms, forensic clues"),
  ROMANCE("Romance", "electromagnetic chemistry, unspoken tension, shared shelter"),
  SCI_FI("Sci-Fi", "orbital mechanics, astrolabe telemetry, temporal anomalies"),
  SURVIVAL("Survival", "weather exposure, scarce energy, improvisational shelter"),
  EXPLORATION("Exploration", "uncharted thresholds, cartographic landmarks, discovery"),
  LIFE_SIM("Life Sim", "daily rituals, neighborhood banter, hearth & craft"),
}

enum class AdaptationMode(val label: String) {
  ORIGINAL("Original Seed"),
  INSPIRED("Inspired Transformation"),
  ADAPTATION("Authorized Adaptation"),
  CONTINUATION("Narrative Continuation"),
  FUSION("Multi-Source Fusion"),
}

data class InspirationSource(
  val id: String,
  val title: String,
  val kind: String, // "Prompt", "TXT/MD", "EPUB", "PDF", "Image"
  val extractedText: String,
  val extractedKeywords: List<String>,
  val extractedEntities: List<String>,
  val paletteHexes: List<Int> = emptyList(),
  val wordCount: Int = 0,
)

object DocumentIngestor {

  fun fromTextPrompt(title: String, prompt: String): InspirationSource {
    val clean = prompt.trim()
    val entities = extractProperNouns(clean)
    val keywords = extractKeywords(clean)
    return InspirationSource(
      id = "src_${abs(title.hashCode() * 31 + clean.hashCode())}",
      title = title.ifBlank { "Original Prompt" },
      kind = "Prompt",
      extractedText = clean,
      extractedKeywords = keywords,
      extractedEntities = entities,
      wordCount = clean.split(Regex("\\s+")).count { it.isNotBlank() },
    )
  }

  fun ingestDocumentUri(context: Context, uri: Uri, displayName: String): InspirationSource {
    val mime = context.contentResolver.getType(uri).orEmpty().lowercase()
    val lowerName = displayName.lowercase()
    return when {
      lowerName.endsWith(".epub") || mime.contains("epub") -> ingestEpub(context, uri, displayName)
      lowerName.endsWith(".pdf") || mime.contains("pdf") -> ingestPdf(context, uri, displayName)
      mime.startsWith("image/") || lowerName.endsWith(".png") || lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg") ->
        ingestImage(context, uri, displayName)
      else -> ingestPlainText(context, uri, displayName)
    }
  }

  fun ingestImageUri(context: Context, uri: Uri, displayName: String): InspirationSource =
    ingestImage(context, uri, displayName)

  private fun ingestPlainText(context: Context, uri: Uri, name: String): InspirationSource {
    val text = context.contentResolver.openInputStream(uri)?.use { stream ->
      stream.bufferedReader().readText()
    }.orEmpty().take(120_000)
    return InspirationSource(
      id = "src_${abs(name.hashCode() + text.hashCode())}",
      title = name,
      kind = if (name.endsWith(".md", true)) "Markdown" else "Text",
      extractedText = text,
      extractedKeywords = extractKeywords(text),
      extractedEntities = extractProperNouns(text),
      wordCount = text.split(Regex("\\s+")).count { it.isNotBlank() },
    )
  }

  /** Local EPUB ZIP + XHTML/HTML extractor (mirrors epub.js structural extraction without JS/network). */
  private fun ingestEpub(context: Context, uri: Uri, name: String): InspirationSource {
    val sb = StringBuilder()
    context.contentResolver.openInputStream(uri)?.use { raw ->
      ZipInputStream(raw).use { zip ->
        var entry = zip.nextEntry
        while (entry != null && sb.length < 120_000) {
          val ename = entry.name.lowercase()
          if (!entry.isDirectory && (ename.endsWith(".xhtml") || ename.endsWith(".html") || ename.endsWith(".htm"))) {
            val bytes = readZipEntryBounded(zip, 80_000)
            val html = bytes.toString(Charsets.UTF_8)
            val stripped = stripHtmlTags(html)
            if (stripped.length > 30) {
              sb.append(stripped).append("\n\n")
            }
          }
          zip.closeEntry()
          entry = zip.nextEntry
        }
      }
    }
    val text = sb.toString().trim()
    return InspirationSource(
      id = "src_${abs(name.hashCode() + text.hashCode())}",
      title = name,
      kind = "EPUB",
      extractedText = text,
      extractedKeywords = extractKeywords(text),
      extractedEntities = extractProperNouns(text),
      wordCount = text.split(Regex("\\s+")).count { it.isNotBlank() },
    )
  }

  /**
   * Local PDF text-stream & visual fallback extractor:
   * 1) Decompresses FlateDecode content streams and parses PDF text operators (Tj / TJ).
   * 2) Uses Android PdfRenderer to sample dominant visual palette from page 0.
   */
  private fun ingestPdf(context: Context, uri: Uri, name: String): InspirationSource {
    val bytes = context.contentResolver.openInputStream(uri)?.use { it.readBytes().take(2_500_000).toByteArray() } ?: ByteArray(0)
    val extracted = extractPdfText(bytes)
    val palette = samplePdfPalette(context, uri)
    val effectiveText = extracted.ifBlank {
      "Visual manuscript from $name featuring geometric composition, nocturnal contrast, and tonal architecture."
    }
    return InspirationSource(
      id = "src_${abs(name.hashCode() + effectiveText.hashCode())}",
      title = name,
      kind = "PDF",
      extractedText = effectiveText.take(120_000),
      extractedKeywords = extractKeywords(effectiveText),
      extractedEntities = extractProperNouns(effectiveText),
      paletteHexes = palette,
      wordCount = effectiveText.split(Regex("\\s+")).count { it.isNotBlank() },
    )
  }

  private fun ingestImage(context: Context, uri: Uri, name: String): InspirationSource {
    val bitmap = context.contentResolver.openInputStream(uri)?.use { stream ->
      val opts = BitmapFactory.Options().apply { inSampleSize = 4 }
      BitmapFactory.decodeStream(stream, null, opts)
    }
    val palette = if (bitmap != null) sampleBitmapPalette(bitmap) else emptyList()
    val brightness = if (bitmap != null) averageBrightness(bitmap) else 0.5f
    bitmap?.recycle()
    val moodDesc = when {
      brightness < 0.35f -> "nocturnal shadow-lit sanctuary with luminous brass accents and deep mysteries"
      brightness > 0.72f -> "sunlit coastal terrace with crisp shadows, windswept banners, and open horizons"
      else -> "twilight courtyard of weathered stone, warm lanterns, and quiet intrigue"
    }
    val text = "Visual inspiration from $name evoking a $moodDesc."
    return InspirationSource(
      id = "src_${abs(name.hashCode() + palette.hashCode())}",
      title = name,
      kind = "Image",
      extractedText = text,
      extractedKeywords = extractKeywords(text),
      extractedEntities = listOf(name.substringBeforeLast('.').replace('_', ' ').replace('-', ' ')),
      paletteHexes = palette,
      wordCount = text.split(Regex("\\s+")).count { it.isNotBlank() },
    )
  }

  private fun readZipEntryBounded(zip: ZipInputStream, maxBytes: Int): ByteArray {
    val out = ByteArrayOutputStream()
    val buf = ByteArray(4096)
    var total = 0
    while (total < maxBytes) {
      val n = zip.read(buf)
      if (n <= 0) break
      out.write(buf, 0, n)
      total += n
    }
    return out.toByteArray()
  }

  fun stripHtmlTags(html: String): String {
    return html
      .replace(Regex("<script[^>]*>[\\s\\S]*?</script>", RegexOption.IGNORE_CASE), " ")
      .replace(Regex("<style[^>]*>[\\s\\S]*?</style>", RegexOption.IGNORE_CASE), " ")
      .replace(Regex("<[^>]+>"), " ")
      .replace("&nbsp;", " ")
      .replace("&amp;", "&")
      .replace("&lt;", "<")
      .replace("&gt;", ">")
      .replace("&quot;", "\"")
      .replace(Regex("\\s+"), " ")
      .trim()
  }

  fun extractPdfText(pdfBytes: ByteArray): String {
    if (pdfBytes.isEmpty()) return ""
    val rawLatin = pdfBytes.toString(Charsets.ISO_8859_1)
    val sb = StringBuilder()

    // Extract uncompressed literal strings inside BT...ET or stream blocks
    appendPdfLiterals(rawLatin, sb)

    // Decompress FlateDecode streams
    var searchIdx = 0
    while (searchIdx < rawLatin.length && sb.length < 100_000) {
      val streamStart = rawLatin.indexOf("stream", searchIdx)
      if (streamStart < 0) break
      var dataStart = streamStart + 6
      if (dataStart < rawLatin.length && rawLatin[dataStart] == '\r') dataStart++
      if (dataStart < rawLatin.length && rawLatin[dataStart] == '\n') dataStart++
      val streamEnd = rawLatin.indexOf("endstream", dataStart)
      if (streamEnd <= dataStart) break
      val sliceLen = (streamEnd - dataStart).coerceAtMost(262_144)
      val slice = pdfBytes.copyOfRange(dataStart, dataStart + sliceLen)
      tryDecompressFlate(slice)?.let { decoded ->
        appendPdfLiterals(decoded, sb)
      }
      searchIdx = streamEnd + 9
    }
    return sb.toString().replace(Regex("\\s+"), " ").trim()
  }

  private fun tryDecompressFlate(data: ByteArray): String? {
    return try {
      val inflater = Inflater()
      inflater.setInput(data)
      val out = ByteArrayOutputStream()
      val buf = ByteArray(4096)
      var rounds = 0
      while (!inflater.finished() && rounds < 64) {
        val count = inflater.inflate(buf)
        if (count == 0) {
          if (inflater.needsInput() || inflater.needsDictionary()) break
        } else {
          out.write(buf, 0, count)
        }
        rounds++
      }
      inflater.end()
      val str = out.toString(Charsets.ISO_8859_1.name())
      if (str.contains("Tj") || str.contains("TJ") || str.contains("BT")) str else null
    } catch (_: Throwable) {
      null
    }
  }

  private fun appendPdfLiterals(content: String, sb: StringBuilder) {
    val tjRegex = Regex("\\(([^()\\\\]{2,140})\\)\\s*Tj")
    for (m in tjRegex.findAll(content)) {
      val clean = m.groupValues[1].filter { it.code in 32..126 }
      if (clean.any { it.isLetter() }) sb.append(clean).append(' ')
    }
    val tjArrRegex = Regex("\\[([^\\]]{3,320})\\]\\s*TJ")
    val innerParen = Regex("\\(([^()\\\\]{1,80})\\)")
    for (arr in tjArrRegex.findAll(content)) {
      for (part in innerParen.findAll(arr.groupValues[1])) {
        val clean = part.groupValues[1].filter { it.code in 32..126 }
        sb.append(clean)
      }
      sb.append(' ')
    }
  }

  private fun samplePdfPalette(context: Context, uri: Uri): List<Int> {
    var pfd: ParcelFileDescriptor? = null
    return try {
      pfd = context.contentResolver.openFileDescriptor(uri, "r") ?: return emptyList()
      PdfRenderer(pfd).use { renderer ->
        if (renderer.pageCount <= 0) return emptyList()
        renderer.openPage(0).use { page ->
          val bmp = Bitmap.createBitmap(64, 64, Bitmap.Config.ARGB_8888)
          page.render(bmp, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY)
          val pal = sampleBitmapPalette(bmp)
          bmp.recycle()
          pal
        }
      }
    } catch (_: Throwable) {
      emptyList()
    } finally {
      try { pfd?.close() } catch (_: Throwable) {}
    }
  }

  private fun sampleBitmapPalette(bmp: Bitmap): List<Int> {
    val colors = mutableListOf<Int>()
    val stepX = (bmp.width / 4).coerceAtLeast(1)
    val stepY = (bmp.height / 4).coerceAtLeast(1)
    for (y in stepY / 2 until bmp.height step stepY) {
      for (x in stepX / 2 until bmp.width step stepX) {
        colors.add(bmp.getPixel(x, y))
      }
    }
    return colors.distinct().take(6)
  }

  private fun averageBrightness(bmp: Bitmap): Float {
    var sum = 0f
    var count = 0
    val stepX = (bmp.width / 8).coerceAtLeast(1)
    val stepY = (bmp.height / 8).coerceAtLeast(1)
    for (y in 0 until bmp.height step stepY) {
      for (x in 0 until bmp.width step stepX) {
        val c = bmp.getPixel(x, y)
        val r = (c shr 16 and 0xFF) / 255f
        val g = (c shr 8 and 0xFF) / 255f
        val b = (c and 0xFF) / 255f
        sum += 0.299f * r + 0.587f * g + 0.114f * b
        count++
      }
    }
    return if (count > 0) sum / count else 0.5f
  }

  fun extractProperNouns(text: String): List<String> {
    val stop = setOf(
      "The", "And", "But", "When", "Where", "What", "Why", "Who", "This", "That", "There",
      "Their", "After", "Before", "Chapter", "Once", "Upon", "They", "Then", "With", "From",
      "Into", "Visual", "Inspiration",
    )
    val matches = Regex("\\b[A-Z][a-z]{2,16}\\b").findAll(text).map { it.value }.toList()
    return matches
      .filter { it !in stop }
      .groupingBy { it }
      .eachCount()
      .entries
      .sortedByDescending { it.value }
      .map { it.key }
      .take(12)
  }

  fun extractKeywords(text: String): List<String> {
    val stop = setOf(
      "the", "and", "for", "that", "with", "this", "from", "into", "were", "was", "are", "have",
      "had", "has", "not", "but", "they", "their", "them", "she", "her", "his", "him", "you",
      "your", "about", "there", "which", "when", "what", "where", "who", "why", "will", "would",
      "could", "should", "been", "being", "than", "then", "some", "more", "very", "just",
    )
    return Regex("\\b[a-z]{4,14}\\b")
      .findAll(text.lowercase())
      .map { it.value }
      .filter { it !in stop }
      .groupingBy { it }
      .eachCount()
      .entries
      .sortedByDescending { it.value }
      .map { it.key }
      .take(24)
  }

  val CURATED_PRESETS: List<Pair<String, InspirationSource>> = listOf(
    "Brass Lighthouse of Gate 19" to fromTextPrompt(
      "Brass Lighthouse of Gate 19",
      "At the tidal crossroads of Meridian Harbor, Keeper Vesper tends a clockwork lighthouse whose " +
        "rotating prism opens locked attic doors whenever two visitors disagree loudly. Cartographer " +
        "Orin arrives clutching a soaked teacup and a missing clock-hand, pursued by a gossiping " +
        "pelican and a council of polite smugglers who insist every secret must be negotiated over chairs.",
    ),
    "Alice's Clockwork Tea-Paradox" to fromTextPrompt(
      "Alice's Clockwork Tea-Paradox",
      "In a crooked observatory orchard, young Mira and the Brass Hare debate why Tuesday arrived " +
        "behind the pantry door while the Duchess's armchair refuses to let dishonest guests sit down. " +
        "Every riddle spoken aloud reshapes the garden hedges and swaps the teacups' flavors between " +
        "laughter, nostalgia, and sudden heroic daring.",
    ),
    "Tzolskin Starfarer Sanctuary" to fromTextPrompt(
      "Tzolskin Starfarer Sanctuary",
      "A stranded orbital survey team led by Navigator Kael and Botanist Sola builds a living cedar " +
        "outpost on an exoplanet whose crystalline mesas hum in 260-day harmonic cycles. When the " +
        "observatory airlock jams during an amber meteor shower, survival depends on decoding ancient " +
        "stone chairs, trusting intuition, and mending a fractured alliance.",
    ),
  )
}
