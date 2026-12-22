---
title: "flipper: port the Flipper and DSL specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-dsl-and-entry"]
deps-rfc: []
est-loc: 670
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Specs only, with the `a DSL feature` shared examples from
`spec/spec_helper.rb`. The one example that builds a Cloud configuration
(`flipper_spec.rb:258`) moves to `flipper-cloud-entry`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper_spec.rb` (435 lines, 62 examples)
- `spec/flipper/dsl_spec.rb` (375 lines, 51 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
