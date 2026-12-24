---
title: "Namespace member bodies are invisible to the call gates"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11809
claim: "2026-12-24T16:44:47Z"
assignee: "body-pins-gate-flaps-on-activemodel-api-initialize"
blocked-by: null
closed-reason: null
---

## Context

`extractNamespace` in `scripts/api-compare/extract-ts-api.ts` records a
namespace member with `name`, `visibility`, `params`, `line` and `file` only.
It never calls `extractCalls`, so the member has no `calls`, `callSeq`,
`callArgs` or `skeleton`. `harvestObjectLiteralMethods` in the same file records
all four for an object-literal member.

So a ported method written as an exported function inside an `export namespace`
is scored for its name and parameters and is invisible to `parity:api:calls`,
`parity:api:calls:args` and the arms report. trails PR 8523 moved
`ActionController::HttpAuthentication` into nested namespaces
(`packages/actionpack/src/action-controller/metal/http-authentication.ts`,
mirroring `actionpack/lib/action_controller/metal/http_authentication.rb`): its
three call-baseline rows went stale and its `base.rb` body pins were pruned, not
because the bodies were proven to match but because 33 bodies left the compared
population. `Configurable.ClassMethods`
(`packages/activesupport/src/configurable.ts`), `WithIntegrationRouting`
(`packages/actionpack/src/action-dispatch/testing/assertions/routing.ts`) and the
other `export namespace` modules are in the same position.

## Acceptance criteria

- `extractNamespace` records `calls`, `callSeq`, `callArgs` and `skeleton` for a
  function declaration and for a function-valued `const`, as
  `harvestObjectLiteralMethods` does, with an extractor test.
- `pnpm parity:api:calls` and `pnpm parity:api:calls:args` compare namespace
  members. Every row that surfaces is converged in the body, or seeded with a
  reviewed reason in its own shard; the count that surfaced is in the PR body.
- `metal/http-authentication.ts` has body pins again.

## Under the parity-one-stack RFC, 2026-12-24

- Take a fresh count of the new rows on `main` first and put it in the PR body.
- This makes the existing call gates see more. It adds no entry to `GATES`, no CI step and no new mark, so it
  does not wait for the stats stories. New rows are converged, or go in the call gates' own baseline with
  a reviewed reason.
- **Stats database.** The `Calls (advisory)` and `Call args (advisory)` lines keep their text. Their totals step
  up on this commit, and trailmap stores them, so the PR body gives the totals before and after.
