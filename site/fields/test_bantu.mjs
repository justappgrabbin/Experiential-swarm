// test_bantu.mjs — run: node test_bantu.mjs
import { speak, nounClass, allomorph, memory } from "./bantu.mjs";
import { P } from "./primitives.mjs";
let pass = 0, fail = 0; const ok = (c, m) => { c ? pass++ : fail++; console.log((c ? "ok   " : "FAIL ") + m); };
const J = JSON.stringify, block = f => Array.from({ length: 8 }, (_, y) => Array.from({ length: 8 }, (_, x) => f(x, y)));

// noun class is read from the input's own shape
ok(nounClass("the cat runs") === "text" && nounClass("C4 E4 G4") === "music" && nounClass(block(x => x)) === "image" && nounClass(["0101", "1100"]) === "video", "noun class read from the shape of the input");
// allomorph rule: one rule, no table
ok(allomorph("Tokenizer", "music") === "M.Tokenizer" && allomorph("Tokenizer", "text") === "Tokenizer", "allomorph: music Tokenizer -> M.Tokenizer, text keeps Tokenizer");
ok(allomorph("Reducer", "image") === "I.Reducer" && allomorph("Iterator", "image") === "Iterator", "allomorph: falls back to the general root when a class has no special form");
// the SAME word, different classes -> each medium's own work (agreement)
const t = speak({ root: "Retrograde", om: "the cat runs" }), m = speak({ root: "Retrograde", om: "C4 D4 E4" });
ok(J(t.value) === J(["runs", "cat", "the"]) && J(m.value) === J(["E4", "D4", "C4"]) && m.forms[0] === "M.Retrograde", "same root, text and music both reverse their own units");
const img = block(x => (x < 4 ? 200 : 10)), mir = speak({ root: "Retrograde", om: img });
ok(mir.forms[0] === "I.Retrograde" && mir.value[0][0] === 10 && mir.value[0][7] === 200, "same root on an image mirrors the block (I.Retrograde)");
// extensions agree with the class too
const c1 = speak({ root: "Tokenizer", om: "C4 E4 G4", ext: ["COARSE"] });
ok(J(c1.forms) === J(["M.Tokenizer", "M.Coarse"]) && c1.value === "100010010000", "COARSE extension agrees with music: chord tones -> pitch-class set");
const c2 = speak({ root: "Tokenizer", om: "a cat 9", ext: ["COARSE"] });
ok(J(c2.value) === J(["word", "word", "num"]), "COARSE extension agrees with text: tokens -> their kinds");
// image root: strongest hexagram pattern of the block
ok(speak({ root: "Reducer", om: block(x => x * 32) }).value === 4, "image Reducer gives the block's strongest hexagram pattern");
// video: tense is time; change is Klein's *AB, and *A*AB gives the next frame back
const vid = ["11001010", "10101100"];
const ch = speak({ root: "I", om: vid, tam: "change" }).value;
ok(P.get("V.Apply").run([vid[0], ch]) === vid[1], "video: change = *AB between frames, and *A*AB returns the next frame exactly");
ok(J(speak({ root: "Retrograde", om: vid }).value) === J([vid[1], vid[0]]), "video reversive plays the frames backwards");
// the word is written in template order, and the end slot works
import { addressOf } from "./vendor_r65/address.js";
const who = { planetary: "Sun", dimension: "Movement", gate: 39, line: 1, color: 1, tone: 1, base: 1, degree: 0, minute: 0, second: 0, arc: 0, zodiac: "Cancer", house: "" };
const w = speak({ root: "Tokenizer", om: "C4 E4", who, ext: ["REV"], fv: "store" });
ok(w.address === "Sun.Movement.39.1.1.1.1.0.0.0.0.Cancer." && J(memory.get(w.key)) === J(["E4", "C4"]), "labelled by the speaker's own 13-field address; store keeps the result under it");
ok(w.says && w.says.words.startsWith("Energy") && w.says.expression === "Disengagement", `speaks in the user's vocabulary: "${w.says?.words}" (${w.says?.expression})`);
const bad = speak({ root: "Tokenizer", om: "C4", who: addressOf(0, 100) });
ok(bad.says === null && /Tone/.test(bad.halted), `when Rule O halts it says nothing and gives the reason: ${bad.halted}`);
ok(speak({ root: "Retrograde", om: "C4 E4", fv: "check" }).sameClass === true, "FV check: the result still agrees with its class");
// every new allomorph passes its own tests
const mine = ["Retrograde", "Coarse", "M.Coarse", "I.Encoder", "I.Decoder", "I.Reducer", "I.Retrograde", "I.Coarse", "V.Change", "V.Apply", "V.Retrograde"];
ok(mine.every(n => P.get(n).probes.every(([i, o]) => J(P.get(n).run(i)) === J(o))), "all 11 new allomorphs pass their own tests");
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
