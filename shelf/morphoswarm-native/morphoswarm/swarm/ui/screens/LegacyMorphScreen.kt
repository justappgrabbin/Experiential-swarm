package com.example.swarm.ui.screens

import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import org.json.JSONTokener

private val pages = listOf("Synthia-Living-Organism.html", "Synthia-Morphment.html", "Morphment-Relationships.html", "semantic-state-space.html", "rules.html")
private val labels = listOf("Organism", "Morphment", "Relations", "Space", "Rules")
private const val origin = "https://morph.local/"

@Composable
fun LegacyMorphScreen(onIngest: (String, String) -> Unit) {
    val context = LocalContext.current
    var page by rememberSaveable { mutableStateOf(0) }
    var status by remember { mutableStateOf("") }
    val web = remember {
        WebView(context).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                    !request.url.toString().startsWith(origin)
                override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse {
                    val url = request.url
                    val name = url.path?.removePrefix("/") ?: ""
                    if (url.scheme == "https" && url.host == "morph.local" && name in pages + listOf("bantu-spacetime-rules.js", "black-book-lexicon.js")) {
                        return WebResourceResponse(if (name.endsWith(".js")) "text/javascript" else "text/html", "UTF-8", context.assets.open("morph/$name"))
                    }
                    return WebResourceResponse("text/plain", "UTF-8", 403, "Blocked", emptyMap(), "Offline only".byteInputStream())
                }
            }
        }
    }
    DisposableEffect(web) { onDispose { web.stopLoading(); web.destroy() } }
    LaunchedEffect(page) { status = ""; web.loadUrl(origin + pages[page]) }
    Column(Modifier.fillMaxSize()) {
        ScrollableTabRow(selectedTabIndex = page) {
            labels.forEachIndexed { i, label -> Tab(selected = page == i, onClick = { page = i }, text = { Text(label) }) }
        }
        if (page == 0) {
            Button(onClick = {
                web.evaluateJavascript("typeof window.synthiaObservation === 'function' ? JSON.stringify(window.synthiaObservation()) : null") { raw ->
                    val value = runCatching { JSONTokener(raw).nextValue() as? String }.getOrNull()
                    if (value.isNullOrBlank() || value.length > 500000) status = "Snapshot unavailable or too large"
                    else { onIngest("Living organism observation", value); status = "Observation submitted to native knowledge engine" }
                }
            }) { Text("Learn from living organism") }
        }
        if (status.isNotEmpty()) Text(status, modifier = Modifier.padding(8.dp))
        AndroidView(factory = { web }, modifier = Modifier.weight(1f).fillMaxWidth())
    }
}
