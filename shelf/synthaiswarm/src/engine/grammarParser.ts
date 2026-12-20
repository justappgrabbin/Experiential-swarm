import { GrammarAstNode, GrammarParseError, GrammarToken } from '../types/synthia';

// Recursive Multi-Line Discourse Parser (Part I §8 — src/grammar/parser equivalent)
// Supports:
//   primitive -> relation -> composite
//   composite -> relation -> composite
//   sentence -> continuation -> transformation
//   discourse -> discourse -> higher-order structure
// Newlines participate in grammar rather than silently terminating interpretation.
// Unexpected tokens produce exact GRAMMAR_UNEXPECTED_TOKEN diagnostics with line:col, rule, expected, prior production.

const RELATIONS = new Set(['->', '=>', '::', '<->', 'WITH', 'JOINS', 'ROUTES', 'MODULATES', 'ANCHORS']);
const CONTINUATIONS = new Set(['...', '+', 'THEN', 'CONTINUES', 'AND', '|']);
const TRANSFORMS = new Set(['FLIP', 'INVERT', 'REVERSE', 'EXCHANGE', 'NUCLEAR', 'MORPH', 'COMPOSE']);

export function tokenizeDiscourse(source: string): GrammarToken[] {
  const tokens: GrammarToken[] = [];
  const lines = source.split(/\r?\n/);

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const lineNum = lineIdx + 1;
    const rawLine = lines[lineIdx];
    let col = 0;

    while (col < rawLine.length) {
      if (/\s/.test(rawLine[col])) {
        col++;
        continue;
      }

      const startCol = col + 1;
      const rest = rawLine.slice(col);

      // Multi-char operators
      const opMatch = rest.match(/^(<->|->|=>|::|\.\.\.)/);
      if (opMatch) {
        const val = opMatch[1];
        tokens.push({
          type: val === '...' ? 'CONTINUATION' : 'RELATION',
          value: val,
          line: lineNum,
          column: startCol,
        });
        col += val.length;
        continue;
      }

      // Single-char delimiters
      if (rawLine[col] === '+' || rawLine[col] === '|') {
        tokens.push({
          type: 'CONTINUATION',
          value: rawLine[col],
          line: lineNum,
          column: startCol,
        });
        col++;
        continue;
      }

      // Word / Address / Token
      const wordMatch = rest.match(/^[^\s|+]+/);
      if (wordMatch) {
        const val = wordMatch[0];
        const upper = val.toUpperCase();
        let type: GrammarToken['type'] = 'PRIMITIVE';

        if (upper === 'HEX_END' || val === ';;') {
          type = 'HEX_END';
        } else if (RELATIONS.has(upper)) {
          type = 'RELATION';
        } else if (CONTINUATIONS.has(upper)) {
          type = 'CONTINUATION';
        } else if (TRANSFORMS.has(upper)) {
          type = 'TRANSFORM';
        } else if (/^(G\d+\.L\d+|(?:MOV|EVO|BEI|DES|SPC)\.[A-Z]+\.\d+\.\d+|\d+\.(?:Movement|Evolution|Being|Design|Space)\.)/i.test(val)) {
          type = 'ADDRESS';
        } else if (/^[A-Za-z0-9_.\-:°'"/]+$/.test(val)) {
          type = 'PRIMITIVE';
        } else {
          type = 'UNKNOWN';
        }

        tokens.push({ type, value: val, line: lineNum, column: startCol });
        col += val.length;
        continue;
      }

      col++;
    }

    if (lineIdx < lines.length - 1) {
      tokens.push({
        type: 'NEWLINE',
        value: '\\n',
        line: lineNum,
        column: rawLine.length + 1,
      });
    }
  }

  return tokens;
}

export function parseRecursiveDiscourse(
  source: string,
): { ok: true; ast: GrammarAstNode; tokens: GrammarToken[]; multiLineContinuations: number } | { ok: false; error: GrammarParseError; tokens: GrammarToken[] } {
  const tokens = tokenizeDiscourse(source);
  let pos = 0;
  let multiLineContinuations = 0;
  let previousProduction = 'discourse.init';
  let lastAddressContext: string | undefined;

  const peek = (offset = 0): GrammarToken | undefined => tokens[pos + offset];
  const consume = (): GrammarToken => tokens[pos++];

  const skipNewlines = (countAsContinuation = false) => {
    while (peek()?.type === 'NEWLINE') {
      consume();
      if (countAsContinuation) {
        multiLineContinuations++;
      }
    }
  };

  const makeError = (
    tok: GrammarToken,
    currentRule: string,
    expected: string,
  ): GrammarParseError => ({
    code: 'GRAMMAR_UNEXPECTED_TOKEN',
    tokenValue: tok.value,
    tokenType: tok.type,
    line: tok.line,
    column: tok.column,
    currentRule,
    expected,
    previousProduction,
    addressContext: lastAddressContext,
    message: `GRAMMAR_UNEXPECTED_TOKEN at ${tok.line}:${tok.column}: received ${tok.type}("${tok.value}") while resolving ${currentRule}; expected ${expected}. Previous production: ${previousProduction}${lastAddressContext ? ` [${lastAddressContext}]` : ''}.`,
  });

  const parseOperand = (): { ok: true; node: GrammarAstNode } | { ok: false; error: GrammarParseError } => {
    skipNewlines(true);
    const tok = peek();
    if (!tok) {
      return {
        ok: false,
        error: makeError(
          { type: 'HEX_END', value: 'EOF', line: 1, column: 1 },
          'discourse.operand',
          'PRIMITIVE | ADDRESS | TRANSFORM',
        ),
      };
    }

    if (tok.type === 'ADDRESS') {
      consume();
      lastAddressContext = tok.value;
      previousProduction = 'address.expression';
      return {
        ok: true,
        node: {
          kind: 'AddressExpr',
          value: tok.value,
          line: tok.line,
          column: tok.column,
          children: [],
        },
      };
    }

    if (tok.type === 'PRIMITIVE') {
      consume();
      previousProduction = 'primitive.atom';
      return {
        ok: true,
        node: {
          kind: 'Primitive',
          value: tok.value,
          line: tok.line,
          column: tok.column,
          children: [],
        },
      };
    }

    if (tok.type === 'TRANSFORM') {
      consume();
      const targetRes = parseOperand();
      if (!targetRes.ok) return targetRes;
      previousProduction = 'transformation.applied';
      return {
        ok: true,
        node: {
          kind: 'Transformation',
          operator: tok.value,
          line: tok.line,
          column: tok.column,
          children: [targetRes.node],
        },
      };
    }

    return {
      ok: false,
      error: makeError(tok, 'discourse.operand', 'PRIMITIVE | ADDRESS | TRANSFORM'),
    };
  };

  const parseSentence = (): { ok: true; node: GrammarAstNode } | { ok: false; error: GrammarParseError } => {
    const leftRes = parseOperand();
    if (!leftRes.ok) return leftRes;
    let current = leftRes.node;

    while (pos < tokens.length) {
      // Look past newlines to see if a relation or continuation carries the sentence across lines
      let look = 0;
      while (peek(look)?.type === 'NEWLINE') look++;
      const next = peek(look);
      if (!next) break;

      if (next.type === 'HEX_END') {
        // Explicit unexpected HEX_END if we just expected a relation or after continuation
        if (look === 0) {
          return {
            ok: false,
            error: makeError(next, 'discourse.relation', 'RELATION | CONTINUATION | ADDRESS'),
          };
        }
        break;
      }

      if (next.type === 'RELATION') {
        if (look > 0) skipNewlines(true);
        const relTok = consume();
        previousProduction = 'discourse.relation';
        // Check if next non-newline token is HEX_END or invalid
        skipNewlines(true);
        const afterRel = peek();
        if (!afterRel || afterRel.type === 'HEX_END' || afterRel.type === 'RELATION') {
          return {
            ok: false,
            error: makeError(
              afterRel ?? relTok,
              'discourse.relation',
              'PRIMITIVE | ADDRESS | TRANSFORM',
            ),
          };
        }
        const rightRes = parseOperand();
        if (!rightRes.ok) return rightRes;

        current = {
          kind: 'Composite',
          operator: relTok.value,
          line: relTok.line,
          column: relTok.column,
          children: [
            current,
            {
              kind: 'Relation',
              value: relTok.value,
              line: relTok.line,
              column: relTok.column,
              children: [],
            },
            rightRes.node,
          ],
        };
        previousProduction = 'composite.resolved';
        continue;
      }

      if (next.type === 'CONTINUATION') {
        if (look > 0) skipNewlines(true);
        const contTok = consume();
        previousProduction = 'sentence.continuation';
        skipNewlines(true);
        const afterCont = peek();
        if (!afterCont || afterCont.type === 'HEX_END') {
          return {
            ok: false,
            error: makeError(
              afterCont ?? contTok,
              'discourse.continuation',
              'PRIMITIVE | ADDRESS | TRANSFORM',
            ),
          };
        }
        const rightRes = parseOperand();
        if (!rightRes.ok) return rightRes;
        current = {
          kind: 'Sentence',
          operator: contTok.value,
          line: contTok.line,
          column: contTok.column,
          children: [current, rightRes.node],
        };
        previousProduction = 'sentence.continued';
        continue;
      }

      if (next.type === 'UNKNOWN') {
        return {
          ok: false,
          error: makeError(next, 'discourse.relation', 'RELATION | CONTINUATION | ADDRESS'),
        };
      }

      // Separate discourse line
      if (look > 0) {
        skipNewlines(false);
        break;
      }

      // Adjacent primitive without relation is a syntax error unless continuing
      return {
        ok: false,
        error: makeError(next, 'discourse.relation', 'RELATION | CONTINUATION | NEWLINE'),
      };
    }

    return { ok: true, node: current };
  };

  const sentences: GrammarAstNode[] = [];
  skipNewlines(false);

  while (pos < tokens.length) {
    const tok = peek();
    if (!tok) break;
    if (tok.type === 'HEX_END') {
      return {
        ok: false,
        error: makeError(tok, 'discourse.relation', 'RELATION | CONTINUATION | ADDRESS'),
        tokens,
      };
    }
    const sentRes = parseSentence();
    if (!sentRes.ok) return { ok: false, error: sentRes.error, tokens };
    sentences.push(sentRes.node);
    skipNewlines(false);
  }

  return {
    ok: true,
    tokens,
    multiLineContinuations,
    ast: {
      kind: 'Discourse',
      line: 1,
      column: 1,
      children: sentences,
    },
  };
}
