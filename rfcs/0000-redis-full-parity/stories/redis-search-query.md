---
title: "redis: port the search Query builder and its predicates"
status: draft
updated: 2026-12-27
rfc: "0000-redis-full-parity"
cluster: redis-search
packages: ["redis"]
deps: ["redis-search-schema-fields-and-index-definition"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Part of `Redis::Commands::Search`, none of which `@blazetrails/redis` ports. Ruby, under
`vendor/redis/v6.1.1/lib/redis/commands/modules/search/`: `query.rb`.

`Query.build`, `or_` and `and_` evaluate a block against the query (`#evaluate`, `:473`). `escape_text` and `escape_tag` (`:643-650`) decide what reaches the server, so port their patterns exactly.

`test/modules/search_offline_test.rb` (10 of 80): `query_predicate_string`, `predicate_helpers_use_field_alias`, `predicate_helpers_fall_back_to_name_without_alias`, `filter_accepts_numeric_inf_and_exclusive_bounds`, `filter_rejects_non_numeric_bounds`, `query_options_emitted`, `query_explain_score_emits_token`, `query_explain_score_without_with_scores_still_emits_with_scores`, `query_defaults_to_dialect_2`, `query_dialect_override`.

## Acceptance criteria

- [ ] Each class and method is ported line for line at its Ruby name, as a member of `Redis::Commands::Search`.
- [ ] The offline tests named above are ported to `packages/redis/test/modules/search-offline.test.ts` under their Ruby names. They need no server.
