# Swarm site (stage one)

Base: v64 / HexaSwarm Families (`releases/2026-12-17-18/packages/HexaSwarm-Families.zip`, folder `hexaswarm`) with the December 19 v64 additions from `releases/2026-12-19/v64` applied on top.

Front end: `living.html` (the Families page). Serve this folder (`python3 -m http.server 8901`) and open `living.html`.

Kept beside, not deleted:
- `living_dec19_overlay.html` — the Dec 19 overlay page. It lacks about 70 of the Families controls, so it is not the front end.
- `finish_dec19_overlay.js` — the Dec 19 finish.js. It lacks `finishAppWith`, which the page imports. Its two fixes (safe import names, quoted import paths) are merged into `finish.js`.

Checks: 37 of 39 node tests pass. `test_selfhost.mjs` and `test_selfknow.mjs` did not finish (timed out). 11 of 14 browser tests pass in Chrome. The other three need pieces not in this release: the bookshelf and scan tests need pdf.js/Tesseract and a test PDF, and the chamber test needs a `sovereign/` page.
