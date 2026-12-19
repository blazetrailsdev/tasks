---
title: "loader-for-package-reentry-deadlocks-during-eager-load"
status: draft
updated: 2026-12-19
rfc: "0369-zeitwerk"
cluster: null
packages: []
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

Prototyping `generated-module-wrap-is-not-erasable-syntax` (2026-12-18): a generated plugin's `lib/bukkits.ts` ran `await Registry.loaderForPackage(pkg, { namespace: Object })`, `await loader.setup()` and `await loader.eagerLoad()`. When `lib/bukkits/engine.ts` itself also called `Registry.loaderForPackage(pkg)` and `loader.setup()` at module evaluation, entering through `lib/bukkits.ts` raised `ThreadError: deadlock; recursive locking` (`packages/ruby-compat/lib/mutex.ts`). The eager load imported `engine.ts` while a lock was still held, and `engine.ts` asked for it again.

Not yet traced which lock: `PACKAGE_MUTEX` in `Registry.loaderForPackage` (`packages/zeitwerk/lib/registry.ts`), or the loader's `mutex` in `setup` (`packages/zeitwerk/lib/loader.ts:227-228`). In Ruby, `Mutex#synchronize` is not re-entrant either, but `Zeitwerk::Loader#setup` returns early when `@setup` is set (`vendor/zeitwerk/v2.8.1/lib/zeitwerk/loader.rb`, `setup`), and a file loaded during eager load runs on the same thread outside `setup`'s lock.

## Acceptance criteria

- [ ] The lock that re-enters is identified and cited.
- [ ] A file eager-loaded by a loader can call `Registry.loaderForPackage` for its own package and `setup()` without deadlocking, as a Ruby gem file calling `Zeitwerk::Loader.for_gem` during eager load can.
- [ ] A regression test in `packages/zeitwerk/test/` fails on the current code.
