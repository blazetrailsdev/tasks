---
title: "converge-returns-block-nested-final-yield-pairs"
status: in-progress
updated: 2026-11-29
rfc: "0260-parity-gates-catch-semantic-drift"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10904
claim: "2026-11-29T16:13:44Z"
assignee: "converge-returns-block-nested-final-yield-pairs"
blocked-by: null
closed-reason: null
---

## Context

`returns-block-detects-nested-final-yield` extends `returns_block?`
(`scripts/api-compare/extract-ruby-api.rb:2837`) to descend into a final
`if` / `unless` / `elsif` / ternary / `case` / `begin` arm and a `def`'s
`rescue` / `else` arms (not `ensure`). With that detector, measured on
2026-11-28 against main 4ee4bed100, `pnpm parity:api:returns --gate` grows in
19 packages (activerecord 34 → 57, thor 2 → 7, …). The mark is only-shrink, so
these pairs must return their block's value before the detector can land.

Pairs (TS `void` / `Promise<void>` where the Rails body answers the block):

```text
returns-block gate: 19 package(s) GREW past the committed mark.
Return the block's value, as Rails does, rather than raising the mark.
  + actiondispatch: mark 13 → current 16
      http/headers.ts#each  <-  http/headers.rb#each
      http/mime-type.ts#each  <-  http/mime_type.rb#each
      journey/router.ts#recognize  <-  journey/router.rb#recognize
      journey/routes.ts#each  <-  journey/routes.rb#each
      middleware/callbacks.ts#before  <-  middleware/callbacks.rb#before
      middleware/callbacks.ts#after  <-  middleware/callbacks.rb#after
      middleware/stack.ts#each  <-  middleware/stack.rb#each
      middleware/stack.ts#insertAfter  <-  middleware/stack.rb#insert_after
      request/session.ts#each  <-  request/session.rb#each
      routing/mapper.ts#withDefaultScope  <-  routing/mapper.rb#with_default_scope
      routing/mapper.ts#collection  <-  routing/mapper.rb#collection
      routing/mapper.ts#member  <-  routing/mapper.rb#member
      routing/mapper.ts#nested  <-  routing/mapper.rb#nested
      routing/mapper.ts#direct  <-  routing/mapper.rb#direct
      routing/mapper.ts#resolve  <-  routing/mapper.rb#resolve
      system-testing/browser.ts#configure  <-  system_testing/browser.rb#configure
  + activemodel: mark 1 → current 2
      attribute-methods.ts#defineAttributeAccessorMethod  <-  attribute_methods.rb#define_attribute_accessor_method
      type.ts#register  <-  type.rb#register
  + activerecord: mark 34 → current 57
      active-record.ts#afterAllTransactionsCommit  <-  active_record.rb#after_all_transactions_commit
      associations/join-dependency.ts#each  <-  associations/join_dependency.rb#each
      associations/join-dependency/join-part.ts#each  <-  associations/join_dependency/join_part.rb#each
      associations/join-dependency/join-part.ts#eachChildren  <-  associations/join_dependency/join_part.rb#each_children
      connection-adapters/abstract-adapter.ts#attemptConfigureConnection  <-  connection_adapters/abstract_adapter.rb#attempt_configure_connection
      connection-adapters/abstract-mysql-adapter.ts#disableReferentialIntegrity  <-  connection_adapters/abstract_mysql_adapter.rb#disable_referential_integrity
      connection-adapters/abstract/connection-handler.ts#clearReloadableConnectionsBang  <-  connection_adapters/abstract/connection_handler.rb#clear_reloadable_connections!
      connection-adapters/abstract/connection-handler.ts#clearAllConnectionsBang  <-  connection_adapters/abstract/connection_handler.rb#clear_all_connections!
      connection-adapters/abstract/connection-handler.ts#flushIdleConnectionsBang  <-  connection_adapters/abstract/connection_handler.rb#flush_idle_connections!
      connection-adapters/abstract/schema-statements.ts#createJoinTable  <-  connection_adapters/abstract/schema_statements.rb#create_join_table
      connection-adapters/abstract/schema-statements.ts#changeTable  <-  connection_adapters/abstract/schema_statements.rb#change_table
      connection-adapters/abstract/schema-statements.ts#bulkChangeTable  <-  connection_adapters/abstract/schema_statements.rb#bulk_change_table
      connection-adapters/abstract/transaction.ts#beforeCommit  <-  connection_adapters/abstract/transaction.rb#before_commit
      connection-adapters/abstract/transaction.ts#beforeCommit  <-  connection_adapters/abstract/transaction.rb#before_commit
      connection-adapters/abstract/transaction.ts#afterCommit  <-  connection_adapters/abstract/transaction.rb#after_commit
      connection-adapters/abstract/transaction.ts#afterCommit  <-  connection_adapters/abstract/transaction.rb#after_commit
      connection-adapters/abstract/transaction.ts#rollbackRecords  <-  connection_adapters/abstract/transaction.rb#rollback_records
      connection-adapters/abstract/transaction.ts#beforeCommitRecords  <-  connection_adapters/abstract/transaction.rb#before_commit_records
      connection-adapters/abstract/transaction.ts#commitRecords  <-  connection_adapters/abstract/transaction.rb#commit_records
      connection-adapters/pool-config.ts#discardPoolsBang  <-  connection_adapters/pool_config.rb#discard_pools!
      connection-adapters/postgresql-adapter.ts#loadTypesQueries  <-  connection_adapters/postgresql_adapter.rb#load_types_queries
      connection-adapters/postgresql/oid/type-map-initializer.ts#register  <-  connection_adapters/postgresql/oid/type_map_initializer.rb#register
      connection-adapters/postgresql/oid/type-map-initializer.ts#registerWithSubtype  <-  connection_adapters/postgresql/oid/type_map_initializer.rb#register_with_subtype
      connection-adapters/postgresql/schema-statements.ts#changeColumn  <-  connection_adapters/postgresql/schema_statements.rb#change_column
      connection-adapters/sqlite3-adapter.ts#disableReferentialIntegrity  <-  connection_adapters/sqlite3_adapter.rb#disable_referential_integrity
      connection-adapters/sqlite3-adapter.ts#alterTable  <-  connection_adapters/sqlite3_adapter.rb#alter_table
      connection-adapters/statement-pool.ts#each  <-  connection_adapters/statement_pool.rb#each
      core.ts#initWith  <-  core.rb#init_with
      migration.ts#revert  <-  migration.rb#revert
      migration.ts#reversible  <-  migration.rb#reversible
      migration.ts#upOnly  <-  migration.rb#up_only
      migration.ts#suppressMessages  <-  migration.rb#suppress_messages
      migration.ts#executeBlock  <-  migration.rb#execute_block
      migration.ts#createTable  <-  migration.rb#create_table
      migration.ts#changeTable  <-  migration.rb#change_table
      migration.ts#createJoinTable  <-  migration.rb#create_join_table
      migration.ts#dropTable  <-  migration.rb#drop_table
      migration/command-recorder.ts#revert  <-  migration/command_recorder.rb#revert
      migration/command-recorder.ts#changeTable  <-  migration/command_recorder.rb#change_table
      migration/command-recorder.ts#replay  <-  migration/command_recorder.rb#replay
      relation/delegation.ts#generateMethod  <-  relation/delegation.rb#generate_method
      relation/query-methods.ts#eachJoinDependencies  <-  relation/query_methods.rb#each_join_dependencies
      relation/where-clause.ts#eachAttributes  <-  relation/where_clause.rb#each_attributes
      result.ts#eachKey  <-  result.rb#each_key
      tasks/database-tasks.ts#forEach  <-  tasks/database_tasks.rb#for_each
      tasks/database-tasks.ts#withTemporaryPoolForEach  <-  tasks/database_tasks.rb#with_temporary_pool_for_each
      tasks/database-tasks.ts#eachCurrentConfiguration  <-  tasks/database_tasks.rb#each_current_configuration
      tasks/database-tasks.ts#eachLocalConfiguration  <-  tasks/database_tasks.rb#each_local_configuration
      transaction.ts#afterCommit  <-  transaction.rb#after_commit
      transaction.ts#afterRollback  <-  transaction.rb#after_rollback
      transactions.ts#beforeCommit  <-  transactions.rb#before_commit
      transactions.ts#afterCommit  <-  transactions.rb#after_commit
      transactions.ts#afterSaveCommit  <-  transactions.rb#after_save_commit
      transactions.ts#afterCreateCommit  <-  transactions.rb#after_create_commit
      transactions.ts#afterUpdateCommit  <-  transactions.rb#after_update_commit
      transactions.ts#afterDestroyCommit  <-  transactions.rb#after_destroy_commit
      transactions.ts#afterRollback  <-  transactions.rb#after_rollback
  + activestorage: mark 3 → current 4
      attached/changes/create-many.ts#upload  <-  attached/changes/create_many.rb#upload
      service/mirror-service.ts#performAcrossServices  <-  service/mirror_service.rb#perform_across_services
      service/s3-service.ts#uploadStream  <-  service/s3_service.rb#upload_stream
      app/models/active-storage/variant-with-record.ts#transformBlob  <-  variant_with_record.rb#transform_blob
  + activesupport: mark 11 → current 14
      cache/file-store.ts#searchDir  <-  cache/file_store.rb#search_dir
      cache/redis-cache-store.ts#pipelineEntries  <-  cache/redis_cache_store.rb#pipeline_entries
      current-attributes.ts#beforeReset  <-  current_attributes.rb#before_reset
      current-attributes.ts#resets  <-  current_attributes.rb#resets
      current-attributes.ts#resetAll  <-  current_attributes.rb#reset_all
      encrypted-file.ts#change  <-  encrypted_file.rb#change
      execution-wrapper.ts#toRun  <-  execution_wrapper.rb#to_run
      execution-wrapper.ts#toComplete  <-  execution_wrapper.rb#to_complete
      hash-with-indifferent-access.ts#updateWithSingleArgument  <-  hash_with_indifferent_access.rb#update_with_single_argument
      notifications/fanout.ts#each  <-  notifications/fanout.rb#each
      reloader.ts#toPrepare  <-  reloader.rb#to_prepare
      reloader.ts#beforeClassUnload  <-  reloader.rb#before_class_unload
      reloader.ts#afterClassUnload  <-  reloader.rb#after_class_unload
      testing/time-helpers.ts#stubObject  <-  testing/time_helpers.rb#stub_object
  + builder: mark 0 → current 1
      xmlbase.ts#cacheMethodCall  <-  xmlbase.rb#cache_method_call
  + i18n: mark 0 → current 1
      backend/base.ts#loadTranslations  <-  backend/base.rb#load_translations
  + mail: mark 3 → current 4
      fields/common-address-field.ts#each  <-  fields/common_address_field.rb#each
      header.ts#each  <-  header.rb#each
      parts-list.ts#recursiveEach  <-  parts_list.rb#recursive_each
      parts-list.ts#recursiveDeleteIf  <-  parts_list.rb#recursive_delete_if
  + nokogiri: mark 0 → current 1
      xml/sax/parser.ts#parse  <-  xml/sax/parser.rb#parse
  + rack: mark 3 → current 5
      directory.ts#each  <-  directory.rb#each
      files.ts#each  <-  files.rb#each
      multipart/parser.ts#each  <-  multipart/parser.rb#each
      multipart/parser.ts#getData  <-  multipart/parser.rb#get_data
      query-parser.ts#eachQueryPair  <-  query_parser.rb#each_query_pair
  + rack-cors: mark 0 → current 2
      cors.ts#allow  <-  cors.rb#allow
      cors.ts#debug  <-  cors.rb#debug
  + rack-test: mark 0 → current 1
      cookie-jar.ts#eachCookieFor  <-  cookie_jar.rb#each_cookie_for
  + rackup: mark 0 → current 1
      server.ts#makeProfileName  <-  server.rb#make_profile_name
  + rails-dom-testing: mark 0 → current 2
      assertions/selector-assertions.ts#assertDomEncoded  <-  assertions/selector_assertions.rb#assert_dom_encoded
      assertions/selector-assertions.ts#assertDomEmail  <-  assertions/selector_assertions.rb#assert_dom_email
  + rake: mark 3 → current 4
      application.ts#glob  <-  application.rb#glob
      ext/core.ts#rakeExtension  <-  ext/core.rb#rake_extension
      task.ts#invokePrerequisitesConcurrently  <-  task.rb#invoke_prerequisites_concurrently
      task.ts#createRule  <-  task.rb#create_rule
  + solid-queue: mark 5 → current 6
      claimed-execution.ts#finalizing  <-  claimed_execution.rb#finalizing
      dispatcher/maintenance.ts#expireSemaphores  <-  dispatcher/maintenance.rb#expire_semaphores
      job/executable.ts#dispatchAllOneByOne  <-  job/executable.rb#dispatch_all_one_by_one
      process.ts#deregister  <-  process.rb#deregister
      process/prunable.ts#prune  <-  process/prunable.rb#prune
      process/prunable.ts#prune  <-  process/prunable.rb#prune
  + thor: mark 2 → current 7
      actions/create-file.ts#onConflictBehavior  <-  actions/create_file.rb#on_conflict_behavior
      actions/create-file.ts#forceOrSkipOrConflict  <-  actions/create_file.rb#force_or_skip_or_conflict
      actions/file-manipulation.ts#gsubFileBang  <-  actions/file_manipulation.rb#gsub_file!
      actions/file-manipulation.ts#gsubFile  <-  actions/file_manipulation.rb#gsub_file
      group.ts#getOptionsFromInvocations  <-  group.rb#get_options_from_invocations
      thor.ts#methodExclusive  <-  thor.rb#method_exclusive
      thor.ts#methodAtLeastOne  <-  thor.rb#method_at_least_one
  + trailties: mark 24 → current 26
      application.ts#rakeTasks  <-  application.rb#rake_tasks
      application.ts#initializer  <-  application.rb#initializer
      application.ts#runner  <-  application.rb#runner
      application.ts#console  <-  application.rb#console
      application.ts#generators  <-  application.rb#generators
      application.ts#server  <-  application.rb#server
      application.ts#eagerLoadBang  <-  application.rb#eager_load!
      application/routes-reloader.ts#reloadBang  <-  application/routes_reloader.rb#reload!
      autoloaders.ts#logBang  <-  autoloaders.rb#log!
      generators/actions.ts#withIndentation  <-  generators/actions.rb#with_indentation
      generators/actions/create-migration.ts#onConflictBehavior  <-  generators/actions/create_migration.rb#on_conflict_behavior
      generators/base.ts#hookFor  <-  generators/base.rb#hook_for
      generators/trails/app/app-generator.ts#runAfterBundleCallbacks  <-  generators/rails/app/app_generator.rb#run_after_bundle_callbacks
      mailers-controller.ts#setLocale  <-  mailers_controller.rb#set_locale
      paths.ts#each  <-  paths.rb#each
      trailtie.ts#runTasksBlocks  <-  railtie.rb#run_tasks_blocks
      trailtie.ts#rakeTasks  <-  railtie.rb#rake_tasks
      trailtie.ts#console  <-  railtie.rb#console
      trailtie.ts#runner  <-  railtie.rb#runner
      trailtie.ts#generators  <-  railtie.rb#generators
      trailtie.ts#server  <-  railtie.rb#server
      trailtie/configuration.ts#beforeConfiguration  <-  railtie/configuration.rb#before_configuration
      trailtie/configuration.ts#beforeEagerLoad  <-  railtie/configuration.rb#before_eager_load
      trailtie/configuration.ts#beforeInitialize  <-  railtie/configuration.rb#before_initialize
      trailtie/configuration.ts#afterInitialize  <-  railtie/configuration.rb#after_initialize
      trailtie/configuration.ts#afterRoutesLoaded  <-  railtie/configuration.rb#after_routes_loaded
  + turbo-rails: mark 0 → current 1
      system-test-helper.ts#each  <-  system_test_helper.rb#each
```

Detector patch (from the blocked story's branch) to measure with:

```diff
diff --git a/scripts/api-compare/extract-ruby-api.rb b/scripts/api-compare/extract-ruby-api.rb
index f6ff708714..c7d018201b 100644
--- a/scripts/api-compare/extract-ruby-api.rb
+++ b/scripts/api-compare/extract-ruby-api.rb
@@ -2834,9 +2834,20 @@ class ApiExtractor
     entry[:returnsBlock] = true if returns_block?(body)
   end

+  # Every value-producing position of a body: its last statement, each arm of
+  # a final `if` / `unless` / ternary / `case`, and a `begin` / `def` body's
+  # main statements, `rescue` arms and `else`. An `ensure` produces no value.
   def returns_block?(body)
-    stmts = body.is_a?(Array) && body[0] == :bodystmt ? body[1] : body
-    last = stmts.is_a?(Array) && stmts[0].is_a?(Array) ? stmts.last : stmts
+    if body.is_a?(Array) && body[0] == :bodystmt
+      return true if returns_block?(body[1])
+      rescue_arm = body[2]
+      while rescue_arm.is_a?(Array) && rescue_arm[0] == :rescue
+        return true if returns_block?(rescue_arm[3])
+        rescue_arm = rescue_arm[4]
+      end
+      return body[3].is_a?(Array) && returns_block?(body[3][1])
+    end
+    last = body.is_a?(Array) && body[0].is_a?(Array) ? body.last : body
     return false unless last.is_a?(Array)
     case last[0]
     when :yield, :yield0
@@ -2845,6 +2856,22 @@ class ApiExtractor
       returns_block?(last[2].is_a?(Array) ? last[2][2] : nil)
     when :method_add_arg, :command, :command_call, :call
       forwards_block?(last)
+    when :if, :unless, :elsif
+      returns_block?(last[2]) || returns_block?(last[3])
+    when :else
+      returns_block?(last[1])
+    when :if_mod, :unless_mod
+      returns_block?(last[2])
+    when :ifop
+      returns_block?(last[2]) || returns_block?(last[3])
+    when :case
+      returns_block?(last[2])
+    when :when, :in
+      returns_block?(last[2]) || returns_block?(last[3])
+    when :begin
+      returns_block?(last[1])
+    when :paren
+      returns_block?(last[1])
     else
       false
     end
diff --git a/scripts/api-compare/report-void-returns.test.ts b/scripts/api-compare/report-void-returns.test.ts
index 7f5a1c8648..fd572b7e2d 100644
--- a/scripts/api-compare/report-void-returns.test.ts
+++ b/scripts/api-compare/report-void-returns.test.ts
@@ -231,6 +231,57 @@ module ActiveRecord
       def forwards_anonymously(&)
         transaction(&)
       end
+
+      def final_if(a)
+        if a
+          1
+        elsif a.nil?
+          yield
+        end
+      end
+
+      def final_unless(a)
+        unless a
+          1
+        else
+          transaction { yield }
+        end
+      end
+
+      def final_case(a)
+        case a
+        when 1 then 2
+        else yield
+        end
+      end
+
+      def final_begin
+        begin
+          yield
+        ensure
+          reload
+        end
+      end
+
+      def final_rescue
+        reload
+      rescue
+        yield
+      end
+
+      def only_ensure
+        reload
+      ensure
+        yield
+      end
+
+      def nested_no_yield(a)
+        if a
+          1
+        else
+          2
+        end
+      end
     end
   end
 end
@@ -290,12 +341,24 @@ end
   it("records returnsBlock for a final yield, a block ending in yield, and a forwarded &block", () => {
     const keys = rubyReturnsBlock(rubyApi);
     expect([...keys].map((k) => k.split("\u0000")[2]).sort()).toEqual([
+      "final_begin",
+      "final_case",
+      "final_if",
+      "final_rescue",
+      "final_unless",
       "forwards",
       "forwards_anonymously",
       "with_lock",
     ]);
   });

+  it("descends into a final if, unless, case, begin and rescue arm, not ensure", () => {
+    const names = [...rubyReturnsBlock(rubyApi)].map((k) => k.split("\u0000")[2]);
+    expect(names).not.toContain("only_ensure");
+    expect(names).not.toContain("nested_no_yield");
+    expect(names).toContain("final_rescue");
+  });
+
   it("reds with_lock ported as Promise<void>, as before trails#10792", () => {
     const skeletons = [row("with_lock", "withLock"), row("lock!", "lockBang")];
     const before = blockReturnRows(
```

## Acceptance criteria

- [ ] Each pair above returns what its Rails body returns (the block's value), typed accordingly.
- [ ] With the detector patch applied, `pnpm parity:api:returns --gate` is at or below the committed `returns-block-mark.json` for every package.
- [ ] May be split per package if larger than one PR.
