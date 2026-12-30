---
title: "flipper: port the CLI specs"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps: ["flipper-cli"]
deps-rfc: []
est-loc: 320
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

Specs only; the `cloud` examples move to `flipper-cloud-migrate`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/cli_spec.rb` (396 lines, 63 examples)
- `spec/fixtures/environment.rb` (1 lines)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
