---
title: "flipper: port the Cloud memory-read and sync-version specs"
status: ready
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-cloud-entry"]
deps-rfc: []
est-loc: 510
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

- `spec/flipper/cloud/memory_reads_spec.rb` (506 lines, 27 examples)
- `spec/flipper/sync_version_spec.rb` (151 lines, 6 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
