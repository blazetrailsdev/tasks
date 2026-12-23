---
title: "flipper: port the Http adapter specs"
status: draft
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-http-adapter", "flipper-api-gates", "flipper-pstore-adapter"]
deps-rfc: []
est-loc: 590
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The shared adapter examples here run against a real `Flipper::Api` server, so
this follows the API actions.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/adapters/http_spec.rb` (692 lines, 104 examples)
- `spec/fixtures/feature.json` (31 lines)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
