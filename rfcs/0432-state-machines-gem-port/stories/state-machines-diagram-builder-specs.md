---
title: "state_machines-diagram: Builder specs and models"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-tools
packages: ["state-machines-diagram"]
deps: ["state-machines-diagram-builder"]
deps-rfc: []
est-loc: 640
priority: null
pr: trails#11906
claim: "2026-12-26T22:38:24Z"
assignee: "state-machines-diagram-builder-specs"
blocked-by: null
closed-reason: null
---

## Context

Specs for the builder. The other models under `test/models/` are used only by the tests of
the files left out.

One test asserts on `SchemaBuilder`, which is not ported. It is about Ruby source in a guard
string, so it is `PERMANENT-SKIP` anyway.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-diagram/v0.4.0/test/`:

- `builder_test.rb` (448 lines, 34 tests)

`vendor/state-machines-diagram/v0.4.0/test/models/`:

- `regiment.rb` (189 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
- [ ] The `testGates` exemption of the `state-machines-diagram` unit is removed from `packages/state-machines-diagram/parity.config.ts`, and the unit is back in the `testGates` list of `packages/parity/test/config.test.ts`.
