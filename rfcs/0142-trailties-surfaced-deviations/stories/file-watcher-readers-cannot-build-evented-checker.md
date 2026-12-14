---
title: "file-watcher-readers-cannot-build-evented-checker"
status: draft
updated: 2026-12-12
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`EventedFileUpdateChecker` has async `initialize` work, so it is a protected
constructor plus `static async new`
(`packages/activesupport/lib/evented-file-update-checker.ts:20-37`). Every
reader of `config.file_watcher` still writes `new FileWatcher(files, dirs, block)`,
which hands `files` to the constructor's `block` and `dirs` to its `core`, and
raises `this._core.finalizer is not a function`:

- `packages/trailties/lib/application/finisher.ts:298`
- `packages/trailties/lib/trailties/i18n.ts:126`
- `packages/activerecord/lib/migration.ts:2136`
- `packages/trailties/lib/trailties/action-view.ts:167` (passes it to `ViewReloader`)

So `config.fileWatcher = EventedFileUpdateChecker` breaks boot wherever
reloading is enabled. It is also not exported from the
`@blazetrails/activesupport` index, so `test/application/watcher.test.ts` sets
the watcher to `undefined`. That test stays green only because it sets
`Trails.env = "test"`, where reloading is off. Rails runs it in development:
`vendor/rails/v8.1.4.1/railties/test/application/watcher_test.rb`.

## Acceptance criteria

- Each reader of `config.fileWatcher` builds either checker, awaiting an
  async one.
- `watcher.test.ts` runs in development with the real
  `EventedFileUpdateChecker`, and its `Trails.env = "test"` line is removed.
