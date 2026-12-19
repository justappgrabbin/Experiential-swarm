Requires Node 22 and a compatible llama.cpp llama-cli executable on PATH (or LLAMA_CLI), and locally downloaded GGUF. Select either compatible TinyLlama or Qwen by path. Example:

    node run-voice.mjs /path/to/tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf

Weights: https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF

No network calls at runtime. This is a host-side adapter, not Android packaging. Only step/observe allowed. No outside contact. Raw model output must be valid JSON for action; invalid output is rejected. CLI compatibility and actual inference not verified. Evidence file is local JSONL, not integrated with existing world journal. Art references are not a rendered body.

Interactive local session (same live body across messages):

    node voice-session.mjs /path/to/model.gguf

Type /quit to exit. Set VOICE_JOURNAL to a private writable path. Each turn is correlated by session and turn identifiers in a durable host journal. Restart creates a new body; no replay or state restoration is claimed. The session test uses a fixture generator, not model inference.

Optional resident model mode (avoids loading GGUF twice per turn):

    llama-server -m /path/to/model.gguf -ngl 0 -t 2 -c 2048 --host 127.0.0.1 --port 8080
    node voice-session.mjs --resident

Run in separate terminals. LLAMA_PORT selects the loopback port. Use a trusted local server only. HTTP transport tested with a fixture; actual llama-server not installed in build environment. Existing CLI mode retained.

Import a downloaded GGUF using a trusted published SHA-256 digest and launch the existing body session:

    node import-voice.mjs tinyllama /path/to/model.gguf EXPECTED_SHA256

Use `qwen` for Qwen. The family label is user-supplied; header and digest checks do not establish model architecture or quantization. This requires a local llama-cli binary. No weights are bundled.

Download directly on a network-enabled Node 22 device (including Termux with Node installed):

    node download-voice.mjs tinyllama HTTPS_GGUF_URL EXPECTED_SHA256

Use the publisher's actual SHA-256, not a dummy value. Requires llama-cli installed separately. Streams to disk, then uses the existing verified importer; allow disk space for two copies during import. Default download cap 2 GB. No APK or real inference verified.

Single-process supervisor (starts and stops the local CPU server automatically):

    node resident-launch.mjs /path/to/model.gguf

Set LLAMA_SERVER to the installed llama-server executable and LLAMA_PORT to an unused local port. The model must already be imported. The lifecycle test uses a fixture executable, not real inference.
