---
title: "flipper: port the engine Cloud specs"
status: in-progress
updated: 2027-01-02
rfc: "0407-flipper-gem-port"
cluster: flipper-cloud
packages: ["flipper"]
deps: ["flipper-cloud-entry", "flipper-engine-specs"]
deps-rfc: []
est-loc: 290
priority: null
pr: trails#12204
claim: "2027-01-02T02:09:54Z"
assignee: "flipper-api-params-and-action"
blocked-by: null
closed-reason: null
---

## Context

Named Cloud instances in the `cloudless` context (webhook paths, collisions,
credentials), then the engine with a Cloud token from the environment and from
credentials.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/engine_spec.rb:355-567`
- `spec/flipper/engine_spec.rb:610-748`

## Acceptance criteria

- [ ] Every file above ported by name and passing.
