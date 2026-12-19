# Synthia swarm builds • December 17–18, 2026

Download an HTML file and open it locally in a current browser. GitHub's file viewer shows the source. The experiments run separately. This collection preserves the existing repository and adds selected work from the two days in Pacific time.

## Start here

| Demo | What to try |
| --- | --- |
| [Seed](demos/Synthia-Seed.html) | Infer a six-bit transformation, then reuse the result as a primitive. |
| [Encounters](demos/Synthia-Encounters.html) | Step through the five encounters and inspect which offers the receiving units accept or reject. |
| [Contact](demos/Synthia-Contact.html) | Compare a connected ring with disconnected agents. Try a second task and inspect the child tool. |
| [First Encounters](demos/HexaSwarm-First-Encounters.html) | Give the mesh observations and inspect its predictions. |
| [Learning sample](demos/Synthia-Learning-Sample.html) | Choose Load example, Learn locally and Run. Next try flux(12,7). The expected answer is 151. This edition uses synthetic training text so private books stay local. |
| [HexaSwarm video](demos/HexaSwarm.mp4) | Six seconds of swarm motion and sound. |

## Source and replay

Extract the packages into one folder. Use Node 24 and Python 3. The release notes below describe this export. Some original project notes describe the larger private workspaces.

- [Seed, Encounters and Contact](packages/Seed-Encounters-Contact.zip) contains three source directories. Run `node test.mjs` inside each and `node contact-test.mjs` inside Contact. The standalone pages are above. The experiments use controlled tasks and examples.
- [HexaSwarm Families](packages/HexaSwarm-Families.zip) includes Pocket, the operator, mesh optimization, Relations, Outcomes, Exchange and Families. In hexaswarm run `node test_families.mjs`, `node test_exchange.mjs`, `node test_analogy.mjs`, and `node --experimental-vm-modules tests/mesh-ui.mjs`. Run `python3 bundle.py` to generate the browser build. OCR engines and raw research inputs are excluded. The [revision patches](revisions/) capture changed top-level JavaScript files in earlier builds. Apply one patch to a fresh copy of hexaswarm with `patch -p1 < path/to/file.patch`. They do not reproduce complete historical archives. Mesh Performance's top-level JavaScript files are retained in Families.
- [Spacetime and Morphment](packages/Spacetime-Morphment.zip) includes experiential state, reproduction, descendants and the quality learner. In spacetime run `node scripts/build-spacetime.mjs`, then `node scripts/quality-build.mjs` and `node scripts/demo-reproductive.mjs`. Run `node --test tests/semantic-spacetime.test.mjs tests/reproductive.test.mjs tests/quality.test.mjs`.
- [Learning and Android bridge](packages/Learning-and-Android-Bridge.zip) includes the Relationships patch, Gate 41, Chain13 code, six-reader learning workshop and Digital Twin adapter. Extract Spacetime alongside it. From the folder containing public-build.py run `python3 public-build.py` then `node android-bridge/check.cjs`. This generates app/src/main/assets/Synthia-Swarm.html. To supply your own local training data pass a JSON file to public-build.py with gates (64 descriptor arrays), samples and pages (384 entries each). Keep personalized outputs private. The original research pipeline needs local source datasets. To rebuild the earlier pages, copy the generated Synthia-Morphment.html into learning, enter learning, run `patch -o Morphment-Relationships.html Synthia-Morphment.html < relationships.patch` and `python3 build41.py`. Private document links have been removed.
- [MorphoSwarm native source](packages/MorphoSwarm-native.zip) preserves the separate Android swarm modules, integration activity and test sources. It is a source excerpt for the original host. The Digital Twin adapter above belongs to Human Design r1.1 and keeps its Google sign-in requirement. Both need their respective Android projects. No APK or device verification is included.

## Verification

[Selected results](verification.txt) record the local runs. Source packages were extracted into a clean directory for replay. The learning sample was rebuilt and compared byte for byte with the published demo. The adapter check uses simulated DOM and IndexedDB. It does not exercise Android WebView, Google authentication or account isolation. The public fixture measures behavior on examples and carries no book-based accuracy claim. [SHA-256 checksums](SHA256SUMS) cover the release files.
