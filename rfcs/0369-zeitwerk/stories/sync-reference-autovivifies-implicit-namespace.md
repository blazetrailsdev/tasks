---
title: "sync-reference-autovivifies-implicit-namespace"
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

Zeitwerk sets an implicit namespace (a directory with no defining file) as an autoload, and the first reference to it creates the module synchronously: `on_dir_autoloaded` runs `cref.set(Module.new)` (`vendor/zeitwerk/v2.8.1/lib/zeitwerk/loader/callbacks.rb:52-54`). That call reads no file, so it needs no I/O.

In trails, `Loader#setup` leaves the directory as an autoload (`packages/zeitwerk/lib/loader.ts`, `visitSubdir` → `defineAutoload(cref, subdir)`), and a synchronous `constGet(TopLevel, "Bukkits")` after `setup()` and before `eagerLoad()` does not autovivify it. The module exists only after an awaited load (`onDirAutoloaded`, `packages/zeitwerk/lib/loader/callbacks.ts`).

This is why a generated plugin's `bin/trails` has to import `lib/<name>.ts` (which runs `eagerLoad`) before `engine/commands` imports `ENGINE_PATH`: `requireApplicationBang` imports `lib/<name>/engine.ts` first (`railties/lib/rails/command/actions.rb:14`), and its `isolateNamespace` reads the namespace at module evaluation. A template carries no JSDoc, so that import is recorded in `packages/trailties/CLAUDE.md` § "A generated Ruby module is its directory", which names this story (`generated-module-wrap-is-not-erasable-syntax`, trails#11598).

## Acceptance criteria

- [ ] A synchronous reference to a directory autoload (`constGet`, `Cref#get`) autovivifies the module as `on_dir_autoloaded` does, in line, without an awaited load.
- [ ] A test in `packages/zeitwerk/test/autovivification.test.ts` reads an implicit namespace after `setup()` only.
- [ ] The plugin `bin/trails.tt` import of `lib/<name>.ts` is removed once `bin/trails` boots without it, and the `packages/trailties/CLAUDE.md` paragraph that records it is deleted.
