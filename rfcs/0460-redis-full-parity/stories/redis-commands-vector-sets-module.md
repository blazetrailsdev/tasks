---
title: "redis: port the vector set commands"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-commands
packages: ["redis"]
deps: ["redis-hash-member-order-and-redundant-casts", "redis-lint-modules-count-in-parity-test"]
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`Redis::Commands` includes `VectorSets` (`vendor/redis/v6.1.1/lib/redis/commands.rb:47`), which `@blazetrails/redis` does not port.

- Ruby: `vendor/redis/v6.1.1/lib/redis/commands/vector_sets.rb` (13 commands).
- Reply lambdas in `commands.rb`: `BoolifyBoolean` (`:59`), `FloatifyArray` (`:118`), `HashifyVectorEmbeddingRaw` (`:159`), `HashifyVectorScores` (`:174`), `HashifyVectorScoresWithAttribs` (`:189`), `HashifyVectorLinksWithScores` (`:201`).
- `Redis::Distributed`: `vadd` to `vrange` (`distributed.rb:1587-1649`).
- `test/redis/commands_on_vector_sets_test.rb` (1): `vadd_in_pipeline`.

`vendor/redis/v6.1.1/test/lint/vector_sets.rb` holds 53 tests that `packages/redis/test/lint/` does not port. It is included by `distributed/commands_on_vector_sets_test.rb` and `redis/commands_on_vector_sets_test.rb`.

Tests: `vadd`, `vadd_with_fp32_blob`, `vadd_with_reduce`, `vadd_with_quantization`, `vadd_with_unknown_quantization`, `vadd_with_cas_ef_and_m`, `vcard`, `vcard_with_missing_key`, `vdim`, `vdim_with_reduce`, `vdim_with_missing_key`, `vemb`, `vemb_with_noquant`, `vemb_with_missing_element_or_key`, `vemb_raw`, `vemb_raw_with_noquant`, `vgetattr`, `vgetattr_raw`, `vgetattr_with_no_attributes`, `vgetattr_with_missing_element_or_key`, `vinfo`, `vinfo_with_noquant`, `vinfo_with_missing_key`, `vismember`, `vismember_with_missing_key`, `vlinks`, `vlinks_with_scores`, `vlinks_with_missing_element_or_key`, `vrandmember`, `vrandmember_with_positive_count`, `vrandmember_with_negative_count`, `vrandmember_with_missing_key`, `vrange`, `vrange_with_boundaries`, `vrange_with_count_iteration`, `vrange_with_missing_key`, `vrem`, `vrem_with_missing_element_or_key`, `vrem_last_element_deletes_the_key`, `vsetattr`, `vsetattr_overwrites_existing_attributes`, `vsetattr_with_json_string`, `vsetattr_deletes_attributes`, `vsetattr_with_missing_element_or_key`, `vsim`, `vsim_with_scores`, `vsim_with_scores_and_attribs`, `vsim_with_attribs`, `vsim_with_options`, `vsim_with_filter`, `vsim_requires_exactly_one_query_form`, `vsim_with_missing_key`, `vadd_with_attributes`.

## Acceptance criteria

- [ ] Each method is ported at its Ruby name in `packages/redis/lib/commands/vector-sets.ts`, and `VectorSets` is the last module `Commands` includes.
- [ ] `Distributed` gains the matching delegations, in Ruby order.
- [ ] Every test named above is ported under its Ruby name, with its assertions and its `target_version` / `omit_version` guards (`t.targetVersion`, `t.omitVersion`).
- [ ] A reply that differs from the gem is fixed in `packages/redis/lib` in the same PR, never by changing the assertion.
- [ ] No ported test skips against the `redis:8.12` server CI runs.
