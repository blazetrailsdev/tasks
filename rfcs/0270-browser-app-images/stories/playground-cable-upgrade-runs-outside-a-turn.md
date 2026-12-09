---
title: "playground-cable-upgrade-runs-outside-a-turn"
status: done
updated: 2026-12-09
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11294
claim: "2026-12-09T14:41:28Z"
assignee: "playground-cable-upgrade-runs-outside-a-turn"
blocked-by: null
closed-reason: null
---

## Context

`packages/browser-runtime/lib/main.ts` `upgrade()` calls `app.call(env)` for a cable socket upgrade outside any `asyncContext.turn`, while requests, evals and generators run inside `serially` turns. Without AsyncLocalStorage/AsyncContext a turn re-seats its entry snapshot when it settles (`packages/ruby-compat/lib/async-context-adapter.ts`, `turn`'s `seatAll(before)`). So an upgrade whose `app.call` awaits inside a context `run` while a request turn settles has its cell reset and throws "Overlapping async context scopes are not supported without AsyncLocalStorage or AsyncContext." This is the same class of bug trails#11262 fixed for boot and `host:write`. Found in review of trails#11262.

## Acceptance criteria

- The upgrade's `app.call(env)` runs inside a turn (`serially`, or `asyncContext.turn`), or otherwise cannot interleave its context cells with a request turn.
- The playground smoke's cable/broadcast steps still pass.
