---
title: "Refill empty Cloud memory on each adapter call, as Rails does"
status: in-progress
updated: 2027-01-02
rfc: "0407-flipper-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12216
claim: "2027-01-02T12:31:41Z"
assignee: "flipper-cloud-refill-empty-memory-on-each-adapter"
blocked-by: null
closed-reason: null
---

## Context

`Flipper::Cloud::Configuration#memory_adapter` calls `fill_memory` every time, and
`fill_memory` imports the local adapter whenever memory has no sync version and no features
(`vendor/flipper/v1.5.1/lib/flipper/cloud/configuration.rb:227-242`). So if the local adapter
was down the first time, the next `adapter` call on that configuration fills memory.

The port fills once per configuration: `this._filled ??= new Thread(...)` in `memoryAdapter`
(`packages/flipper/lib/cloud/configuration.ts:216`, `fillMemory` at `:225`). If that fill
fails, a later `adapter()` does not retry it, and memory stays empty until Cloud answers.

It fills once because a repeat fill is async here. `fillMemory` checks that memory is empty,
then awaits the store, then imports. A read, a write or a `sync` that lands during that await
was overwritten by the store's old flags (found in review of trails#12177).

## Acceptance criteria

- [ ] `memoryAdapter` calls `fillMemory` on every call, as Rails does, and a fill that failed
      is retried by the next `adapter()` call, with a test.
- [ ] A fill cannot replace flags that arrived while it was reading the store: for example, it
      checks again that memory is empty at the point where the import replaces the source.
- [ ] `Flipper.instance` stays synchronous, and the tests under "when another adapter is built
      while the store is slow" and the fill-and-sync test in
      `packages/flipper/test/flipper/cloud/configuration.trails.test.ts` still pass.
- [ ] The "fills memory once" paragraph in `packages/flipper/CLAUDE.md` is removed.
