---
title: "openapi: warn on a read of an unpermitted key off a permit result"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11042
claim: "2026-12-03T11:11:45Z"
assignee: "materialize-model-declares-drift-over-test-models"
blocked-by: null
closed-reason: null
---

## Context

trails#11032 warned when an action read a key off a permit result, or off a `this.*Params()` helper's result, that the permit did not list. In Rails, an unpermitted key is filtered out of `permit`'s result (`actionpack/lib/action_controller/metal/strong_parameters.rb:676`), so such a read always gets nil. The merge with trails#11030 moved reads onto `findReads` in `packages/trails-tsc/lib/plugins/openapi.ts`. `findReads` only tracks reads made directly on `params`, so this warning was lost.

## Acceptance criteria

- A `get` / `fetch` / `require` call on a permit result, or on a `this.*Params()` helper's result, whose key the permit does not list warns `<where>: params read not documented (<key>)`.
- The openapi fixture covers a helper that permits only `name` and an action that reads `other` from its result.
