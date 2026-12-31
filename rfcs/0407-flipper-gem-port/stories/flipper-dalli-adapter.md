---
title: "flipper: port the Dalli adapter"
status: in-progress
updated: 2026-12-31
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-cache-adapters"]
deps-rfc: []
est-loc: 160
priority: null
pr: trails#12107
claim: "2026-12-31T02:59:53Z"
assignee: "flipper-api-params-and-action"
blocked-by: null
closed-reason: null
---

## Context

On `@blazetrails/dalli`, optional peer. The specs need a memcached lane.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/dalli.rb` (33 lines)
- `lib/flipper-dalli.rb` (1 lines)
- `spec/flipper/adapters/dalli_spec.rb` (161 lines, 87 examples)
- `test/adapters/dalli_test.rb` (22 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
