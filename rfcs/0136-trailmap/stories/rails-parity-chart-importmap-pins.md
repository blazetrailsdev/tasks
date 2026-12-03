---
title: "Rails parity page: pin parity-graphs and parity-draw in the import map so its module imports resolve"
status: in-progress
updated: 2026-12-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#236
claim: "2026-12-02T23:16:58Z"
assignee: "a-same-second-audit-post-is-answered-as-a-replay-and-dropped"
blocked-by: null
closed-reason: null
---

## Context

trailmap#223 made `/graphs/parity` load `parity-graphs.js` as a module, which imports `./page-life.js` and `./parity-draw.js` by relative URL. In the Rails twin, the browser resolves those imports against `/assets/`. `rails/config/importmap.rb:7` pins `/assets/<name>.js` only for the names in its `%w[...]` list, and neither `parity-graphs` nor `parity-draw` is in it. `parity-draw.js` comes from `vendor/ringo`, which Propshaft serves only under a digested name, so `/assets/parity-draw.js` 404s and the Rails parity page draws no chart. A review of #223 raised this, but the PR merged before the fix was pushed.

The finished fix is on branch `fix/rails-parity-importmap` (commit 52cb2f4). It also contains two review follow-ups to `test/assets/parity-draw.test.ts`: `afterEach(vi.restoreAllMocks)`, and two tests showing that leaving the page while the fetch, or the read of the response body, is in flight paints nothing. Rebase it onto main and open it as a PR.

## Acceptance criteria

- `parity-draw` and `parity-graphs` are in `rails/config/importmap.rb`'s list.
- `rails/test/integration/pages_test.rb` asserts that `/graphs/parity` emits an import-map entry for `/assets/parity-graphs.js`, `/assets/parity-draw.js` and `/assets/page-life.js`, and fails without the pins.
- `test/assets/parity-draw.test.ts` restores its spies and covers teardown while the data is in flight.
