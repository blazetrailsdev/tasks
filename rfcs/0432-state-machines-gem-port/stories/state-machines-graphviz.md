---
title: "state_machines-graphviz: Graph, Renderer and the draw task"
status: in-progress
updated: 2026-12-27
rfc: "0432-state-machines-gem-port"
cluster: state-machines-tools
packages: ["state-machines-graphviz"]
deps: ["state-machines-diagram-builder"]
deps-rfc: []
est-loc: 880
priority: null
pr: trails#11915
claim: "2026-12-27T01:58:25Z"
assignee: "state-machines-graphviz"
blocked-by: null
closed-reason: null
---

## Context

Draws a machine to an image. `Graph` extends `GraphViz` from `ruby-graphviz`, which is
GPL-2.0. RFC § 9 has the replacement: `ts-graphviz` builds the graph and prints DOT, and
`output` runs `dot`.

**Do not read `ruby-graphviz`'s source.** Work from the upstream tests, which are MIT, and
Graphviz's own documentation. If the behaviour of a call is unclear, run the gem.

- `node["shape"]` reads an attribute back, and an unset one is empty.
- Escaping in labels is already done by `dot_text` in `renderer.rb`.
- The task `state-machines:draw` takes `CLASS`, `TARGET`, `FORMAT` and the rest from the
  environment. It is loaded from a trailtie, and trailties is an optional peer.

Depends on the operator's answer to RFC Open question 4.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-graphviz/v0.3.0/lib/`:

- `state_machines-graphviz.rb` (1 line)

`vendor/state-machines-graphviz/v0.3.0/lib/state_machines/`:

- `graphviz.rb` (22 lines)

`vendor/state-machines-graphviz/v0.3.0/lib/state_machines/graphviz/`:

- `graph.rb` (29 lines)
- `renderer.rb` (90 lines)
- `version.rb` (5 lines)

`vendor/state-machines-graphviz/v0.3.0/lib/state_machines/tasks/`:

- `railtie.rb` (9 lines)
- `state_machines.rb` (20 lines)

`vendor/state-machines-graphviz/v0.3.0/test/`:

- `graph_default_test.rb` (18 lines, 4 tests)
- `graph_edges_test.rb` (22 lines, 4 tests)
- `graph_nodes_test.rb` (19 lines, 4 tests)
- `graph_output_test.rb` (17 lines, 1 test)
- `graphviz_draw_test.rb` (35 lines, 4 tests)
- `machine_class_drawing_test.rb` (22 lines, 2 tests)
- `machine_drawing_from_builder_test.rb` (192 lines, 15 tests)
- `machine_drawing_test.rb` (59 lines, 8 tests)
- `machine_drawing_with_dynamic_states_test.rb` (28 lines, 3 tests)
- `machine_drawing_with_integer_states_test.rb` (29 lines, 3 tests)
- `machine_drawing_with_nil_states_test.rb` (28 lines, 3 tests)
- `state_drawing_final_test.rb` (13 lines, 1 test)
- `state_drawing_initial_test.rb` (20 lines, 2 tests)
- `state_drawing_lambda_value_test.rb` (16 lines, 2 tests)
- `state_drawing_nil_name_test.rb` (16 lines, 2 tests)
- `state_drawing_non_final_test.rb` (16 lines, 1 test)
- `state_drawing_test.rb` (25 lines, 4 tests)
- `state_drawing_with_human_name_test.rb` (16 lines, 1 test)
- `test_helper.rb` (5 lines)

`vendor/state-machines-graphviz/v0.3.0/test/files/`:

- `switch.rb` (13 lines)

## Acceptance criteria

- [ ] No code from `ruby-graphviz` is in the repository.
- [ ] The CI job that runs this package installs Graphviz, so the 32 tests that need `dot` run and are not skipped.
- [ ] Without `dot`, `output` raises an error that says to install Graphviz.
- [ ] A label holding a quote, a backslash or a newline draws correctly.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
