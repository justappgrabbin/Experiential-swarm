# Four rules before editing

1. Leave OPEN, missing, SECONDARY and UNRESOLVED data unavailable. Return the field and source ID. Record the missing evidence in OPEN_QUESTIONS.md. Do not promote MATCHES into PASSED.
2. Use the imports in src/. No inline core code, parallel tables or rewritten copies in apps or tests. Preserve the dependency ranks in SPECIFICATION.md.
3. Run npm test before editing and at every phase boundary. Do not write the next phase until current probes, reduction comparison, replay, 64-case oracle and that phase's acceptance tests pass. Save evidence against the exact revision. Never bless a failure by regenerating fixtures.
4. Keep new runtime names functional. Keep attribution in provenance. Use local computation. No remote LLM, diffusion or generation service may supply a missing step.

Read SPECIFICATION.md and OPEN_QUESTIONS.md. Preserve the user's original sources. A proposed contract change needs separate review with a version, source, migration, old/new fixtures and rollback.
