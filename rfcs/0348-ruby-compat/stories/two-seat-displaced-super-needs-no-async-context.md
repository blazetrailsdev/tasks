---
title: "A two-seat displaced super answers overlapping calls without an async context"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: fallback-adapter only"
---

## Context

trails#11024 made `rbCallSuper` (`packages/ruby-compat/lib/include.ts`) run a displaced module method inside an async-context frame when the receiver holds two seats for it, the `[Sub, M, Super, M]` ancestry `include_modules_at` builds (`vendor/ruby/v3.3.11/class.c:1253`), so each copy's `super` resumes from its own position (`vm_search_super_method`, `vendor/ruby/v3.3.11/vm_insnhelper.c:4680`).

Without Node `AsyncLocalStorage` or TC39 `AsyncContext` (the browser and the playground), `getAsyncContext()` resolves to `createFallbackAdapter` (`packages/ruby-compat/lib/async-context-adapter.ts:26-76`). Its `run` throws "Overlapping async context scopes are not supported…" when two scopes interleave, so two overlapping async calls through a two-seat displaced method raise. MRI runs both. `rbCallSuper`'s JSDoc records the limit.

## Acceptance criteria

- [ ] Overlapping async calls through a two-seat displaced module method answer MRI's order (`["child", "mod", "parent", "mod", "base"]` for the shape in `packages/ruby-compat/test/include.test.ts` "keeps each of two overlapping calls on one receiver at its own position") under `asyncContextAdapterConfig.adapter = "fallback"`, by a position that needs no async context (for example a seat bound per link) or a browser adapter.
- [ ] That test also runs under the fallback adapter.
- [ ] The `rbCallSuper` JSDoc sentence about the fallback adapter raising is removed.
