---
title: "state_machines-diagram: the parts Graphviz needs"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-tools
packages: ["state-machines-diagram"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 760
priority: null
pr: trails#11899
claim: "2026-12-26T18:58:23Z"
assignee: "state-machines-diagram-builder"
blocked-by: null
closed-reason: null
---

## Context

`Builder` turns a machine into states and labelled transitions. RFC § 9 explains why only
four of the gem's files are ported.

It builds on `Diagrams::StateDiagram` from the `diagram` gem. The six files that class needs
are ported into `lib/diagrams/` of the same package. `base.rb` restores a diagram from a hash
by its type; only `state` exists here.

`branch_callbacks_test.rb#test_the_text_renderer_shows_them` calls `renderer.rb`, which is not
ported, so that test is excluded with it.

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

`vendor/diagram/v0.4.0/lib/diagrams/`:

- `state_diagram.rb` (19 lines)
- `base.rb` (88 lines)
- `check.rb` (70 lines)
- `element.rb` (20 lines)

`vendor/diagram/v0.4.0/lib/diagrams/elements/`:

- `state.rb` (11 lines)
- `transition.rb` (16 lines)

`vendor/diagram/v0.4.0/test/diagrams/`:

- `state_diagram_test.rb` (33 lines, 5 tests)

## Acceptance criteria

- [ ] The package exists and is parity-enrolled for both gems. The files left out are `unportedFiles` rows.
- [ ] Their tests are excluded the same way, and `test_the_text_renderer_shows_them` by name.
- [ ] Both gems are in the package's `NOTICE`.
- [ ] Every other test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
