# Synthia learning swarm
Open Synthia-Learning-Swarm.html locally. The workshop starts with Gate 41. Change the Gate, review a miss, or ask about a word. Use Intake for additional material. Checkpoint export retains the swarm and rebuildable lessons. Save experience JSON is the research record, not the checkpoint importer. Local IndexedDB availability varies across mobile browsers. Keep the HTML with its checkpoint. This version has its own database and can import the earlier checkpoint. The original files remain unchanged.

## Reproduce the experiment
The ZIP includes the original Morphment-Chain13.html plus the additive patch. Run python3 package.py then node verify.cjs and node ui-test.cjs. Tests use Node 24 with no package downloads. UI tests use a minimal DOM stand-in. No live Android or rendered browser test. The core test boots the actual embedded engine and restores a JSON checkpoint.

## What runs
Six local AssembledSwarm objects, one per Line, each mount the eight original Klein factories. They share the existing host mesh for learned tools. There is a coordinating training routine. These are in-process objects rather than independent hosted models. AutoLing, DiseMiner, historical Monte Carlo, Boolean analogy and I Ching grammar execute in this experiment. The other three are available but unused. The tool-call audit is in run-evidence.json. The Boolean mask describes a known pair of Gates. It does not predict the target. Word matches do not establish a dimensional rule.

Five readers use DiseMiner to ingest 320 normalized opening samples from the Line Companion previously extracted by Chain13. The other reader tests 64 fourth-Line passages without their numeric labels, comparing to all 64 Gates. The source is a single book and the auxiliary Gate names, statements and cross names come from Complete Rave I Ching. This measures within-book retrieval. It is not independent validation of a physical claim. The app contains extracted samples and page indexes rather than the full PDFs.
The new 4-5-1 tanh/sigmoid ranker uses shared term frequency weighted by rarity (mean, max and min across peers) and matched Gate descriptors. Each train query excludes its own Line position from all Gate profiles. Training uses the known Gate and two competing Gates for 14 passes. Zero initial output weights tie all scores, so Gate 1 always wins by ordering before learning. The learned parameters are lowered to Synthia's original primitive VM for interactive top-three scoring. The bulk benchmark uses equivalent JS arithmetic with a VM agreement probe. The first test stays frozen. The secondary test updates on odd-Gate errors, requiring improved even scores without harming odd scores. Both sets are now development data. The 64 Monte Carlo runs perturb the top three weights over ten generations. Stability is not confidence. Gate 6 illustrates this.
New text goes through the existing intake queue. It retains up to 32 representative excerpts, 256 short relations and 64 labeled passages per source. AutoLing generates bounded single-word templates for recognized connectors and checks recognition and rejection before mounting. Retained excerpts may omit important content. Extracted claims reflect sources and can be wrong. New explicitly labeled paragraphs such as "Gate 6: ..." can train the ranker. Updates require a reduction in local positive loss only. This is a weaker guard than the initial cohort check. Source records retain the training cases. A checkpoint restore reuses the saved net and rebuilds mounted tools. Older checkpoints supply only retained source excerpts. No remote repository fetching, arbitrary paper understanding, autonomous source modification, or general code execution from prose was added.

## Try a new capability
Paste the following into Intake and absorb as text.

~~~text
Sunlight enables Growth.
flux(3,4)=13
flux(2,1)=5
flux(6,3)=39
flux(7,9)=58
~~~

Ask for sunlight. Choose flux in the workshop and try 8 and 5. Expected output 69. The previously unseen pair 12 and 7 gives 151. The four join examples bundled at startup are synthetic. Each distinct named example family triggers a search of up to 228 one/two-operation program forms built from add, subtract and multiply. Search keeps up to 12 families and 64 examples per family. The last distinct input is reserved. Six probes group apparently equivalent candidates. These are finite checks, not proofs. Successful programs go through the original source inspection, primitive reduction, reconstruction, validation, mesh registration and checkpoint replay. The evidence file records a second family whose unseen answer contradicted the learned rule. It was rejected. Source examples and generated tools are data. No imported script is evaluated by this module.
