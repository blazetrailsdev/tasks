---
title: "State, StateCollection, NodeCollection and StateContext"
status: draft
updated: 2026-12-24
rfc: "0000-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-branch-and-callback"]
deps-rfc: []
est-loc: 780
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`StateContext` is a Ruby `Module` that the state block is evaluated in. `def` inside it
becomes `state.defineMethod(name, fn)`, and any other call is forwarded to the model with an
`if` condition added (`state_context.rb`, `method_missing`).

A method defined for one state calls the model's inherited method in another state, or raises
`NoMethodError` when there is none (`state.rb`, `context`).

Matching a value to a state is synchronous.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `node_collection.rb` (107 lines)
- `state_collection.rb` (33 lines)
- `state.rb` (174 lines)
- `state_context.rb` (40 lines)
- `helper_module.rb` (14 lines)

`vendor/state-machines/v0.306.0/test/unit/node_collection/`:

- `node_collection_after_being_copied_test.rb` (37 lines, 6 tests)
- `node_collection_after_update_test.rb` (28 lines, 4 tests)
- `node_collection_by_default_test.rb` (18 lines, 3 tests)
- `node_collection_test.rb` (19 lines, 3 tests)
- `node_collection_with_indices_test.rb` (34 lines, 6 tests)
- `node_collection_with_matcher_contexts_test.rb` (21 lines, 2 tests)
- `node_collection_with_nil_and_blank_keys_test.rb` (63 lines, 10 tests)
- `node_collection_with_nodes_test.rb` (36 lines, 4 tests)
- `node_collection_with_numeric_index_test.rb` (19 lines, 3 tests)
- `node_collection_with_postdefined_contexts_test.rb` (19 lines, 2 tests)
- `node_collection_with_predefined_contexts_test.rb` (19 lines, 2 tests)
- `node_collection_with_string_index_test.rb` (16 lines, 2 tests)
- `node_collection_with_string_keys_test.rb` (40 lines, 7 tests)
- `node_collection_with_symbol_index_test.rb` (16 lines, 2 tests)
- `node_collection_without_indices_test.rb` (25 lines, 4 tests)

## Acceptance criteria

- [ ] `StateContext` is a Proxy with a row in `docs/method-missing-definers.md`. It does not answer `then`.
- [ ] The condition added to a forwarded call keeps the caller's own `if` and `unless`, sync or async.
- [ ] A state `if` matcher that answers a promise raises.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
