package com.synthia.synthianator

import android.app.Activity
import android.os.Bundle
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.view.View
import android.widget.*
import android.text.InputType
import com.example.core.autocode.MorphologySwarmEngine
import com.example.core.autocode.LocalResonanceNetwork
import com.example.core.autocode.MechanicSandbox
import com.example.core.ontology.HumanDesignChart
import com.example.core.ontology.HumanDesignEngine
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

class MainActivity : Activity() {
    private val bg = Color.rgb(20, 14, 24)
    private val panel = Color.rgb(47, 32, 51)
    private val foreground = Color.rgb(236, 215, 235)
    private val lime = Color.rgb(166, 226, 142)
    private lateinit var results: LinearLayout
    private var chart: HumanDesignChart? = null
    private var network: LocalResonanceNetwork? = null
    private lateinit var feedback: TextView
    private val tendencies = listOf("Humor", "Diplomacy", "Boldness", "Inquiry")
    private fun dp(n: Int) = (n * resources.displayMetrics.density).toInt()
    private fun text(s: String, size: Float = 16f, tint: Int = foreground): TextView =
        TextView(this).apply { this.text = s; textSize = size; setTextColor(tint); setPadding(0, dp(4), 0, dp(7)) }
    private fun group(): LinearLayout = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(dp(15),dp(13),dp(15),dp(13)); background = GradientDrawable().apply { setColor(panel); cornerRadius=dp(14).toFloat() } }
    private fun gap(parent: LinearLayout) { parent.addView(View(this), LinearLayout.LayoutParams(1,dp(12))) }
    private fun button(title: String, action: ()->Unit) = Button(this).apply { text = title; isAllCaps = false; setTextColor(lime); setOnClickListener { action() } }
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val root = LinearLayout(this).apply { orientation=LinearLayout.VERTICAL; setPadding(dp(20),dp(14),dp(20),dp(20)); setBackgroundColor(bg) }
        val scrolling = ScrollView(this).apply { setBackgroundColor(bg); addView(root); isFillViewport=true }
        setContentView(scrolling)
        scrolling.setOnApplyWindowInsetsListener { view, insets ->
            val bars = insets.systemWindowInsetTop
            view.setPadding(insets.systemWindowInsetLeft, bars, insets.systemWindowInsetRight, insets.systemWindowInsetBottom)
            insets
        }
        scrolling.requestApplyInsets()
        root.addView(text("Synthianator", 31f).apply { setTypeface(null, Typeface.BOLD) })
        root.addView(text("Native swarm · December 19 engine · offline", 14f, lime))
        gap(root)
        val form = group()
        root.addView(form)
        form.addView(text("Initialize swarm", 21f))
        val birthday = EditText(this).apply { hint="UTC date/time: 2000-01-01 12:00"; setSingleLine(); setTextColor(this@MainActivity.foreground); setHintTextColor(0xffb7a0ba.toInt()); inputType=InputType.TYPE_CLASS_TEXT }
        form.addView(birthday)
        val keywords = EditText(this).apply { hint="Input words, separated by commas"; setTextColor(this@MainActivity.foreground); setHintTextColor(0xffb7a0ba.toInt()) }
        form.addView(keywords)
        val seedField = EditText(this).apply { hint="Seed"; setText("77"); inputType=InputType.TYPE_CLASS_NUMBER or InputType.TYPE_NUMBER_FLAG_SIGNED; setTextColor(this@MainActivity.foreground) }
        form.addView(seedField)
        val status = text("Enter a UTC date and input to begin.",14f,lime)
        form.addView(status)
        form.addView(button("Generate addressed swarm") {
            try {
                val dt = LocalDateTime.parse(birthday.text.toString().trim(),DateTimeFormatter.ofPattern("uuuu-MM-dd HH:mm"))
                val epoch = HumanDesignEngine.birthDateToEpochDays(dt.year,dt.monthValue,dt.dayOfMonth,dt.hour,dt.minute)
                val c = HumanDesignEngine.generateChart("owner","Owner","Explorer","Local workspace",epoch)
                val seed = seedField.text.toString().toLong()
                val words = keywords.text.toString().split(",").map { it.trim() }.filter { it.isNotEmpty() }.take(32)
                val (state, net) = MorphologySwarmEngine.buildInfrastructure(seed,c,words)
                chart=c; network=net; results.removeAllViews()
                status.text="Swarm generated locally"
                val summary=group(); results.addView(summary)
                summary.addView(text("Swarm infrastructure",21f))
                summary.addView(text("${state.atoUnits.size} addressed units · ${state.wovenAssemblies.size} assemblies · ${state.synthesizedTools.size} tools",16f,lime))
                feedback=text(state.resonanceWeightsSummary,15f)
                summary.addView(feedback)
                for ((i,label) in tendencies.withIndex()) {
                    summary.addView(button("Reinforce " + label) {
                        net.reinforce(c,i,1f)
                        feedback.text=net.forward(c).mapIndexed { n,v -> "${tendencies[n]}=${"%.3f".format(v)}" }.joinToString(" · ")
                    })
                }
                gap(results)
                for (unit in state.atoUnits) {
                    val card=group(); results.addView(card)
                    card.addView(text(unit.symbol+" · "+unit.capabilityTag,19f,lime))
                    card.addView(text(unit.formKind))
                    card.addView(text(unit.address.toString(),13f))
                    gap(results)
                }
                for (a in state.wovenAssemblies) {
                    val card=group(); results.addView(card)
                    card.addView(text(a.title,19f,lime))
                    card.addView(text("Coherence ${"%.3f".format(a.coherence)}"))
                    card.addView(text(a.structuralRole))
                    card.addView(text(a.units.joinToString(" · ") { it.symbol }))
                    gap(results)
                }
                for (t in state.synthesizedTools) {
                    val card=group(); results.addView(card)
                    card.addView(text(t.name,19f,lime)); card.addView(text(t.effectSummary))
                    card.addView(text("Units: "+t.sourceUnits.joinToString(", ")))
                    gap(results)
                }
                val checks=group();results.addView(checks)
                checks.addView(text("Mechanic sandbox",20f))
                val report=text("Run the bundled mechanic checks.")
                checks.addView(button("Run formal checks") {
                    try {
                        val rules=MechanicSandbox.compileSemanticMechanics(seed,c,listOf("rule_base_door"))
                        val tests=MechanicSandbox.runFormalTests(rules,c)
                        report.text="${tests.count { it.passed }}/${tests.size} passed\n"+tests.joinToString("\n") { it.toString() }
                    } catch(e:Exception) { report.text=e.message ?: e.javaClass.simpleName }
                })
                checks.addView(report)
            } catch(e:Exception) { status.text="Input or engine error: "+(e.message ?: e.javaClass.simpleName) }
        })
        gap(root)
        results=LinearLayout(this).apply { orientation=LinearLayout.VERTICAL }
        root.addView(results)
    }
}
