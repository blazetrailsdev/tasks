---
title: "flipper: port the Cloud and webhook middleware specs"
status: in-progress
updated: 2027-01-02
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-cloud-entry"]
deps-rfc: []
est-loc: 540
priority: null
pr: trails#12202
claim: "2027-01-02T02:33:37Z"
assignee: "flipper-cloud-middleware-specs"
blocked-by: null
closed-reason: null
---

## Context

Specs only.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/cloud_spec.rb` (268 lines, 19 examples)
- `spec/flipper/cloud/middleware_spec.rb` (385 lines, 16 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
