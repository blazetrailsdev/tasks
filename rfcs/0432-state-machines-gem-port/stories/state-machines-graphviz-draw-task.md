---
title: "state_machines-graphviz: the draw task, its trailtie and the remaining 30 tests"
status: in-progress
updated: 2026-12-27
rfc: "0432-state-machines-gem-port"
cluster: state-machines-tools
packages: ["state-machines-graphviz"]
deps:
  - state-machines-graphviz
deps-rfc: []
est-loc: 640
priority: null
pr: trails#11939
claim: "2026-12-27T13:58:25Z"
assignee: "state-machines-graphviz-draw-task"
blocked-by: null
closed-reason: null
---

## Context

`state-machines-graphviz` shipped `Graph`, `Renderer`, `Graphviz.draw` and 34 of the gem's 64 tests.
The whole port was about 1,600 lines, over the 1,000-line ceiling, so this story has the rest. Its code is
written and passed all 64 tests on 2026-12-26. It is on the branch
`state-machines-graphviz-rest` of `blazetrailsdev/trails`. Copy the files from it. Do not merge it: it is
based on an older main and also holds the code that already shipped.

**The draw task.** `packages/state-machines-graphviz/lib/graphviz.ts` does not load a trailtie yet.

- `vendor/state-machines-graphviz/v0.3.0/lib/state_machines/graphviz.rb:31`: `require
'state_machines/tasks/railtie' if defined?(Rails)`.
- `vendor/state-machines-graphviz/v0.3.0/lib/state_machines/tasks/railtie.rb:5-11`: the Railtie, which
  loads the rake file. `packages/pundit/lib/trailtie.ts` is the pattern for an optional trailties peer.
- `vendor/state-machines-graphviz/v0.3.0/lib/state_machines/tasks/state_machines.rb:7-28`: the task. It
  is `state-machines:draw` here, and `rake` becomes an optional peer too.

**The tests**, in `vendor/state-machines-graphviz/v0.3.0/test/`:

- `machine_drawing_from_builder_test.rb` (15 tests)
- `machine_drawing_with_dynamic_states_test.rb`, `machine_drawing_with_integer_states_test.rb` and
  `machine_drawing_with_nil_states_test.rb` (3 each)
- `machine_class_drawing_test.rb` (2), with `files/switch.rb`
- `graph_output_test.rb` (1) and `state_drawing_initial_test.rb` (2)
- `graphviz_draw_test.rb:38-43`, `test_requiring_the_draw_task_leaves_the_global_renderer_alone` (1)

`ruby-graphviz` is GPL-2.0. Do not read its source
(`packages/state-machines-graphviz/CLAUDE.md`).

## Acceptance criteria

- [ ] `trails state-machines:draw CLASS=Vehicle` draws every machine of the class, and `FILE`, `TARGET`, `FORMAT`, `FONT`, `ORIENTATION` and `HUMAN_NAMES` work as in the gem. A trails-only test runs the task.
- [ ] Importing the package without trailties or rake installed works.
- [ ] The 30 tests above are ported under their upstream names and pass, so `pnpm parity:test` shows 64 of 64 for the package.
- [ ] The README describes the task.
