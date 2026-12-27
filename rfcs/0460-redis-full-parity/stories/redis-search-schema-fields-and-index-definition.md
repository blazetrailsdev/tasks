---
title: "redis: port the search schema, field and index definition classes"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-search
packages: ["redis"]
deps: []
deps-rfc: []
est-loc: 530
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

Part of `Redis::Commands::Search`, none of which `@blazetrails/redis` ports. Ruby, under
`vendor/redis/v6.1.1/lib/redis/commands/modules/search/`: `field.rb`, `schema.rb`, `index_definition.rb`.

`field.rb` and `query.rb` refer to each other. Five predicate helpers in `field.rb` are left to `redis-search-query`, which ports the predicate classes and `Query#add_predicate` they call: `TagField#eq` (`:80`), `TextField#match` (`:133`), and `NumericField#gt`, `#lt` and `#between` (`:153`, `:162`, `:172`). This story still ports the `query` constructor parameter and accessor on `Field`, typed `unknown` until `Query` exists.

`dialect.rb` holds only `DEFAULT_DIALECT` and comes with it. `Schema.build`, `SchemaDefinition#vector_field` and `VectorFieldDefinition` run their block with `instance_eval`; in trails that is a `function` block called with the object as `this`, as `Railtie#configure` takes one.

`test/modules/search_offline_test.rb` (17 of 80): `schema_definition_fields`, `schema_to_args_starts_with_schema_keyword`, `schema_field_lookup_by_name_or_alias`, `text_field_supports_index_missing`, `svs_vamana_vector_field_to_args`, `vector_field_block_dsl_upcases_values`, `vector_field_rejects_unknown_algorithm`, `vector_field_rejects_sortable`, `vector_field_rerank`, `vector_field_hnsw_sq8_compression`, `index_definition_on_json`, `index_definition_on_hash`, `index_definition_rejects_unknown_type`, `index_definition_exposes_prefixes`, `index_definition_prefix_is_nil_safe`, `index_definition_accepts_single_string_prefix`, `index_definition_emits_explicit_zero_score`.

## Acceptance criteria

- [ ] Each class and method, except the five predicate helpers, is ported line for line at its Ruby name, as a member of `Redis::Commands::Search`.
- [ ] The offline tests named above are ported to `packages/redis/test/modules/search-offline.test.ts` under their Ruby names. They need no server.
