---
title: "Event, EventCollection, Path and PathCollection"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-states"]
deps-rfc: []
est-loc: 360
priority: null
pr: trails#11860
claim: "2026-12-25T19:02:54Z"
assignee: "state-machines-events-and-paths"
blocked-by: null
closed-reason: null
---

## Context

`Event#fire` finds the transition and performs it. Each event defines `ignite`, `igniteBang`,
`canIgnite`, `igniteTransition` and `igniteRefusal`; only the last is synchronous.

`refusal_without_transition` queries with `guard: false`. A refused event records `:guard`,
`:no_transition`, `:halted`, `:contended` or `:action_failed`.

`PathCollection` walks every route between two states in its constructor, evaluating guards.
A constructor cannot await, so it follows trails' `static async new` rule
(`docs/porting/promises.md`).

The specs need a `Machine` and are in the core-specs cluster.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `event.rb` (181 lines)
- `event_collection.rb` (40 lines)
- `path.rb` (57 lines)
- `path_collection.rb` (42 lines)

## Acceptance criteria

- [ ] The four files are ported and type-check.
- [ ] `await PathCollection.new(...)` is the only way to build one, and its constructor is protected.
- [ ] A guard that raises clears the refusal and re-raises, as `Event#fire` does.
