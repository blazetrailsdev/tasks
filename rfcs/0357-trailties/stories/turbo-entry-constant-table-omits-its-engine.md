---
title: "turbo-entry-constant-table-omits-its-engine"
status: draft
updated: 2026-12-27
rfc: "0357-trailties"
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

`@blazetrails/turbo`'s entry loads its engine, as `require "turbo/engine"` does
(`vendor/turbo-rails/v2.0.23/lib/turbo-rails.rb:1`). `packages/turbo/lib/index.ts:1` imports it as `@blazetrails/turbo/engine` and
not as `./engine.js`, because `entryGraph` (`packages/parity/lib/api-compare/class-paths.ts:557`) follows relative imports only.
With a relative import `pnpm parity:class-paths --package turbo` walks the engine's graph and stops on four classes, "a new walked
export with no Ruby counterpart":

- `app/controllers/turbo/native/navigation-controller.ts::NavigationController`
- `app/models/turbo/debouncer.ts::Debouncer`
- `app/models/turbo/streams/tag-builder.ts::TagBuilder`
- `app/models/turbo/thread-debouncer.ts::ThreadDebouncer`

Each is a Ruby class (`vendor/turbo-rails/v2.0.23/app/models/turbo/debouncer.rb:1` is `class Turbo::Debouncer`), so
`@noRailsEquivalent` would be false. It also removes the four `constants.<file>.generated.ts` tables of `LAZY_DIRS`
(`class-paths.ts:298`), which let a job or the channel load alone. So turbo's constant table names 4 of its 20 classes.

## Acceptance criteria

- `packages/turbo/lib/index.ts` imports `./engine.js`, and `pnpm parity:class-paths --package turbo` passes with the four classes
  paired with their Ruby classes and no receipt on them.
- `Turbo::Engine` and the engine's other classes are in turbo's constant table.
- A broadcast job and `StreamsChannel` still load alone with their constant seated.
