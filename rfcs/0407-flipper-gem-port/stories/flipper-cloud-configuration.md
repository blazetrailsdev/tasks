---
title: "flipper: port the Cloud configuration and memory reads"
status: draft
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-cloud-telemetry", "flipper-poller-and-poll-adapter", "flipper-wrapping-adapters"]
deps-rfc: []
est-loc: 470
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Open question 3: filling memory from the store at boot is async work
inside a synchronous `initialize`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/cloud/configuration.rb` (407 lines)
- `lib/flipper/cloud/memory_adapter.rb` (43 lines)
- `lib/flipper/cloud/shared_memory.rb` (112 lines)
- `lib/flipper/cloud/url_validator.rb` (26 lines)
- `spec/flipper/cloud/memory_adapter_spec.rb` (124 lines, 49 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `Flipper.instance` stays synchronous with Cloud configured.
