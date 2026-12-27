---
title: "redis: port the search Query builder and its predicates"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-search
packages: ["redis"]
deps: ["redis-search-schema-fields-and-index-definition"]
deps-rfc: []
est-loc: 680
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

Part of `Redis::Commands::Search`, none of which `@blazetrails/redis` ports. Ruby, under
`vendor/redis/v6.1.1/lib/redis/commands/modules/search/`: `query.rb`, and the five predicate helpers of `field.rb`.

The helpers are `TagField#eq` (`field.rb:80`), `TextField#match` (`:133`), and `NumericField#gt`, `#lt` and `#between` (`:153`, `:162`, `:172`). `redis-search-schema-fields-and-index-definition` ports the rest of `field.rb` and leaves these here, because each builds a predicate class from `query.rb` and calls `query.add_predicate`. `Query#tag`, `#text` and `#numeric` (`:422-439`) build fields in turn, so the two files need each other: read one side at call time so that `pnpm parity:import-cycles` gains no cycle.

`Query.build`, `or_` and `and_` evaluate a block against the query (`#evaluate`, `:473`). `escape_text` and `escape_tag` (`:643-650`) decide what reaches the server, so port their patterns exactly.

`test/modules/search_offline_test.rb` (10 of 80): `query_predicate_string`, `predicate_helpers_use_field_alias`, `predicate_helpers_fall_back_to_name_without_alias`, `filter_accepts_numeric_inf_and_exclusive_bounds`, `filter_rejects_non_numeric_bounds`, `query_options_emitted`, `query_explain_score_emits_token`, `query_explain_score_without_with_scores_still_emits_with_scores`, `query_defaults_to_dialect_2`, `query_dialect_override`.

## Acceptance criteria

- [ ] The five helpers are methods of their field classes in `search/field.ts`, at their Ruby positions, and `Field#query` is typed as `Query`.
- [ ] Each class and method is ported line for line at its Ruby name, as a member of `Redis::Commands::Search`.
- [ ] The offline tests named above are ported to `packages/redis/test/modules/search-offline.test.ts` under their Ruby names. They need no server.
