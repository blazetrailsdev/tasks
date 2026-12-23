---
title: "flipper: port the named-instance specs"
status: draft
updated: 2026-12-22
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-named-instances"]
deps-rfc: []
est-loc: 560
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Examples that build a Cloud instance move to `flipper-cloud-entry`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/named_instances_spec.rb` (664 lines, 46 examples)
- `spec/flipper/named_instances.regression-1_spec.rb` (29 lines, 2 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
