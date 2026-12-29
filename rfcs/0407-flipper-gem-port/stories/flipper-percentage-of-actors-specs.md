---
title: "flipper: port the percentage-of-actors specs and pin the buckets to Ruby"
status: in-progress
updated: 2026-12-29
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-gates"]
deps-rfc: []
est-loc: 230
priority: null
pr: trails#12039
claim: "2026-12-29T21:15:31Z"
assignee: "flipper-memory-adapter"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 7. An actor must fall in the same bucket in Ruby and in trails,
or moving an app over reshuffles every rollout.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/gates/percentage_of_actors_spec.rb` (170 lines, 10 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
- [ ] All 10 examples ported.
- [ ] A trails test compares the gate and the `PercentageOfActors` expression
      over at least 1,000 (feature name, actor ids, percentage) rows,
      non-ASCII ids and multi-actor checks included, with a fixture generated
      by the Ruby gem. The generator script is checked in.
