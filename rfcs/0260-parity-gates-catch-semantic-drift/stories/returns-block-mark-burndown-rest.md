---
title: "returns-block-mark-burndown-rest"
status: closed
updated: 2026-11-30
rfc: "0260-parity-gates-catch-semantic-drift"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: every pair it listed is converged or shown a detector false positive in trails#10935, which takes the returns-block mark to zero."
---

## Context

Continuation of returns-block-mark-burndown-remaining (trails PR converged sqlite3/abstract disable_referential_integrity, with_temporary_pool_for_each, MailersController#set_locale). Remaining pairs from `pnpm parity:api:returns --gate` (print rows via blockReturnRows in scripts/api-compare/report-void-returns.ts):

- actioncontroller metal/live.rb#each_chunk -> metal/live.ts#eachChunk
- actioncontroller metal/renderers.rb#add_renderer -> metal/renderers.ts#addRenderer
- actiondispatch http/headers.rb#each -> http/headers.ts#each
- actiondispatch journey/router.rb#recognize -> journey/router.ts#recognize
- actiondispatch middleware/stack.rb#insert_after -> middleware/stack.ts#insertAfter
- actiondispatch routing/mapper.rb#collection -> routing/mapper.ts#collection
- actiondispatch routing/mapper.rb#direct -> routing/mapper.ts#direct
- actiondispatch routing/mapper.rb#member -> routing/mapper.ts#member
- actiondispatch routing/mapper.rb#nested -> routing/mapper.ts#nested
- actiondispatch routing/mapper.rb#with_default_scope -> routing/mapper.ts#withDefaultScope
- actiondispatch system_testing/browser.rb#configure -> system-testing/browser.ts#configure
- activemodel type.rb#register -> type.ts#register
- activerecord active_record.rb#after_all_transactions_commit -> active-record.ts#afterAllTransactionsCommit
- activerecord connection_adapters/abstract/schema_statements.rb#change_table -> connection-adapters/abstract/schema-statements.ts#changeTable
- activerecord connection_adapters/abstract/schema_statements.rb#create_join_table -> connection-adapters/abstract/schema-statements.ts#createJoinTable
- activerecord connection_adapters/postgresql_adapter.rb#load_types_queries -> connection-adapters/postgresql-adapter.ts#loadTypesQueries
- activerecord connection_adapters/postgresql/oid/type_map_initializer.rb#register -> connection-adapters/postgresql/oid/type-map-initializer.ts#register
- activerecord connection_adapters/postgresql/oid/type_map_initializer.rb#register_with_subtype -> connection-adapters/postgresql/oid/type-map-initializer.ts#registerWithSubtype
- activerecord connection_adapters/sqlite3_adapter.rb#alter_table -> connection-adapters/sqlite3-adapter.ts#alterTable
- activerecord core.rb#init_with -> core.ts#initWith
- activerecord migration/command_recorder.rb#change_table -> migration/command-recorder.ts#changeTable
- activerecord migration/command_recorder.rb#revert -> migration/command-recorder.ts#revert
- activerecord migration.rb#change_table -> migration.ts#changeTable
- activerecord migration.rb#create_join_table -> migration.ts#createJoinTable
- activerecord migration.rb#create_table -> migration.ts#createTable
- activerecord migration.rb#drop_table -> migration.ts#dropTable
- activerecord migration.rb#revert -> migration.ts#revert
- activestorage service/s3_service.rb#upload_stream -> service/s3-service.ts#uploadStream
- activesupport cache/redis_cache_store.rb#pipeline_entries -> cache/redis-cache-store.ts#pipelineEntries
- activesupport encrypted_file.rb#change -> encrypted-file.ts#change
- activesupport hash_with_indifferent_access.rb#update_with_single_argument -> hash-with-indifferent-access.ts#updateWithSingleArgument
- activesupport testing/time_helpers.rb#stub_object -> testing/time-helpers.ts#stubObject
- mail parts_list.rb#recursive_delete_if -> parts-list.ts#recursiveDeleteIf
- rack directory.rb#each -> directory.ts#each
- rack files.rb#each -> files.ts#each
- rack multipart/parser.rb#get_data -> multipart/parser.ts#getData
- rake task.rb#create_rule -> task.ts#createRule
- thor actions/file_manipulation.rb#gsub_file -> actions/file-manipulation.ts#gsubFile
- thor actions/file_manipulation.rb#gsub_file! -> actions/file-manipulation.ts#gsubFileBang
- trailties application.rb#initializer -> application.ts#initializer
- trailties generators/actions.rb#with_indentation -> generators/actions.ts#withIndentation
- trailties railtie.rb#run_tasks_blocks -> trailtie.ts#runTasksBlocks

Note: migration.rb:579-609 `super { |t| yield ... }` returns super's value, not the block's — likely detector false positives (block-taking call assumed to answer its block).

## Acceptance criteria

- [ ] Each pair returns its block's value as Rails does, or the detector is narrowed for the false positive.
- [ ] `pnpm parity:api:returns --gate --tighten` writes marks down.
