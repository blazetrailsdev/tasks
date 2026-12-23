---
title: "flipper: port the Poller specs"
status: ready
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-poller-and-poll-adapter"]
deps-rfc: []
est-loc: 490
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Specs only.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/poller_spec.rb` (576 lines, 23 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
- [ ] Examples that assert on state after a `fork` are parked with a
      `PERMANENT-SKIP:` line citing `docs/porting/runtime-facts.md`.
