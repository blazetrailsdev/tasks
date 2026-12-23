---
title: "flipper: port the Cloud configuration and shared-memory specs"
status: draft
updated: 2026-12-22
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-cloud-entry"]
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

- `spec/flipper/cloud/configuration_spec.rb` (351 lines, 36 examples)
- `spec/flipper/cloud/shared_memory_spec.rb` (256 lines, 19 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
