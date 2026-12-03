---
title: "trails-tsc openapi: nested params reads keyed by their full path"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11042
claim: "2026-12-03T11:11:45Z"
assignee: "materialize-model-declares-drift-over-test-models"
blocked-by: null
closed-reason: null
---

## Context

`findParams` in `packages/trails-tsc/lib/plugins/openapi.ts` (trails#11032) records a nested `require` / one-argument `fetch` read in `reads.inner`, keyed by the immediate receiver's key only. `params.require("a").require("b").fetch("c")` records `c` under `b`, so a top-level scalar `b` gets `b.c` marked required. `optionalMembers` recurses with an empty `required` set, so a second-level required key is never marked.

Rails: `fetch(key)` with no default or block raises `ParameterMissing` (`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/strong_parameters.rb:828-835`), and so does `require`. A key is required at the path it was read from.

## Acceptance criteria

- `reads.inner` is keyed by the full key path from the root `params`, and `optionalMembers` / the permit members mark a key required at every depth from that path.
- A fixture with `params.require("a").require("b").fetch("c")` plus a top-level `params.get("b")` documents `a.b.c` as required and leaves `b.c` optional.
