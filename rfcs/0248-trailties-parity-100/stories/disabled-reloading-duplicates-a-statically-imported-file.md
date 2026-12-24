---
title: "disabled-reloading-duplicates-a-statically-imported-file"
status: done
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11786
claim: "2026-12-24T03:01:56Z"
assignee: "build-watch-survives-a-failed-boot-eager-load"
blocked-by: null
closed-reason: null
---

## Context

Reloading disabled, `app/alpha.ts` importing `./zed.ts`, and `app/broken.ts` raising between them:
`setup`, a failed `eagerLoad`, `unload`, a repaired `broken.ts`, `setup`, `eagerLoad` leaves
`Alpha.Zed !== Zed` (run under Node 26 on trails#11766). `alpha.ts`'s static import evaluated
`zed.ts` at generation 1, but its own autoload had not fired, so it is in neither
`$LOADED_FEATURES` nor `Loader#_loadedGenerations`, and `_evaluation` / `_generationOf`
(`packages/zeitwerk/lib/core-ext/kernel.ts`) import it at generation 2. In Ruby a file `alpha.rb`
reached is loaded through its autoload, so `on_file_autoloaded`
(`vendor/zeitwerk/v2.8.1/lib/zeitwerk/loader/callbacks.rb:9-29`) sees it, and `unload` leaves it
seated with reloading disabled.

Node installs the resolve hook at the first `unload`, so nothing has recorded which files a static
import reached at generation 1. Importing every unrecorded file at its old URL is not a fix: the
module map keeps a rejected module, so a file that imported the raising one would fail for good.

## Acceptance criteria

- With reloading disabled, a file evaluated by a loaded file's static import before a failed eager
  load keeps its class across `unload`, `setup` and `eagerLoad`.
- A file that raised, and a file that failed because it imports one, still load after the repair.
- A subprocess test in `packages/zeitwerk/test/reload-generation.trails.test.ts` covers both, and
  the sentence naming this story in `packages/zeitwerk/CLAUDE.md` is deleted.
