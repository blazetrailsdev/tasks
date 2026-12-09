---
title: "A single playground boot never hits the overlapping async context scopes error"
status: done
updated: 2026-12-09
rfc: "0270-browser-app-images"
cluster: null
packages: [browser-runtime, ruby-compat]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11294
claim: "2026-12-09T14:41:28Z"
assignee: "playground-cable-upgrade-runs-outside-a-turn"
blocked-by: null
closed-reason: null
---

## Context

The playground's preview smoke at trails#11255 (head f96f0bea82, which already merged host restarts into one boot) still logged `Boot failed: Error: Overlapping async context scopes are not supported without AsyncLocalStorage or AsyncContext.` for a single boot (run 8, after run 7 had finished its request). The message comes from the fallback context in `packages/ruby-compat/lib/async-context-adapter.ts:136-145`, at `/config/environment.ts:3` (`await Trails.initialize()`). So two host boots overlapping is not the only cause: inside one runtime iframe, something runs an async-context scope that interleaves with initialize (a host message such as `ask` or a request, or a timer).

## Acceptance criteria

- [ ] Find which scope interleaves with `Trails.initialize()` during a single playground boot, and serialize it behind the boot (or run it in a fork).
- [ ] The smoke's Reset files and generate-scaffold steps boot without this error on chromium and webkit.
