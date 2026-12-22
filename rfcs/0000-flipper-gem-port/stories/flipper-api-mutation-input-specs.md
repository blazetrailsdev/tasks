---
title: "flipper: port the API mutation-input specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-api
packages: ["flipper"]
deps: ["flipper-api-gates"]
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

Malformed and mismatched input, over JSON, form and multipart bodies.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/api/mutation_input_spec.rb` (527 lines, 90 examples)
- `spec/flipper/api/mutation_transport_compatibility_test.rb` (209 lines)
- `spec/flipper/api/rack_2_compatibility_test.rb` (45 lines)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
- [ ] `rack_2_compatibility_test.rb` and the examples that need Rack 2 are
      `PERMANENT` rows: trails ships rack 3.2.8 only.
