---
title: "trailmap-push-tests-controller-back-to-answer-helper"
status: blocked
updated: 2026-12-04
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: "waiting on an operator release: trails#11081 (f3710be) merged after v0.1.0-alpha0.7 and no published alpha contains it; also PushTestsController lands via trailmap#235, still open. Unblock once alpha0.8+ is on npm and trailmap#235 merges"
closed-reason: null
---

## Context

`openapi-status-and-params-through-a-private-helper` (trails#11081) taught `trails-tsc-views openapi` two things. A status passed to a private render helper now resolves at each call site (`findRenders` in `packages/trails-tsc/lib/plugins/openapi.ts`). A `params.get(name)` inside a callback over an array literal of string literals now documents each name (`findReads` / `literalKeys`).

trailmap (trailmap#235, `PushTestsController#deliver`) was written the long way to work around both gaps: five inline `render({ json, status: <literal> })` calls and three `this.params.get("<literal>")` reads. `rails/DEVIATIONS.md` records this and names that story.

## Acceptance criteria

- Bump trailmap to a release that contains trails#11081.
- `PushTestsController#deliver` goes back to the Rails shape: a private `_answer(ok, message, status)` helper, and `["endpoint", "p256dh", "auth"].map((name) => this.params.get(name))`.
- `tmp/openapi.json` is unchanged by the revert.
- The `rails/DEVIATIONS.md` entry is removed in the same change.
