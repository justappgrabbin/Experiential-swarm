package com.example.ui.screens

import android.annotation.SuppressLint
import android.webkit.*
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.viewinterop.AndroidView
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.example.engine.TwinSwarmProposal
import java.io.ByteArrayInputStream
import java.security.MessageDigest
import org.json.JSONObject

@Composable
internal fun LocalSwarmEntry(uid: String, proposal: TwinSwarmProposal) {
    if (!proposal.acceptedBySwarmBus || proposal.sourceTwin.entityId != uid) return
    var open by remember(uid, proposal) { mutableStateOf(false) }
    OutlinedButton(onClick = { open = true }) { Text("Open local learning swarm") }
    if (open) Dialog(onDismissRequest = { open = false },
        properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Surface(modifier = Modifier.fillMaxSize()) {
            Column(Modifier.safeDrawingPadding()) {
                TextButton(onClick = { open = false }) { Text("Close swarm") }
                LocalSwarmView(uid, proposal, Modifier.fillMaxWidth().weight(1f))
            }
        }
    }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
private fun LocalSwarmView(uid: String, proposal: TwinSwarmProposal, modifier: Modifier) {
    val context = LocalContext.current
    val view = remember(uid, proposal) {
        val key = MessageDigest.getInstance("SHA-256").digest(uid.toByteArray())
            .joinToString("") { "%02x".format(it) }
        val url = "https://u${key.take(32)}.${key.drop(32)}.invalid/swarm"
        val address = JSONObject.quote(proposal.targetAddress.uri)
        val text = JSONObject.quote(proposal.intentSummary)
        val confirm = proposal.requiresExplicitHumanApproval
        WebView(context).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            settings.blockNetworkLoads = true
            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest) = true
                override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse =
                    if (request.isForMainFrame && request.url.toString() == url)
                        WebResourceResponse("text/html", "UTF-8", context.assets.open("Synthia-Swarm.html"))
                    else WebResourceResponse("text/plain", "UTF-8", ByteArrayInputStream(byteArrayOf()))
                override fun onPageFinished(view: WebView, finished: String) {
                    if (finished == url) view.evaluateJavascript("receiveProposal($address,$text,$confirm)", null)
                }
            }
            loadUrl(url)
        }
    }
    AndroidView(factory = { view }, modifier = modifier)
    DisposableEffect(view) { onDispose { view.stopLoading(); view.destroy() } }
}
