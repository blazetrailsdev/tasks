---
title: "flipper: port the Cloud configuration and shared-memory specs"
status: in-progress
updated: 2027-01-02
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-cloud-entry"]
deps-rfc: []
est-loc: 490
priority: null
pr: trails#12204
claim: "2027-01-02T02:09:54Z"
assignee: "flipper-api-params-and-action"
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
