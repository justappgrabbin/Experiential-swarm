# Human Design r1.1 • Synthia local learning integration

Google sign-in remains required. Supply the project's real app/google-services.json and run bash gradlew :app:assembleDebug with the project's Android toolchain. This archive contains source only. The Android build could not download Gradle here. Test the WebView on a current Android System WebView before release, including sign-out and account isolation.

After Google login enable the Digital Twin, queue a proposal and choose Open local learning swarm. Only the newest accepted proposal for the active resident is offered. With confirmation enabled, inspect the text and choose Learn locally. Otherwise opening the panel initiates learning. Nothing is sent to another resident. The destination identifies a local observation. It does not execute arbitrary instructions or send a message. No feed, chats or private vault records are scanned.

Load example, Learn locally, then Run. Try flux(12,7) and expect 151. Enter Growth requires water. as another observation and look for a link to the first. Queries search the resident's local memory. Numeric commands use the selected destination. Records remain in account-specific WebView origin storage after sign-out. Clearing app storage removes them. Avoid sensitive input during testing.

The existing Learning Swarm engine and corpus were extracted from the user's Synthia learning workshop. The added runtime handles proposal intake, duplicate checks, cross-links, verified tool execution and checkpoint restoration. It supports short English relation patterns and bounded arithmetic examples. The 100-observation cap and 24,000-character input limit are trial defaults. This runs while open. There is no background service, unrestricted code evolution, external fetching or complete dimensional address resolver.

Run python3 swarm/build.py to bundle the asset and node swarm/check.cjs for the tested JavaScript path. The harness simulates DOM and IndexedDB. Browser QA via python3 swarm/test.py requires Playwright and Chromium and has not been run successfully here.
