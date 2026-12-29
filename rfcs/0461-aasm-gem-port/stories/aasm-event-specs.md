---
title: "Event specs, including arguments and keywords"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core-specs
packages: ["aasm"]
deps: ["aasm-dsl-and-instance"]
deps-rfc: []
est-loc: 670
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-event-specs"
blocked-by: null
closed-reason: null
---

## Context

Events with arguments, and callbacks that take keywords. A keyword argument is a trailing
options object.

If the first argument names a state the event can reach, it picks that state. Upstream does this
for a Symbol and refuses a String of the same name. trails has one string type, so it picks the
state.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/spec/unit/`:

- `event_spec.rb` (342 lines, 41 tests)
- `event_multiple_spec.rb` (59 lines, 11 tests)
- `event_with_keyword_arguments_spec.rb` (26 lines, 6 tests)
- `class_with_keyword_arguments_spec.rb` (23 lines, 4 tests)

`vendor/aasm/v6.0.0/spec/models/`:

- `foo.rb` (86 lines)
- `parametrised_event.rb` (33 lines)
- `this_name_better_not_be_in_use.rb` (10 lines)
- `parametrised_event_multiple.rb` (24 lines)
- `event_with_keyword_arguments.rb` (19 lines)
- `class_with_keyword_arguments.rb` (46 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes.
