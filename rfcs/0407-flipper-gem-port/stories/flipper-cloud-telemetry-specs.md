---
title: "flipper: port the Cloud telemetry specs"
status: in-progress
updated: 2027-01-01
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-cloud-configuration"]
deps-rfc: []
est-loc: 370
priority: null
pr: trails#12187
claim: "2027-01-01T21:51:33Z"
assignee: "flipper-cloud-entry"
blocked-by: null
closed-reason: null
---

## Context

Specs only.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/cloud/telemetry_spec.rb` (318 lines, 9 examples)
- `spec/flipper/cloud/telemetry/submitter_spec.rb` (131 lines, 24 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
- [ ] Examples that assert on state after a `fork` are parked with a
      `PERMANENT-SKIP:` line.
- [ ] The header example in `submitter_spec.rb` (`:49-50`) expects the
      `client-language` values ruled on in RFC Open question 5.
