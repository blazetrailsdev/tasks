---
title: "flipper: port Feature"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-memory-adapter"]
deps-rfc: []
est-loc: 280
priority: null
pr: trails#12051
claim: "2026-12-30T01:10:29Z"
assignee: "flipper-expression-binary-function-name"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. Specs are in the three `flipper-feature-specs-*` stories,
which need the entry module.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/feature.rb` (557 lines)

## Acceptance criteria

- [ ] Every file above ported.
- [ ] Every `Feature` method that reads or writes the adapter returns a
      promise, `state` and the `*_value` readers included; `gates`, `key` and
      `toString` do not.
- [ ] `inspect` cannot await, so it leaves out the state and enabled gates,
      with a receipt; the RFC's § Design 3 says why.
- [ ] A trails smoke test enables and checks each gate on the Memory adapter.
