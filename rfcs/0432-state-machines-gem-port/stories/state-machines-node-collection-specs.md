---
title: "NodeCollection specs"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core-specs
packages: ["state-machines"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 420
priority: null
pr: trails#11860
claim: "2026-12-25T19:03:15Z"
assignee: "state-machines-node-collection-specs"
blocked-by: null
closed-reason: null
---

## Context

Specs for the indexed collection behind states and events. Each one builds a `Machine`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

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

`vendor/state-machines/v0.306.0/test/files/`:

- `node.rb` (5 lines)

## Acceptance criteria

- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
