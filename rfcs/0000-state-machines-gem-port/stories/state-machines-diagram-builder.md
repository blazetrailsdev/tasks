---
title: "state_machines-diagram: the parts Graphviz needs"
status: draft
updated: 2026-12-24
rfc: "0000-state-machines-gem-port"
cluster: state-machines-tools
packages: ["state-machines-diagram"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Builder` turns a machine into states and labelled transitions. RFC § 9 explains why only
four of the gem's files are ported.

It builds on `Diagrams::StateDiagram` from the `diagram` gem (MIT,
`https://github.com/seuros/diagram-ruby`), with its `State` and `Transition` elements and the
base class they need, 224 lines at most. Only `addState`, `addTransition`, `states`,
`transitions` and `TERMINAL` are used.

`Conditions.constant` recognises guards written as constant Ruby strings, such as `'false'`.
Those do not exist here (RFC § 2).

Depends on the operator's answer to RFC Open question 3.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-diagram/v0.4.0/lib/state_machines/diagram/`:

- `version.rb` (5 lines)
- `builder.rb` (101 lines)
- `introspection.rb` (88 lines)
- `labels.rb` (63 lines)
- `conditions.rb` (31 lines)

`vendor/state-machines-diagram/v0.4.0/test/`:

- `test_helper.rb` (37 lines)
- `branch_callbacks_test.rb` (82 lines, 8 tests)

`vendor/state-machines-diagram/v0.4.0/test/models/`:

- `phoenix.rb` (40 lines)

## Acceptance criteria

- [ ] The package exists and is parity-enrolled. The files left out are `unportedFiles` rows, and their tests are excluded the same way.
- [ ] The `diagram` gem's license notice is in the package's `NOTICE`.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
