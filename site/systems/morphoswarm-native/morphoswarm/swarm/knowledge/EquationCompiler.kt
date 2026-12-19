package com.example.swarm.knowledge

import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.exp
import kotlin.math.ln
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.sin
import kotlin.math.sqrt
import kotlin.math.tanh

/**
 * Real recursive-descent symbolic AST parser & CPU compiler for mathematical equations,
 * lag recurrences (x[t-k], y[t-k]), window aggregations, and nonlinear dynamics.
 *
 * Replaces keyword-only mapping with genuine executable instruction derivation:
 * e.g., `y[t] = (x[t] + x[t-1]) / 2` compiles to exact 2-point average,
 *       `y[t] = (x[t] + x[t-1] + x[t-2] + x[t-3]) / 4` compiles to exact 4-point average.
 */
sealed interface ExprAst {
    data class Literal(val value: Double) : ExprAst
    data class InputLag(val lag: Int, val channel: Char = 'x') : ExprAst // x[t - lag] or y[t - lag]
    data class IndexVar(val scale: Double = 1.0) : ExprAst // t
    data class UnaryOp(val op: String, val child: ExprAst) : ExprAst
    data class BinaryOp(val op: Char, val left: ExprAst, val right: ExprAst) : ExprAst
    data class FuncCall(val name: String, val args: List<ExprAst>) : ExprAst

    fun eval(x: DoubleArray, y: DoubleArray, t: Int): Double {
        return when (this) {
            is Literal -> value
            is InputLag -> {
                val idx = t - lag
                if (channel == 'y') {
                    if (idx in 0 until t && idx in y.indices) y[idx] else if (x.isNotEmpty()) x[0] else 0.0
                } else {
                    when {
                        idx < 0 -> if (x.isNotEmpty()) x[0] else 0.0
                        idx >= x.size -> x.lastOrNull() ?: 0.0
                        else -> x[idx]
                    }
                }
            }
            is IndexVar -> t.toDouble() * scale
            is UnaryOp -> {
                val v = child.eval(x, y, t)
                when (op) {
                    "-" -> -v
                    "+" -> v
                    "sin" -> sin(v)
                    "cos" -> cos(v)
                    "tanh" -> tanh(v)
                    "abs" -> abs(v)
                    "sqrt" -> sqrt(max(0.0, v))
                    "exp" -> exp(v.coerceIn(-20.0, 20.0))
                    "ln", "log" -> ln(max(1e-6, v))
                    "sigmoid" -> 1.0 / (1.0 + exp(-v.coerceIn(-20.0, 20.0)))
                    else -> v
                }
            }
            is BinaryOp -> {
                val l = left.eval(x, y, t)
                val r = right.eval(x, y, t)
                when (op) {
                    '+' -> l + r
                    '-' -> l - r
                    '*' -> l * r
                    '/' -> if (abs(r) < 1e-9) 0.0 else l / r
                    '^' -> l.pow(r.coerceIn(-6.0, 6.0))
                    else -> l
                }
            }
            is FuncCall -> {
                val evaluated = args.map { it.eval(x, y, t) }
                when (name.lowercase()) {
                    "min" -> evaluated.minOrNull() ?: 0.0
                    "max" -> evaluated.maxOrNull() ?: 0.0
                    "clamp" -> {
                        val v = evaluated.getOrElse(0) { 0.0 }
                        val lo = evaluated.getOrElse(1) { -1.0 }
                        val hi = evaluated.getOrElse(2) { 1.0 }
                        v.coerceIn(min(lo, hi), max(lo, hi))
                    }
                    "mean", "avg" -> {
                        val w = evaluated.getOrElse(0) { 3.0 }.toInt().coerceIn(1, 32)
                        val start = max(0, t - w + 1)
                        var sum = 0.0
                        for (i in start..t) sum += x[i]
                        sum / (t - start + 1)
                    }
                    "median" -> {
                        val w = evaluated.getOrElse(0) { 3.0 }.toInt().coerceIn(1, 32)
                        val start = max(0, t - w + 1)
                        val slice = (start..t).map { x[it] }.sorted()
                        slice[slice.size / 2]
                    }
                    else -> evaluated.firstOrNull() ?: 0.0
                }
            }
        }
    }

    fun maxLag(): Int = when (this) {
        is Literal, is IndexVar -> 0
        is InputLag -> lag
        is UnaryOp -> child.maxLag()
        is BinaryOp -> max(left.maxLag(), right.maxLag())
        is FuncCall -> args.maxOfOrNull { it.maxLag() } ?: 0
    }

    fun complexity(): Int = when (this) {
        is Literal, is InputLag, is IndexVar -> 1
        is UnaryOp -> 1 + child.complexity()
        is BinaryOp -> 1 + left.complexity() + right.complexity()
        is FuncCall -> 1 + args.sumOf { it.complexity() }
    }

    fun toCanonicalString(): String = when (this) {
        is Literal -> if (value == value.toLong().toDouble()) value.toLong().toString() else "%.3f".format(value)
        is InputLag -> if (lag == 0) "$channel[t]" else "$channel[t-$lag]"
        is IndexVar -> "t"
        is UnaryOp -> if (op == "-" || op == "+") "$op(${child.toCanonicalString()})" else "$op(${child.toCanonicalString()})"
        is BinaryOp -> "(${left.toCanonicalString()} $op ${right.toCanonicalString()})"
        is FuncCall -> "$name(${args.joinToString(", ") { it.toCanonicalString() }})"
    }

    fun toKotlinCode(): String = when (this) {
        is Literal -> value.toString()
        is InputLag -> {
            val arr = if (channel == 'y') "y" else "x"
            if (lag == 0) "$arr[t]" else "(if (t - $lag >= 0) $arr[t - $lag] else x[0])"
        }
        is IndexVar -> "t.toDouble()"
        is UnaryOp -> when (op) {
            "-" -> "-(${child.toKotlinCode()})"
            "sigmoid" -> "(1.0 / (1.0 + kotlin.math.exp(-(${child.toKotlinCode()}))))"
            else -> "kotlin.math.$op(${child.toKotlinCode()})"
        }
        is BinaryOp -> when (op) {
            '^' -> "kotlin.math.pow(${left.toKotlinCode()}, ${right.toKotlinCode()})"
            else -> "(${left.toKotlinCode()} $op ${right.toKotlinCode()})"
        }
        is FuncCall -> "/* $name */ (${args.firstOrNull()?.toKotlinCode() ?: "0.0"})"
    }
}

data class CompiledEquation(
    val sourceEquation: String,
    val ast: ExprAst,
    val maxLag: Int,
    val complexity: Int
) {
    fun execute(input: DoubleArray): DoubleArray {
        if (input.isEmpty()) return DoubleArray(0)
        val y = DoubleArray(input.size)
        for (t in input.indices) {
            val v = ast.eval(input, y, t)
            y[t] = if (v.isFinite()) v else 0.0
        }
        return y
    }

    fun evaluateAt(input: DoubleArray, index: Int): Double {
        val out = execute(input)
        return out.getOrElse(index) { 0.0 }
    }
}

/**
 * Klein Four-Group (Z2 x Z2 = {I, R, C, RC}) algebraic symmetry composer.
 * Transforms any learned mechanism into its Identity (I), Reciprocal/Residual (R),
 * Complement/Differential (C), or Dual-Inverse (RC) form without retraining.
 */
enum class KleinSymmetry(val code: String, val label: String) {
    IDENTITY("I", "Identity"),
    RECIPROCAL("R", "Residual/Inverse"),
    COMPLEMENT("C", "Differential Dual"),
    DUAL_INVERSE("RC", "Harmonic Dual-Inverse")
}

object KleinComposer {
    fun transform(ast: ExprAst, symmetry: KleinSymmetry): ExprAst = when (symmetry) {
        KleinSymmetry.IDENTITY -> ast
        KleinSymmetry.RECIPROCAL -> ExprAst.BinaryOp('-', ExprAst.InputLag(0, 'x'), ast) // Residual x[t] - f(x)
        KleinSymmetry.COMPLEMENT -> ExprAst.BinaryOp( // High-pass / complement smoothing
            '*',
            ExprAst.Literal(0.5),
            ExprAst.BinaryOp('-', ast, ExprAst.InputLag(1, 'x'))
        )
        KleinSymmetry.DUAL_INVERSE -> ExprAst.UnaryOp(
            "tanh",
            ExprAst.BinaryOp('-', ExprAst.InputLag(0, 'x'), ast)
        )
    }
}

object EquationCompiler {

    /**
     * Compile a mathematical expression or assignment such as:
     * - `y[t] = (x[t] + x[t-1]) / 2`
     * - `y[t] = (x[t] + x[t-1] + x[t-2] + x[t-3]) / 4`
     * - `y = 0.25 * x[t] + 0.75 * y[t-1]`
     * - `output = mean(4)` or `sum_{k=0..3} x[t-k] / 4`
     */
    fun compile(rawEquation: String): CompiledEquation? {
        val cleaned = normalizeEquation(rawEquation)
        if (cleaned.isBlank()) return null

        val rhs = if (cleaned.contains("=")) {
            cleaned.substringAfter("=").trim()
        } else {
            cleaned
        }
        if (rhs.isBlank()) return null

        return runCatching {
            val tokens = tokenize(rhs)
            if (tokens.isEmpty()) return null
            val parser = RecursiveParser(tokens)
            val ast = parser.parseExpression()
            if (parser.hasRemaining()) return null
            CompiledEquation(
                sourceEquation = rawEquation.trim(),
                ast = ast,
                maxLag = ast.maxLag(),
                complexity = ast.complexity()
            )
        }.getOrNull()
    }

    /**
     * Scan raw text, paper abstracts, or code files for candidate executable equations.
     */
    fun extractAllCompiled(rawText: String): List<CompiledEquation> {
        val results = mutableListOf<CompiledEquation>()
        val lines = rawText.split('\n', ';', '.')
        for (line in lines) {
            val trimmed = line.trim()
            if (trimmed.length !in 5..140) continue
            if (!trimmed.contains("=") && !trimmed.contains("x[") && !trimmed.contains("mean(")) continue
            // Try RHS after '=' or full expression
            val candidate = if (trimmed.contains("=")) {
                val lhs = trimmed.substringBefore("=").trim()
                val rhs = trimmed.substringAfter("=").trim()
                if (lhs.length <= 24 && rhs.length >= 3) "$lhs = $rhs" else continue
            } else {
                trimmed
            }
            val compiled = compile(candidate)
            if (compiled != null && compiled.complexity >= 2) {
                results.add(compiled)
            }
        }
        return results.distinctBy { it.ast.toCanonicalString() }.take(5)
    }

    private fun normalizeEquation(raw: String): String {
        var s = raw.trim()
            .replace("×", "*")
            .replace("·", "*")
            .replace("−", "-")
            .replace("÷", "/")
            .replace("–", "-")
            .replace(":=", "=")
        // Expand summation pattern: sum_{k=0..N-1} x[t-k] / N or sum(x[t-k], k=0..3)
        val sumRegex = Regex("""sum_?\{?[a-z]\s*=\s*(\d+)\s*\.\.\s*(\d+)\}?\s*x\[t\s*-\s*[a-z]\]""", RegexOption.IGNORE_CASE)
        s = sumRegex.replace(s) { m ->
            val start = m.groupValues[1].toIntOrNull() ?: 0
            val end = (m.groupValues[2].toIntOrNull() ?: 1).coerceIn(start, start + 15)
            (start..end).joinToString(" + ", prefix = "(", postfix = ")") { k ->
                if (k == 0) "x[t]" else "x[t-$k]"
            }
        }
        // Normalize x_t, x_{t-1}, y_{t-1} notation to x[t], x[t-1], y[t-1]
        s = s.replace(Regex("""([xy])_\{?t\s*-\s*(\d+)\}?""")) { m ->
            "${m.groupValues[1]}[t-${m.groupValues[2]}]"
        }
        s = s.replace(Regex("""([xy])_\{?t\}?""")) { m ->
            "${m.groupValues[1]}[t]"
        }
        return s
    }

    private sealed interface Token {
        data class Num(val v: Double) : Token
        data class Ident(val name: String) : Token
        data class Op(val ch: Char) : Token
        data object LParen : Token
        data object RParen : Token
        data object LBracket : Token
        data object RBracket : Token
        data object Comma : Token
    }

    private fun tokenize(input: String): List<Token> {
        val tokens = mutableListOf<Token>()
        var i = 0
        while (i < input.length) {
            val c = input[i]
            when {
                c.isWhitespace() -> i++
                c.isDigit() || (c == '.' && i + 1 < input.length && input[i + 1].isDigit()) -> {
                    val start = i
                    while (i < input.length && (input[i].isDigit() || input[i] == '.')) i++
                    val num = input.substring(start, i).toDoubleOrNull() ?: return emptyList()
                    tokens.add(Token.Num(num))
                }
                c.isLetter() || c == '_' -> {
                    val start = i
                    while (i < input.length && (input[i].isLetterOrDigit() || input[i] == '_')) i++
                    tokens.add(Token.Ident(input.substring(start, i)))
                }
                c == '(' -> { tokens.add(Token.LParen); i++ }
                c == ')' -> { tokens.add(Token.RParen); i++ }
                c == '[' -> { tokens.add(Token.LBracket); i++ }
                c == ']' -> { tokens.add(Token.RBracket); i++ }
                c == ',' -> { tokens.add(Token.Comma); i++ }
                c in charArrayOf('+', '-', '*', '/', '^') -> { tokens.add(Token.Op(c)); i++ }
                else -> return emptyList() // Unknown syntax rejects cleanly rather than hallucinating
            }
        }
        return tokens
    }

    private class RecursiveParser(private val tokens: List<Token>) {
        private var pos = 0

        fun hasRemaining(): Boolean = pos < tokens.size

        fun parseExpression(): ExprAst {
            var left = parseTerm()
            while (pos < tokens.size) {
                val tok = tokens[pos]
                if (tok is Token.Op && (tok.ch == '+' || tok.ch == '-')) {
                    pos++
                    val right = parseTerm()
                    left = ExprAst.BinaryOp(tok.ch, left, right)
                } else break
            }
            return left
        }

        private fun parseTerm(): ExprAst {
            var left = parsePower()
            while (pos < tokens.size) {
                val tok = tokens[pos]
                if (tok is Token.Op && (tok.ch == '*' || tok.ch == '/')) {
                    pos++
                    val right = parsePower()
                    left = ExprAst.BinaryOp(tok.ch, left, right)
                } else break
            }
            return left
        }

        private fun parsePower(): ExprAst {
            val base = parseUnary()
            if (pos < tokens.size) {
                val tok = tokens[pos]
                if (tok is Token.Op && tok.ch == '^') {
                    pos++
                    val exp = parsePower()
                    return ExprAst.BinaryOp('^', base, exp)
                }
            }
            return base
        }

        private fun parseUnary(): ExprAst {
            if (pos < tokens.size) {
                val tok = tokens[pos]
                if (tok is Token.Op && (tok.ch == '+' || tok.ch == '-')) {
                    pos++
                    return ExprAst.UnaryOp(tok.ch.toString(), parseUnary())
                }
            }
            return parsePrimary()
        }

        private fun parsePrimary(): ExprAst {
            val tok = tokens.getOrNull(pos) ?: throw IllegalStateException("Unexpected EOF")
            return when (tok) {
                is Token.Num -> {
                    pos++
                    ExprAst.Literal(tok.v)
                }
                is Token.LParen -> {
                    pos++
                    val inner = parseExpression()
                    if (tokens.getOrNull(pos) != Token.RParen) throw IllegalStateException("Missing )")
                    pos++
                    inner
                }
                is Token.Ident -> {
                    pos++
                    val next = tokens.getOrNull(pos)
                    when {
                        // Indexed signal: x[t], x[t-1], y[t-2], or x[0]
                        next == Token.LBracket -> {
                            pos++
                            val channel = if (tok.name.lowercase().startsWith("y")) 'y' else 'x'
                            val lag = parseLagIndex()
                            if (tokens.getOrNull(pos) != Token.RBracket) throw IllegalStateException("Missing ]")
                            pos++
                            ExprAst.InputLag(lag, channel)
                        }
                        // Function call: sin(...), clamp(...), mean(4)
                        next == Token.LParen -> {
                            pos++
                            val args = mutableListOf<ExprAst>()
                            if (tokens.getOrNull(pos) != Token.RParen) {
                                while (true) {
                                    args.add(parseExpression())
                                    if (tokens.getOrNull(pos) == Token.Comma) {
                                        pos++
                                    } else break
                                }
                            }
                            if (tokens.getOrNull(pos) != Token.RParen) throw IllegalStateException("Missing )")
                            pos++
                            if (args.size == 1 && tok.name.lowercase() in setOf(
                                    "sin", "cos", "tanh", "abs", "sqrt", "exp", "ln", "log", "sigmoid"
                                )
                            ) {
                                ExprAst.UnaryOp(tok.name.lowercase(), args.first())
                            } else {
                                ExprAst.FuncCall(tok.name.lowercase(), args)
                            }
                        }
                        // Bare variable: t -> time index, x -> x[t], y -> y[t-1], constants
                        tok.name.lowercase() == "t" -> ExprAst.IndexVar(1.0)
                        tok.name.lowercase() in setOf("x", "u", "z", "in") -> ExprAst.InputLag(0, 'x')
                        tok.name.lowercase() in setOf("y", "state") -> ExprAst.InputLag(1, 'y')
                        tok.name.lowercase() == "pi" -> ExprAst.Literal(Math.PI)
                        tok.name.lowercase() == "e" -> ExprAst.Literal(Math.E)
                        else -> throw IllegalStateException("Unknown symbol ${tok.name}")
                    }
                }
                else -> throw IllegalStateException("Unexpected token $tok")
            }
        }

        private fun parseLagIndex(): Int {
            val first = tokens.getOrNull(pos) ?: throw IllegalStateException("Empty []")
            return when (first) {
                is Token.Ident -> {
                    pos++
                    val opTok = tokens.getOrNull(pos)
                    if (opTok is Token.Op && opTok.ch == '-') {
                        pos++
                        val numTok = tokens.getOrNull(pos) as? Token.Num
                            ?: throw IllegalStateException("Expected lag integer")
                        pos++
                        numTok.v.toInt().coerceIn(0, 64)
                    } else {
                        0
                    }
                }
                is Token.Num -> {
                    pos++
                    first.v.toInt().coerceIn(0, 64)
                }
                else -> throw IllegalStateException("Invalid index $first")
            }
        }
    }
}
