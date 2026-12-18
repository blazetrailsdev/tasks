---
rfc: "0396-package-parity-true-up"
title: "Post-Rails-upgrade true-up: every package back to 100% parity"
status: active
created: 2026-12-18
updated: 2026-12-18
owner: "@deanmarano"
packages:
  - "activemodel"
  - "rack-session"
  - "actionview"
  - "hashie"
  - "tzinfo"
  - "actiontext"
  - "connection-pool"
  - "responders"
  - "actionpack"
  - "activerecord"
  - "activestorage"
  - "jwt"
  - "html-sanitizer"
  - "listen"
  - "solid-queue"
  - "parity"
  - "nokogiri"
  - "activesupport"
  - "addressable"
  - "devise"
  - "chunky-png"
  - "omniauth"
  - "libxml-ruby"
  - "trailties"
  - "redis"
  - "dalli"
clusters:
  - actionpack-api
  - actionpack-tests
  - actiontext-api
  - actionview-api
  - activemodel-api
  - activerecord-tests
  - activestorage-tests
  - activesupport-api
  - activesupport-tests
  - addressable-api
  - addressable-tests
  - chunky-png-api
  - chunky-png-tests
  - connection-pool-api
  - connection-pool-tests
  - dalli-api
  - dalli-tests
  - devise-api
  - devise-tests
  - hashie-api
  - hashie-tests
  - html-sanitizer-tests
  - jwt-parity-true-up
  - libxml-ruby-api
  - libxml-ruby-tests
  - listen-api
  - listen-tests
  - nokogiri-api
  - nokogiri-tests
  - omniauth-api
  - omniauth-tests
  - rack-session-tests
  - redis-api
  - redis-tests
  - responders-api
  - solid-queue-api
  - solid-queue-tests
  - trailties-api
  - trailties-tests
  - tzinfo-tests
priority: 2
---

# RFC 0396 — Post-Rails-upgrade true-up: every package back to 100% parity

## Summary

The Rails upgrade is done. On 2026-12-18, trailmap shows 25 packages with a
Rails or gem counterpart below 100% on `parity:api` or `parity:test`. This RFC
lists every outstanding API member, missing test, non-permanent skip and
misplaced test as a concrete story: 178 stories, 2797 items and
about 44,269 est-LOC. Gap items that an open story in another RFC already
owns (126 Ruby files, 3039 items) are listed below and not
duplicated. When this RFC and those stories are done, every package reads 100%.

## Motivation

The 2026-12-18 snapshot of trailmap's Packages page lists 25 packages below
100%, from activemodel (1 API member) to redis (1,038 members and 778 tests)
and dalli (340 members and 1,060 tests). Their open-story counts do not track
the gaps: activestorage has 22 open stories and is 5 skipped tests short.
jwt had 0 open stories and was 15 tests short. There is no one list of what
"back to 100%" means.

## Design

### How the gap was measured

All numbers come from trails `origin/main` `3d2c9df2a7`.

- **Tests:** `pnpm parity:test --package <p> --missing --cached`. Every name
  under a file's Miss column becomes a story item. Rows with a non-zero Desc
  count become a "move into the right describe" story.
- **Skips:** every `it.skip`/`test.skip`/`describe.skip` in the convention
  TS file that has no `PERMANENT-SKIP` marker within the 4 lines above it.
- **API:** `pnpm parity:api --package <p> --missing --arity --inheritance`, on a
  clean `pnpm build` in a fresh worktree. Every missing member and inheritance
  mismatch becomes an item. Arity mismatches are advisory, so they are not
  included.

The parity tool splits some packages: actionpack is measured as
actiondispatch, actioncontroller and abstractcontroller, and html-sanitizer as
rails-html-sanitizer, loofah and crass.

### How the stories were cut

- One package per story, one kind per story (tests, skips, API or describe
  fixes).
- At most 30 tests or 20 API members per story. Larger files are split into
  even `part i/n` slices. Smaller files from the same package are packed
  together.
- est-loc uses about 14 LOC per test, 15 per skip and 20 per API member,
  capped at 480.
- Every story lists its exact items: test names or `ruby_name → tsName`.
  The worker does not have to re-derive the scope.
- If an item can't run on Node, it gets a `PERMANENT-SKIP` with a
  `docs/porting/runtime-facts.md` reason. That counts as done.

### jwt

The jwt gap was reviewed by hand:

- 2 `not_before_spec` tests and 3 RSA-JWK `token_spec` tests are real ports
  (jwt-port-nbf-and-rsa-jwk-token-tests).
- The 10 `jwt_spec.rb` misses are a `parity:test` matcher artefact. The TS
  tests exist and pass (parity-test-interpolated-alg-context-matching).
- The remaining `token_spec` and `encoded_token_spec` skips are already
  `PERMANENT-SKIP`.

### Per-package totals

| Package         | Stories | Items | Est LOC |
| --------------- | ------- | ----- | ------- |
| activemodel     | 1       | 1     | 40      |
| rack-session    | 1       | 1     | 40      |
| actionview      | 1       | 2     | 40      |
| hashie          | 2       | 3     | 80      |
| tzinfo          | 1       | 3     | 45      |
| actiontext      | 1       | 4     | 80      |
| connection-pool | 2       | 4     | 100     |
| responders      | 1       | 4     | 80      |
| actionpack      | 3       | 5     | 120     |
| activerecord    | 1       | 5     | 75      |
| activestorage   | 1       | 5     | 75      |
| jwt             | 1       | 5     | 80      |
| html-sanitizer  | 1       | 6     | 84      |
| listen          | 4       | 9     | 170     |
| solid-queue     | 2       | 10    | 175     |
| parity          | 1       | 10    | 120     |
| nokogiri        | 3       | 34    | 531     |
| activesupport   | 4       | 38    | 559     |
| addressable     | 3       | 39    | 582     |
| devise          | 3       | 40    | 694     |
| chunky-png      | 7       | 59    | 1180    |
| omniauth        | 3       | 60    | 900     |
| libxml-ruby     | 5       | 90    | 1434    |
| trailties       | 6       | 96    | 1469    |
| redis           | 58      | 1075  | 17728   |
| dalli           | 62      | 1189  | 17788   |

### Gap already owned by open stories elsewhere

These files are left out because an open story in the same package already
names them. The owning RFC finishes them. A worker who finds that an owning
story does not cover its file's whole list files the rest in this RFC.

| Package        | Ruby file                                               | Gap | Already owned by                                                                                                                                                   |
| -------------- | ------------------------------------------------------- | --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| actionmailer   | `callbacks.rb`                                          | 1   | actionmailer-base-declares-callback-class-methods                                                                                                                  |
| actionpack     | `base.rb`                                               | 5   | implicit-render-missing-template-exhausts-heap, override-of-process-action-is-listed-as-an-action, render-trailmap-pages-through-helpers-assigns-and-route-helpers |
| actionpack     | `metal/renderers.rb`                                    | 1   | xml-renderer-renders-a-plain-object-hash-through-to-xml                                                                                                            |
| actionpack     | `metal/request_forgery_protection.rb`                   | 14  | protection-method-class-takes-camelcase-symbol-names, ruby-compat-has-no-kernel-uri-seat                                                                           |
| activerecord   | `adapter_test.rb`                                       | 1   | adapter-configure-connection-timeout-recovery-test, adapter-warning-tests-stub-the-real-logger                                                                     |
| activerecord   | `explain_registry.rb`                                   | 4   | thread-local-block-stacks-sibling-async-gap                                                                                                                        |
| activesupport  | `test_case.rb`                                          | 2   | activesupport-index-drops-minitest-assertion-exports, autorun-gives-vitest-no-controller-test-case                                                                 |
| chunky-png     | `canvas.rb`                                             | 2   | chunky-png-encoding-palette-on-png-encoding                                                                                                                        |
| chunky-png     | `palette.rb`                                            | 1   | chunky-png-encoding-palette-on-png-encoding                                                                                                                        |
| dalli          | `client.rb`                                             | 29  | dalli-routing-token-and-tombstone-upstream-tests-remainder, port-dalli-protocol-layer-and-drop-memjs                                                               |
| dalli          | `integration/test_routing_tokens.rb`                    | 12  | dalli-routing-token-and-tombstone-upstream-tests-remainder                                                                                                         |
| dalli          | `integration/test_routing_tokens_bulk.rb`               | 19  | dalli-routing-token-and-tombstone-upstream-tests-remainder                                                                                                         |
| dalli          | `integration/test_tombstone.rb`                         | 21  | dalli-routing-token-and-tombstone-upstream-tests-remainder                                                                                                         |
| dalli          | `protocol/base.rb`                                      | 37  | dalli-routing-token-and-tombstone-upstream-tests-remainder, port-dalli-protocol-layer-and-drop-memjs                                                               |
| dalli          | `protocol/meta.rb`                                      | 42  | port-dalli-protocol-layer-and-drop-memjs                                                                                                                           |
| dalli          | `protocol/request_formatter.rb`                         | 23  | dalli-routing-token-and-tombstone-upstream-tests-remainder                                                                                                         |
| dalli          | `ring.rb`                                               | 4   | port-dalli-protocol-layer-and-drop-memjs                                                                                                                           |
| dalli          | `socket.rb`                                             | 25  | port-dalli-protocol-layer-and-drop-memjs                                                                                                                           |
| devise         | `devise/omniauth_callbacks_controller.rb`               | 6   | devise-omniauth                                                                                                                                                    |
| devise         | `integration/omniauthable_test.rb`                      | 12  | devise-omniauth                                                                                                                                                    |
| devise         | `omniauth/url_helpers.rb`                               | 4   | devise-omniauth                                                                                                                                                    |
| devise         | `omniauth/url_helpers_test.rb`                          | 6   | devise-omniauth                                                                                                                                                    |
| html-sanitizer | `html4/document.rb`                                     | 2   | loofah-html4-document-and-fragment                                                                                                                                 |
| libxml-ruby    | `node.rb`                                               | 32  | libxml-node-copy-and-dup                                                                                                                                           |
| nokogiri       | `html4/document.rb`                                     | 8   | nokogiri-html4-document-and-fragment, html5-document-extends-xml-document-chain                                                                                    |
| nokogiri       | `html4/document_fragment.rb`                            | 2   | nokogiri-html4-document-and-fragment                                                                                                                               |
| nokogiri       | `html4/element_description.rb`                          | 1   | protocol-nokogiri-dup-inspect-pretty-print                                                                                                                         |
| nokogiri       | `html4/element_description_defaults.rb`                 | 2   | nokogiri-node-canonicalize-and-description                                                                                                                         |
| nokogiri       | `html4/encoding_reader.rb`                              | 6   | nokogiri-html4-document-and-fragment                                                                                                                               |
| nokogiri       | `html4/sax/push_parser.rb`                              | 4   | nokogiri-html4-document-and-fragment                                                                                                                               |
| nokogiri       | `xml/node.rb`                                           | 3   | nokogiri-node-canonicalize-and-description, nokogiri-html5-node-is-a-prepended-module-over-a-tree-agnostic-xml-node, protocol-nokogiri-dup-inspect-pretty-print    |
| nokogiri       | `xml/sax/document.rb`                                   | 2   | nokogiri-xml-sax-parser-and-context                                                                                                                                |
| nokogiri       | `xml/sax/parser.rb`                                     | 6   | nokogiri-xml-sax-parser-and-context                                                                                                                                |
| nokogiri       | `xml/sax/parser_context.rb`                             | 5   | nokogiri-xml-sax-parser-and-context                                                                                                                                |
| nokogiri       | `xml/sax/test_parser.rb`                                | 59  | nokogiri-port-test-sax-parser                                                                                                                                      |
| omniauth       | `authenticity_token_protection.rb`                      | 1   | omniauth-strategy-spec-token-and-setup                                                                                                                             |
| omniauth       | `builder.rb`                                            | 3   | omniauth-builder-and-developer                                                                                                                                     |
| omniauth       | `omniauth/builder_spec.rb`                              | 18  | omniauth-builder-and-developer                                                                                                                                     |
| omniauth       | `omniauth/configuration_spec.rb`                        | 26  | omniauth-spec-configuration                                                                                                                                        |
| omniauth       | `omniauth/strategies/developer_spec.rb`                 | 8   | omniauth-builder-and-developer                                                                                                                                     |
| omniauth       | `omniauth/strategy/hosts_spec.rb`                       | 14  | omniauth-spec-hosts-paths-sign-ins                                                                                                                                 |
| omniauth       | `omniauth/strategy/paths_spec.rb`                       | 27  | omniauth-spec-hosts-paths-sign-ins, omniauth-strategy-spec-paths-and-hooks                                                                                         |
| omniauth       | `omniauth/strategy/sign_ins_spec.rb`                    | 25  | omniauth-spec-hosts-paths-sign-ins                                                                                                                                 |
| omniauth       | `omniauth/strategy_spec.rb`                             | 271 | omniauth-strategy-spec-options, omniauth-strategy-spec-paths-and-hooks, omniauth-strategy-spec-phases-and-mocks                                                    |
| omniauth       | `omniauth_spec.rb`                                      | 9   | omniauth-spec-configuration                                                                                                                                        |
| omniauth       | `strategies/developer.rb`                               | 81  | omniauth-builder-and-developer                                                                                                                                     |
| omniauth       | `strategy.rb`                                           | 81  | omniauth-strategy                                                                                                                                                  |
| omniauth       | `strategy/class_methods.rb`                             | 14  | omniauth-strategy-modules                                                                                                                                          |
| omniauth       | `strategy/hosts.rb`                                     | 4   | omniauth-spec-hosts-paths-sign-ins                                                                                                                                 |
| omniauth       | `strategy/paths.rb`                                     | 17  | omniauth-spec-hosts-paths-sign-ins, omniauth-strategy-spec-paths-and-hooks                                                                                         |
| omniauth       | `strategy/sign_ins.rb`                                  | 8   | omniauth-spec-hosts-paths-sign-ins                                                                                                                                 |
| omniauth       | `test/phony_session.rb`                                 | 2   | omniauth-test-support                                                                                                                                              |
| omniauth       | `test/strategy_macros.rb`                               | 4   | omniauth-test-support                                                                                                                                              |
| omniauth       | `test/strategy_test_case.rb`                            | 4   | omniauth-test-support                                                                                                                                              |
| redis          | `commands.rb`                                           | 149 | redis-commands-unported-modules, redis-commands-arrays-module, redis-commands-json-module                                                                          |
| redis          | `commands/arrays.rb`                                    | 19  | redis-commands-arrays-module                                                                                                                                       |
| redis          | `commands/lists.rb`                                     | 3   | redis-multi-element-move-commands                                                                                                                                  |
| redis          | `commands/modules/json.rb`                              | 23  | redis-commands-json-module                                                                                                                                         |
| redis          | `commands/modules/search/aggregation.rb`                | 35  | redis-commands-search-module                                                                                                                                       |
| redis          | `commands/modules/search/field.rb`                      | 18  | redis-commands-search-module                                                                                                                                       |
| redis          | `commands/modules/search/hybrid.rb`                     | 17  | redis-commands-search-module                                                                                                                                       |
| redis          | `commands/modules/search/index.rb`                      | 20  | redis-commands-search-module                                                                                                                                       |
| redis          | `commands/modules/search/index_definition.rb`           | 10  | redis-commands-search-module                                                                                                                                       |
| redis          | `commands/modules/search/miscellaneous.rb`              | 29  | redis-commands-search-module                                                                                                                                       |
| redis          | `commands/modules/search/query.rb`                      | 82  | redis-commands-search-module                                                                                                                                       |
| redis          | `commands/modules/search/result.rb`                     | 35  | redis-commands-search-module                                                                                                                                       |
| redis          | `commands/modules/search/schema.rb`                     | 15  | redis-commands-search-module                                                                                                                                       |
| redis          | `commands/scripting.rb`                                 | 1   | redis-server-and-function-commands                                                                                                                                 |
| redis          | `commands/server.rb`                                    | 12  | redis-server-and-function-commands                                                                                                                                 |
| redis          | `commands/sorted_sets.rb`                               | 3   | redis-multi-element-move-commands, redis-scan-each-answers-an-enumerator                                                                                           |
| redis          | `commands/streams.rb`                                   | 21  | redis-commands-streams-module                                                                                                                                      |
| redis          | `commands/vector_sets.rb`                               | 13  | redis-commands-vector-sets-module                                                                                                                                  |
| redis          | `distributed.rb`                                        | 88  | redis-commands-unported-modules, redis-commands-arrays-module, redis-commands-json-module                                                                          |
| redis          | `distributed/commands_on_json_test.rb`                  | 1   | redis-commands-json-module                                                                                                                                         |
| redis          | `distributed/remote_server_control_commands_test.rb`    | 8   | redis-server-and-function-commands                                                                                                                                 |
| redis          | `modules/commands_on_json_test.rb`                      | 9   | redis-commands-json-module                                                                                                                                         |
| redis          | `modules/search_offline_test.rb`                        | 80  | redis-commands-search-module                                                                                                                                       |
| redis          | `redis/bitpos_test.rb`                                  | 8   | redis-commands-small-modules                                                                                                                                       |
| redis          | `redis/commands_on_streams_test.rb`                     | 2   | redis-commands-streams-module                                                                                                                                      |
| redis          | `redis/commands_on_vector_sets_test.rb`                 | 1   | redis-commands-vector-sets-module                                                                                                                                  |
| redis          | `redis/persistence_control_commands_test.rb`            | 3   | redis-server-and-function-commands                                                                                                                                 |
| redis          | `redis/remote_server_control_commands_test.rb`          | 34  | redis-server-and-function-commands                                                                                                                                 |
| redis          | `subscribe.rb`                                          | 3   | port-redis-client-and-rebase-redis-on-it                                                                                                                           |
| trailties      | `application/action_view_test_integration_case_test.rb` | 1   | trailties-test-action-view-test-integration-case-url-helpers                                                                                                       |
| trailties      | `application/configuration_test.rb`                     | 22  | active-record-set-filter-attributes-initializer-unported, trailties-receipt-load-hook-ruling, trailties-test-configuration-orphans-lib-gaps                        |
| trailties      | `application/runner_test.rb`                            | 20  | trailties-test-runner                                                                                                                                              |
| trailties      | `application/test_runner_test.rb`                       | 13  | vitest-reporter-prints-minitest-assertion-count                                                                                                                    |
| trailties      | `code_statistics.rb`                                    | 6   | trailties-api-rails-8-1-residue, trailties-reaches-fs-through-file-and-dir                                                                                         |
| trailties      | `commands/runner_test.rb`                               | 7   | trailties-test-runner                                                                                                                                              |
| trailties      | `rails.rb`                                              | 3   | actionpack-loads-actionview-only-at-call-time, application-initialized-predicate-and-initialize-bang-names, dotenv-load-entry-and-bundler-require-boot             |
| trailties      | `railties/engine_test.rb`                               | 9   | engine-test-describe-is-railtiestest-qualified                                                                                                                     |
| trailties      | `test_unit/runner.rb`                                   | 2   | app-generator-test-script-system-test-arms, trails-test-builds-views-before-running, trailties-api-rails-8-1-residue                                               |
| tzinfo         | `annual_rules.rb`                                       | 7   | tzinfo-transition-rule-and-annual-rules                                                                                                                            |
| tzinfo         | `data_sources/posix_time_zone_parser.rb`                | 6   | tzinfo-zoneinfo-reader-and-posix-parser, tzinfo-small-files-and-city-zone-tests                                                                                    |
| tzinfo         | `data_sources/tc_posix_time_zone_parser.rb`             | 230 | tzinfo-zoneinfo-reader-and-posix-parser, tzinfo-small-files-and-city-zone-tests                                                                                    |
| tzinfo         | `data_sources/tc_zoneinfo_data_source.rb`               | 96  | tzinfo-zoneinfo-data-source                                                                                                                                        |
| tzinfo         | `data_sources/tc_zoneinfo_reader.rb`                    | 87  | tzinfo-zoneinfo-reader-and-posix-parser                                                                                                                            |
| tzinfo         | `data_sources/zoneinfo_data_source.rb`                  | 21  | tzinfo-zoneinfo-data-source                                                                                                                                        |
| tzinfo         | `data_sources/zoneinfo_reader.rb`                       | 13  | tzinfo-zoneinfo-reader-and-posix-parser                                                                                                                            |
| tzinfo         | `datetime_with_offset.rb`                               | 14  | tzinfo-with-offset-classes                                                                                                                                         |
| tzinfo         | `ruby_core_support.rb`                                  | 1   | tzinfo-small-files-and-city-zone-tests                                                                                                                             |
| tzinfo         | `tc_annual_rules.rb`                                    | 7   | tzinfo-transition-rule-and-annual-rules                                                                                                                            |
| tzinfo         | `tc_data_source.rb`                                     | 13  | tzinfo-timezone-reads-the-data-source                                                                                                                              |
| tzinfo         | `tc_datetime_with_offset.rb`                            | 43  | tzinfo-with-offset-classes                                                                                                                                         |
| tzinfo         | `tc_ruby_core_support.rb`                               | 2   | tzinfo-small-files-and-city-zone-tests                                                                                                                             |
| tzinfo         | `tc_ruby_time_timezone.rb`                              | 4   | tzinfo-small-files-and-city-zone-tests                                                                                                                             |
| tzinfo         | `tc_time_with_offset.rb`                                | 39  | tzinfo-with-offset-classes                                                                                                                                         |
| tzinfo         | `tc_timestamp_with_offset.rb`                           | 21  | tzinfo-with-offset-classes                                                                                                                                         |
| tzinfo         | `tc_timezone.rb`                                        | 68  | tzinfo-timezone-reads-the-data-source, tzinfo-timezone-get-over-data-source                                                                                        |
| tzinfo         | `tc_timezone_london.rb`                                 | 3   | tzinfo-small-files-and-city-zone-tests                                                                                                                             |
| tzinfo         | `tc_timezone_melbourne.rb`                              | 3   | tzinfo-small-files-and-city-zone-tests                                                                                                                             |
| tzinfo         | `tc_timezone_new_york.rb`                               | 3   | tzinfo-small-files-and-city-zone-tests                                                                                                                             |
| tzinfo         | `tc_timezone_period.rb`                                 | 4   | tzinfo-period-and-transition-local-timestamps                                                                                                                      |
| tzinfo         | `tc_timezone_transition.rb`                             | 2   | tzinfo-period-and-transition-local-timestamps                                                                                                                      |
| tzinfo         | `tc_timezone_utc.rb`                                    | 1   | tzinfo-timezone-reads-the-data-source                                                                                                                              |
| tzinfo         | `tc_transition_rule.rb`                                 | 447 | tzinfo-transition-rule-and-annual-rules                                                                                                                            |
| tzinfo         | `tc_tzinfo.rb`                                          | 1   | tzinfo-small-files-and-city-zone-tests                                                                                                                             |
| tzinfo         | `tc_version.rb`                                         | 1   | tzinfo-small-files-and-city-zone-tests                                                                                                                             |
| tzinfo         | `tc_with_offset.rb`                                     | 6   | tzinfo-with-offset-classes                                                                                                                                         |
| tzinfo         | `time_with_offset.rb`                                   | 15  | tzinfo-with-offset-classes                                                                                                                                         |
| tzinfo         | `timestamp_with_offset.rb`                              | 7   | tzinfo-with-offset-classes                                                                                                                                         |
| tzinfo         | `timezone.rb`                                           | 9   | tzinfo-timezone-reads-the-data-source, tzinfo-small-files-and-city-zone-tests, tzinfo-timezone-get-over-data-source                                                |
| tzinfo         | `timezone_period.rb`                                    | 3   | tzinfo-period-and-transition-local-timestamps                                                                                                                      |
| tzinfo         | `timezone_transition.rb`                                | 2   | tzinfo-period-and-transition-local-timestamps                                                                                                                      |
| tzinfo         | `transition_rule.rb`                                    | 13  | tzinfo-transition-rule-and-annual-rules                                                                                                                            |
| tzinfo         | `with_offset.rb`                                        | 2   | tzinfo-with-offset-classes                                                                                                                                         |

## Non-goals

- **ruby-compat:** out of scope by decision. It has no upstream gem, and its
  specs track Ruby core, not a package counterpart.
- **trails-only packages** (trails-tsc, website, vitest-matchers, …): they
  have no parity percentage.
- **omniauth-rails-csrf-protection tests:** the API is at 100% and the
  package has no test data to measure.
- **Arity and parameter-name advisories:** these are not counted in parity %.
- **Duplicating owned work:** see the owned-files table above.

## Alternatives considered

- **Per-package triage stories that file the work later:** rejected. Scope
  should be explicit and countable now, not deferred.
- **Rehoming the overlapping open stories into this RFC:** not done, because
  they are mid-flight under active port RFCs (0371, 0373, 0391, 0361, …).
  They are listed instead.
- **Reopening RFC 0268 for jwt:** state sync re-closes RFCs.

## Rollout

1. **Phase 1, small gaps** (activemodel, rack-session, actionview, hashie, tzinfo, actiontext, connection-pool, responders, actionpack, activerecord, activestorage, jwt, html-sanitizer, listen, solid-queue, parity, nokogiri, activesupport, addressable, devise). These are independent and
   can run in parallel. parity-test-interpolated-alg-context-matching goes
   early, because a matcher fix can clear misses in other packages too.
2. **Phase 2, mid-size ports:** omniauth, chunky-png, libxml-ruby, trailties.
3. **Phase 3, large ports:** redis and dalli. Run API stories before test
   stories in the same file, since most of those tests exercise the missing
   members.

No hard `deps` are set. Items are scoped to disjoint files, and the per-file
API → tests order is advisory.

## Verification

- Each story's AC: its items no longer appear in `--missing`, or carry a
  `PERMANENT-SKIP` reason.
- RFC done: trailmap shows every package listed in `packages:` at 100% api and
  100% tests, given that the owned-files stories also land. That makes
  2797 items closed in this RFC.

## Open questions

None.

## Stories

| Story                                                                                                                                                       | Package         | Items | Est LOC |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ----- | ------- |
| [activemodel-api-attributes-normalization](stories/activemodel-api-attributes-normalization.md)                                                             | activemodel     | 1     | 40      |
| [rack-session-unskip-non-permanent-skips](stories/rack-session-unskip-non-permanent-skips.md)                                                               | rack-session    | 1     | 40      |
| [actionview-api-structured-event-subscriber](stories/actionview-api-structured-event-subscriber.md)                                                         | actionview      | 2     | 40      |
| [hashie-unskip-non-permanent-skips](stories/hashie-unskip-non-permanent-skips.md)                                                                           | hashie          | 2     | 40      |
| [hashie-api-extensions-stringify-keys](stories/hashie-api-extensions-stringify-keys.md)                                                                     | hashie          | 1     | 40      |
| [tzinfo-unskip-non-permanent-skips](stories/tzinfo-unskip-non-permanent-skips.md)                                                                           | tzinfo          | 3     | 45      |
| [actiontext-api-missing-plain-text-conversion-and-more](stories/actiontext-api-missing-plain-text-conversion-and-more.md)                                   | actiontext      | 4     | 80      |
| [connection-pool-unskip-non-permanent-skips](stories/connection-pool-unskip-non-permanent-skips.md)                                                         | connection-pool | 1     | 40      |
| [connection-pool-api-missing-fork-and-more](stories/connection-pool-api-missing-fork-and-more.md)                                                           | connection-pool | 3     | 60      |
| [responders-api-flash-responder](stories/responders-api-flash-responder.md)                                                                                 | responders      | 4     | 80      |
| [actionpack-api-callbacks](stories/actionpack-api-callbacks.md)                                                                                             | actionpack      | 1     | 40      |
| [actionpack-unskip-non-permanent-skips-actiondispatch](stories/actionpack-unskip-non-permanent-skips-actiondispatch.md)                                     | actionpack      | 2     | 40      |
| [actionpack-api-missing-middleware-remote-ip-and-more](stories/actionpack-api-missing-middleware-remote-ip-and-more.md)                                     | actionpack      | 2     | 40      |
| [activerecord-unskip-non-permanent-skips](stories/activerecord-unskip-non-permanent-skips.md)                                                               | activerecord    | 5     | 75      |
| [activestorage-unskip-non-permanent-skips](stories/activestorage-unskip-non-permanent-skips.md)                                                             | activestorage   | 5     | 75      |
| [jwt-port-nbf-and-rsa-jwk-token-tests](stories/jwt-port-nbf-and-rsa-jwk-token-tests.md)                                                                     | jwt             | 5     | 80      |
| [html-sanitizer-port-integration-test-scrubbers-tests](stories/html-sanitizer-port-integration-test-scrubbers-tests.md)                                     | html-sanitizer  | 6     | 84      |
| [listen-port-lib-listen-logger-spec-tests](stories/listen-port-lib-listen-logger-spec-tests.md)                                                             | listen          | 5     | 70      |
| [listen-fix-wrong-describe-tests](stories/listen-fix-wrong-describe-tests.md)                                                                               | listen          | 1     | 20      |
| [listen-unskip-non-permanent-skips](stories/listen-unskip-non-permanent-skips.md)                                                                           | listen          | 2     | 40      |
| [listen-api-queue-optimizer](stories/listen-api-queue-optimizer.md)                                                                                         | listen          | 1     | 40      |
| [solid-queue-unskip-non-permanent-skips](stories/solid-queue-unskip-non-permanent-skips.md)                                                                 | solid-queue     | 9     | 135     |
| [solid-queue-api-inheritance-mismatches](stories/solid-queue-api-inheritance-mismatches.md)                                                                 | solid-queue     | 1     | 40      |
| [parity-test-interpolated-alg-context-matching](stories/parity-test-interpolated-alg-context-matching.md)                                                   | parity          | 10    | 120     |
| [nokogiri-port-xml-test-c14n-tests](stories/nokogiri-port-xml-test-c14n-tests.md)                                                                           | nokogiri        | 4     | 56      |
| [nokogiri-unskip-non-permanent-skips](stories/nokogiri-unskip-non-permanent-skips.md)                                                                       | nokogiri        | 29    | 435     |
| [nokogiri-api-inheritance-mismatches](stories/nokogiri-api-inheritance-mismatches.md)                                                                       | nokogiri        | 1     | 40      |
| [activesupport-port-missing-tests-cache-stores-redis-cache-store-test-a](stories/activesupport-port-missing-tests-cache-stores-redis-cache-store-test-a.md) | activesupport   | 12    | 168     |
| [activesupport-port-evented-file-update-checker-test-tests](stories/activesupport-port-evented-file-update-checker-test-tests.md)                           | activesupport   | 19    | 266     |
| [activesupport-unskip-non-permanent-skips](stories/activesupport-unskip-non-permanent-skips.md)                                                             | activesupport   | 3     | 45      |
| [activesupport-api-missing-inflector-inflections-and-more](stories/activesupport-api-missing-inflector-inflections-and-more.md)                             | activesupport   | 4     | 80      |
| [addressable-port-idna-spec-tests-1](stories/addressable-port-idna-spec-tests-1.md)                                                                         | addressable     | 17    | 238     |
| [addressable-port-idna-spec-tests-2](stories/addressable-port-idna-spec-tests-2.md)                                                                         | addressable     | 16    | 224     |
| [addressable-api-missing-idna-pure-and-more](stories/addressable-api-missing-idna-pure-and-more.md)                                                         | addressable     | 6     | 120     |
| [devise-port-missing-tests-failure-app-test-and-more](stories/devise-port-missing-tests-failure-app-test-and-more.md)                                       | devise          | 21    | 294     |
| [devise-unskip-non-permanent-skips](stories/devise-unskip-non-permanent-skips.md)                                                                           | devise          | 1     | 40      |
| [devise-api-missing-generators-mongoid-devise-generator-and-more](stories/devise-api-missing-generators-mongoid-devise-generator-and-more.md)               | devise          | 18    | 360     |
| [chunky-png-port-datastream-spec-tests](stories/chunky-png-port-datastream-spec-tests.md)                                                                   | chunky-png      | 2     | 40      |
| [chunky-png-api-canvas-resampling](stories/chunky-png-api-canvas-resampling.md)                                                                             | chunky-png      | 2     | 40      |
| [chunky-png-api-chunk](stories/chunky-png-api-chunk.md)                                                                                                     | chunky-png      | 12    | 240     |
| [chunky-png-api-chunk-2](stories/chunky-png-api-chunk-2.md)                                                                                                 | chunky-png      | 11    | 220     |
| [chunky-png-api-color](stories/chunky-png-api-color.md)                                                                                                     | chunky-png      | 13    | 260     |
| [chunky-png-api-color-2](stories/chunky-png-api-color-2.md)                                                                                                 | chunky-png      | 12    | 240     |
| [chunky-png-api-missing-datastream-and-more](stories/chunky-png-api-missing-datastream-and-more.md)                                                         | chunky-png      | 7     | 140     |
| [omniauth-port-missing-tests-omniauth-failure-endpoint-spec-and-more](stories/omniauth-port-missing-tests-omniauth-failure-endpoint-spec-and-more.md)       | omniauth        | 29    | 406     |
| [omniauth-port-missing-tests-omniauth-test-strategy-macros-spec-and-mor](stories/omniauth-port-missing-tests-omniauth-test-strategy-macros-spec-and-mor.md) | omniauth        | 21    | 294     |
| [omniauth-api-missing-strategy-fetchers-and-more](stories/omniauth-api-missing-strategy-fetchers-and-more.md)                                               | omniauth        | 10    | 200     |
| [libxml-ruby-port-missing-tests-test-parser-and-more](stories/libxml-ruby-port-missing-tests-test-parser-and-more.md)                                       | libxml-ruby     | 23    | 322     |
| [libxml-ruby-port-test-error-tests](stories/libxml-ruby-port-test-error-tests.md)                                                                           | libxml-ruby     | 14    | 196     |
| [libxml-ruby-port-test-node-tests](stories/libxml-ruby-port-test-node-tests.md)                                                                             | libxml-ruby     | 24    | 336     |
| [libxml-ruby-api-missing-attr-and-more](stories/libxml-ruby-api-missing-attr-and-more.md)                                                                   | libxml-ruby     | 20    | 400     |
| [libxml-ruby-api-missing-error-and-more](stories/libxml-ruby-api-missing-error-and-more.md)                                                                 | libxml-ruby     | 9     | 180     |
| [trailties-port-missing-tests-generators-plugin-generator-test-and-more](stories/trailties-port-missing-tests-generators-plugin-generator-test-and-more.md) | trailties       | 22    | 308     |
| [trailties-port-missing-tests-generators-plugin-test-runner-test-and-mo](stories/trailties-port-missing-tests-generators-plugin-test-runner-test-and-mo.md) | trailties       | 29    | 406     |
| [trailties-fix-wrong-describe-tests](stories/trailties-fix-wrong-describe-tests.md)                                                                         | trailties       | 1     | 85      |
| [trailties-unskip-non-permanent-skips](stories/trailties-unskip-non-permanent-skips.md)                                                                     | trailties       | 20    | 300     |
| [trailties-unskip-non-permanent-skips-2](stories/trailties-unskip-non-permanent-skips-2.md)                                                                 | trailties       | 22    | 330     |
| [trailties-api-inheritance-mismatches](stories/trailties-api-inheritance-mismatches.md)                                                                     | trailties       | 2     | 40      |
| [redis-port-missing-tests-distributed-blocking-commands-test-and-more](stories/redis-port-missing-tests-distributed-blocking-commands-test-and-more.md)     | redis           | 30    | 420     |
| [redis-port-distributed-commands-on-sets-test-tests](stories/redis-port-distributed-commands-on-sets-test-tests.md)                                         | redis           | 12    | 168     |
| [redis-port-distributed-commands-on-sorted-sets-test-tests](stories/redis-port-distributed-commands-on-sorted-sets-test-tests.md)                           | redis           | 23    | 322     |
| [redis-port-missing-tests-distributed-commands-on-strings-test-and-more](stories/redis-port-missing-tests-distributed-commands-on-strings-test-and-more.md) | redis           | 21    | 294     |
| [redis-port-missing-tests-distributed-commands-requiring-clustering-tes](stories/redis-port-missing-tests-distributed-commands-requiring-clustering-tes.md) | redis           | 28    | 392     |
| [redis-port-missing-tests-distributed-himport-test-and-more](stories/redis-port-missing-tests-distributed-himport-test-and-more.md)                         | redis           | 19    | 266     |
| [redis-port-missing-tests-distributed-scripting-test-and-more](stories/redis-port-missing-tests-distributed-scripting-test-and-more.md)                     | redis           | 16    | 224     |
| [redis-port-missing-tests-distributed-transactions-test-and-more](stories/redis-port-missing-tests-distributed-transactions-test-and-more.md)               | redis           | 27    | 378     |
| [redis-port-missing-tests-redis-client-test-and-more](stories/redis-port-missing-tests-redis-client-test-and-more.md)                                       | redis           | 18    | 252     |
| [redis-port-redis-commands-on-geo-test-tests-1](stories/redis-port-redis-commands-on-geo-test-tests-1.md)                                                   | redis           | 19    | 266     |
| [redis-port-redis-commands-on-geo-test-tests-2](stories/redis-port-redis-commands-on-geo-test-tests-2.md)                                                   | redis           | 19    | 266     |
| [redis-port-missing-tests-redis-commands-on-sorted-sets-test-and-more](stories/redis-port-missing-tests-redis-commands-on-sorted-sets-test-and-more.md)     | redis           | 29    | 406     |
| [redis-port-missing-tests-redis-connection-test-and-more](stories/redis-port-missing-tests-redis-connection-test-and-more.md)                               | redis           | 22    | 308     |
| [redis-port-redis-himport-test-tests](stories/redis-port-redis-himport-test-tests.md)                                                                       | redis           | 13    | 182     |
| [redis-port-redis-internals-test-tests-1](stories/redis-port-redis-internals-test-tests-1.md)                                                               | redis           | 21    | 294     |
| [redis-port-redis-internals-test-tests-2](stories/redis-port-redis-internals-test-tests-2.md)                                                               | redis           | 21    | 294     |
| [redis-port-redis-keyspace-notifications-channels-test-tests](stories/redis-port-redis-keyspace-notifications-channels-test-tests.md)                       | redis           | 13    | 182     |
| [redis-port-redis-keyspace-notifications-manager-test-tests-1](stories/redis-port-redis-keyspace-notifications-manager-test-tests-1.md)                     | redis           | 23    | 322     |
| [redis-port-redis-keyspace-notifications-manager-test-tests-2](stories/redis-port-redis-keyspace-notifications-manager-test-tests-2.md)                     | redis           | 23    | 322     |
| [redis-port-redis-keyspace-notifications-notification-test-tests](stories/redis-port-redis-keyspace-notifications-notification-test-tests.md)               | redis           | 8     | 112     |
| [redis-port-redis-keyspace-notifications-parser-test-tests](stories/redis-port-redis-keyspace-notifications-parser-test-tests.md)                           | redis           | 29    | 406     |
| [redis-port-redis-keyspace-notifications-test-tests](stories/redis-port-redis-keyspace-notifications-test-tests.md)                                         | redis           | 10    | 140     |
| [redis-port-redis-pipelining-commands-test-tests-1](stories/redis-port-redis-pipelining-commands-test-tests-1.md)                                           | redis           | 16    | 224     |
| [redis-port-redis-pipelining-commands-test-tests-2](stories/redis-port-redis-pipelining-commands-test-tests-2.md)                                           | redis           | 16    | 224     |
| [redis-port-missing-tests-redis-publish-subscribe-test-and-more](stories/redis-port-missing-tests-redis-publish-subscribe-test-and-more.md)                 | redis           | 18    | 252     |
| [redis-port-redis-scanning-test-tests](stories/redis-port-redis-scanning-test-tests.md)                                                                     | redis           | 25    | 350     |
| [redis-port-redis-scripting-test-tests](stories/redis-port-redis-scripting-test-tests.md)                                                                   | redis           | 21    | 294     |
| [redis-port-missing-tests-redis-sorting-test-and-more](stories/redis-port-missing-tests-redis-sorting-test-and-more.md)                                     | redis           | 17    | 238     |
| [redis-port-redis-transactions-test-tests](stories/redis-port-redis-transactions-test-tests.md)                                                             | redis           | 30    | 420     |
| [redis-port-missing-tests-redis-unknown-commands-test-and-more](stories/redis-port-missing-tests-redis-unknown-commands-test-and-more.md)                   | redis           | 27    | 378     |
| [redis-port-sentinel-sentinel-test-tests](stories/redis-port-sentinel-sentinel-test-tests.md)                                                               | redis           | 18    | 252     |
| [redis-api-missing-commands-bitmaps-and-more](stories/redis-api-missing-commands-bitmaps-and-more.md)                                                       | redis           | 13    | 260     |
| [redis-api-missing-commands-geo-and-more](stories/redis-api-missing-commands-geo-and-more.md)                                                               | redis           | 16    | 320     |
| [redis-api-keyspace-notifications-channels](stories/redis-api-keyspace-notifications-channels.md)                                                           | redis           | 9     | 180     |
| [redis-api-keyspace-notifications-manager](stories/redis-api-keyspace-notifications-manager.md)                                                             | redis           | 16    | 320     |
| [redis-api-keyspace-notifications-manager-2](stories/redis-api-keyspace-notifications-manager-2.md)                                                         | redis           | 16    | 320     |
| [redis-api-keyspace-notifications-manager-3](stories/redis-api-keyspace-notifications-manager-3.md)                                                         | redis           | 16    | 320     |
| [redis-api-keyspace-notifications-notification](stories/redis-api-keyspace-notifications-notification.md)                                                   | redis           | 15    | 300     |
| [redis-api-missing-keyspace-notifications-parser-and-more](stories/redis-api-missing-keyspace-notifications-parser-and-more.md)                             | redis           | 16    | 320     |
| [redis-api-pipeline](stories/redis-api-pipeline.md)                                                                                                         | redis           | 19    | 380     |
| [redis-api-pipeline-2](stories/redis-api-pipeline-2.md)                                                                                                     | redis           | 19    | 380     |
| [redis-api-pipeline-3](stories/redis-api-pipeline-3.md)                                                                                                     | redis           | 19    | 380     |
| [redis-api-pipeline-4](stories/redis-api-pipeline-4.md)                                                                                                     | redis           | 19    | 380     |
| [redis-api-pipeline-5](stories/redis-api-pipeline-5.md)                                                                                                     | redis           | 19    | 380     |
| [redis-api-pipeline-6](stories/redis-api-pipeline-6.md)                                                                                                     | redis           | 19    | 380     |
| [redis-api-pipeline-7](stories/redis-api-pipeline-7.md)                                                                                                     | redis           | 19    | 380     |
| [redis-api-pipeline-8](stories/redis-api-pipeline-8.md)                                                                                                     | redis           | 17    | 340     |
| [redis-api-redis](stories/redis-api-redis.md)                                                                                                               | redis           | 19    | 380     |
| [redis-api-redis-2](stories/redis-api-redis-2.md)                                                                                                           | redis           | 19    | 380     |
| [redis-api-redis-3](stories/redis-api-redis-3.md)                                                                                                           | redis           | 19    | 380     |
| [redis-api-redis-4](stories/redis-api-redis-4.md)                                                                                                           | redis           | 19    | 380     |
| [redis-api-redis-5](stories/redis-api-redis-5.md)                                                                                                           | redis           | 19    | 380     |
| [redis-api-redis-6](stories/redis-api-redis-6.md)                                                                                                           | redis           | 19    | 380     |
| [redis-api-redis-7](stories/redis-api-redis-7.md)                                                                                                           | redis           | 19    | 380     |
| [redis-api-redis-8](stories/redis-api-redis-8.md)                                                                                                           | redis           | 17    | 340     |
| [redis-api-xxh3](stories/redis-api-xxh3.md)                                                                                                                 | redis           | 13    | 260     |
| [redis-api-xxh3-2](stories/redis-api-xxh3-2.md)                                                                                                             | redis           | 12    | 240     |
| [redis-api-inheritance-mismatches](stories/redis-api-inheritance-mismatches.md)                                                                             | redis           | 1     | 40      |
| [dalli-port-missing-tests-integration-test-operations-and-more](stories/dalli-port-missing-tests-integration-test-operations-and-more.md)                   | dalli           | 30    | 420     |
| [dalli-port-missing-tests-integration-test-auto-created-keys-and-more](stories/dalli-port-missing-tests-integration-test-auto-created-keys-and-more.md)     | dalli           | 11    | 154     |
| [dalli-port-missing-tests-integration-test-cas-and-more](stories/dalli-port-missing-tests-integration-test-cas-and-more.md)                                 | dalli           | 27    | 378     |
| [dalli-port-missing-tests-integration-test-defer-drain-and-more](stories/dalli-port-missing-tests-integration-test-defer-drain-and-more.md)                 | dalli           | 30    | 420     |
| [dalli-port-missing-tests-integration-test-fiber-concurrency-and-more](stories/dalli-port-missing-tests-integration-test-fiber-concurrency-and-more.md)     | dalli           | 20    | 280     |
| [dalli-port-missing-tests-integration-test-large-multi-get-and-more](stories/dalli-port-missing-tests-integration-test-large-multi-get-and-more.md)         | dalli           | 29    | 406     |
| [dalli-port-missing-tests-integration-test-multi-key-lost-server-and-mo](stories/dalli-port-missing-tests-integration-test-multi-key-lost-server-and-mo.md) | dalli           | 27    | 378     |
| [dalli-port-integration-test-network-tests-1](stories/dalli-port-integration-test-network-tests-1.md)                                                       | dalli           | 25    | 350     |
| [dalli-port-integration-test-network-tests-2](stories/dalli-port-integration-test-network-tests-2.md)                                                       | dalli           | 24    | 336     |
| [dalli-port-missing-tests-integration-test-numeric-flag-injection-and-m](stories/dalli-port-missing-tests-integration-test-numeric-flag-injection-and-m.md) | dalli           | 17    | 238     |
| [dalli-port-integration-test-pipelined-get-tests-1](stories/dalli-port-integration-test-pipelined-get-tests-1.md)                                           | dalli           | 16    | 224     |
| [dalli-port-integration-test-pipelined-get-tests-2](stories/dalli-port-integration-test-pipelined-get-tests-2.md)                                           | dalli           | 16    | 224     |
| [dalli-port-integration-test-pipelined-set-tests](stories/dalli-port-integration-test-pipelined-set-tests.md)                                               | dalli           | 12    | 168     |
| [dalli-port-missing-tests-integration-test-quiet-and-more](stories/dalli-port-missing-tests-integration-test-quiet-and-more.md)                             | dalli           | 25    | 350     |
| [dalli-port-integration-test-serializer-tests](stories/dalli-port-integration-test-serializer-tests.md)                                                     | dalli           | 6     | 84      |
| [dalli-port-integration-test-thundering-herd-tests-1](stories/dalli-port-integration-test-thundering-herd-tests-1.md)                                       | dalli           | 17    | 238     |
| [dalli-port-integration-test-thundering-herd-tests-2](stories/dalli-port-integration-test-thundering-herd-tests-2.md)                                       | dalli           | 17    | 238     |
| [dalli-port-missing-tests-integration-test-ttl-and-more](stories/dalli-port-missing-tests-integration-test-ttl-and-more.md)                                 | dalli           | 28    | 392     |
| [dalli-port-protocol-test-connection-manager-tests-1](stories/dalli-port-protocol-test-connection-manager-tests-1.md)                                       | dalli           | 23    | 322     |
| [dalli-port-protocol-test-connection-manager-tests-2](stories/dalli-port-protocol-test-connection-manager-tests-2.md)                                       | dalli           | 23    | 322     |
| [dalli-port-protocol-test-connection-manager-tests-3](stories/dalli-port-protocol-test-connection-manager-tests-3.md)                                       | dalli           | 22    | 308     |
| [dalli-port-protocol-test-key-regularizer-tests](stories/dalli-port-protocol-test-key-regularizer-tests.md)                                                 | dalli           | 23    | 322     |
| [dalli-port-protocol-test-request-formatter-tests-1](stories/dalli-port-protocol-test-request-formatter-tests-1.md)                                         | dalli           | 30    | 420     |
| [dalli-port-protocol-test-request-formatter-tests-2](stories/dalli-port-protocol-test-request-formatter-tests-2.md)                                         | dalli           | 30    | 420     |
| [dalli-port-protocol-test-request-formatter-tests-3](stories/dalli-port-protocol-test-request-formatter-tests-3.md)                                         | dalli           | 30    | 420     |
| [dalli-port-protocol-test-request-formatter-tests-4](stories/dalli-port-protocol-test-request-formatter-tests-4.md)                                         | dalli           | 30    | 420     |
| [dalli-port-protocol-test-request-formatter-tests-5](stories/dalli-port-protocol-test-request-formatter-tests-5.md)                                         | dalli           | 26    | 364     |
| [dalli-port-missing-tests-protocol-test-request-formatter-properties-an](stories/dalli-port-missing-tests-protocol-test-request-formatter-properties-an.md) | dalli           | 14    | 196     |
| [dalli-port-protocol-test-response-processor-tests-1](stories/dalli-port-protocol-test-response-processor-tests-1.md)                                       | dalli           | 24    | 336     |
| [dalli-port-protocol-test-response-processor-tests-2](stories/dalli-port-protocol-test-response-processor-tests-2.md)                                       | dalli           | 24    | 336     |
| [dalli-port-protocol-test-response-processor-tests-3](stories/dalli-port-protocol-test-response-processor-tests-3.md)                                       | dalli           | 24    | 336     |
| [dalli-port-protocol-test-response-processor-fuzz-tests](stories/dalli-port-protocol-test-response-processor-fuzz-tests.md)                                 | dalli           | 1     | 40      |
| [dalli-port-protocol-test-value-compressor-tests-1](stories/dalli-port-protocol-test-value-compressor-tests-1.md)                                           | dalli           | 21    | 294     |
| [dalli-port-protocol-test-value-compressor-tests-2](stories/dalli-port-protocol-test-value-compressor-tests-2.md)                                           | dalli           | 20    | 280     |
| [dalli-port-protocol-test-value-marshaller-tests](stories/dalli-port-protocol-test-value-marshaller-tests.md)                                               | dalli           | 27    | 378     |
| [dalli-port-protocol-test-value-serializer-tests-1](stories/dalli-port-protocol-test-value-serializer-tests-1.md)                                           | dalli           | 16    | 224     |
| [dalli-port-protocol-test-value-serializer-tests-2](stories/dalli-port-protocol-test-value-serializer-tests-2.md)                                           | dalli           | 16    | 224     |
| [dalli-port-missing-tests-test-cache-result-and-more](stories/dalli-port-missing-tests-test-cache-result-and-more.md)                                       | dalli           | 25    | 350     |
| [dalli-port-missing-tests-test-deadline-and-more](stories/dalli-port-missing-tests-test-deadline-and-more.md)                                               | dalli           | 13    | 182     |
| [dalli-port-test-instrumentation-tests](stories/dalli-port-test-instrumentation-tests.md)                                                                   | dalli           | 29    | 406     |
| [dalli-port-test-key-manager-tests-1](stories/dalli-port-test-key-manager-tests-1.md)                                                                       | dalli           | 21    | 294     |
| [dalli-port-test-key-manager-tests-2](stories/dalli-port-test-key-manager-tests-2.md)                                                                       | dalli           | 21    | 294     |
| [dalli-port-missing-tests-test-pipelined-deleter-and-more](stories/dalli-port-missing-tests-test-pipelined-deleter-and-more.md)                             | dalli           | 16    | 224     |
| [dalli-port-test-rack-session-tests](stories/dalli-port-test-rack-session-tests.md)                                                                         | dalli           | 28    | 392     |
| [dalli-port-test-socket-tests-1](stories/dalli-port-test-socket-tests-1.md)                                                                                 | dalli           | 19    | 266     |
| [dalli-port-test-socket-tests-2](stories/dalli-port-test-socket-tests-2.md)                                                                                 | dalli           | 19    | 266     |
| [dalli-port-test-strict-warnings-tests](stories/dalli-port-test-strict-warnings-tests.md)                                                                   | dalli           | 16    | 224     |
| [dalli-fix-wrong-describe-tests](stories/dalli-fix-wrong-describe-tests.md)                                                                                 | dalli           | 1     | 30      |
| [dalli-api-missing-cache-result-and-more](stories/dalli-api-missing-cache-result-and-more.md)                                                               | dalli           | 16    | 320     |
| [dalli-api-missing-instrumentation-and-more](stories/dalli-api-missing-instrumentation-and-more.md)                                                         | dalli           | 14    | 280     |
| [dalli-api-pipelined-deleter](stories/dalli-api-pipelined-deleter.md)                                                                                       | dalli           | 8     | 160     |
| [dalli-api-pipelined-getter](stories/dalli-api-pipelined-getter.md)                                                                                         | dalli           | 15    | 300     |
| [dalli-api-pipelined-setter](stories/dalli-api-pipelined-setter.md)                                                                                         | dalli           | 8     | 160     |
| [dalli-api-protocol-connection-manager](stories/dalli-api-protocol-connection-manager.md)                                                                   | dalli           | 16    | 320     |
| [dalli-api-protocol-connection-manager-2](stories/dalli-api-protocol-connection-manager-2.md)                                                               | dalli           | 16    | 320     |
| [dalli-api-protocol-connection-manager-3](stories/dalli-api-protocol-connection-manager-3.md)                                                               | dalli           | 16    | 320     |
| [dalli-api-missing-protocol-held-replies-and-more](stories/dalli-api-missing-protocol-held-replies-and-more.md)                                             | dalli           | 16    | 320     |
| [dalli-api-protocol-response-buffer](stories/dalli-api-protocol-response-buffer.md)                                                                         | dalli           | 8     | 160     |
| [dalli-api-protocol-response-processor](stories/dalli-api-protocol-response-processor.md)                                                                   | dalli           | 16    | 320     |
| [dalli-api-protocol-response-processor-2](stories/dalli-api-protocol-response-processor-2.md)                                                               | dalli           | 16    | 320     |
| [dalli-api-protocol-response-processor-3](stories/dalli-api-protocol-response-processor-3.md)                                                               | dalli           | 14    | 280     |
| [dalli-api-protocol-value-compressor](stories/dalli-api-protocol-value-compressor.md)                                                                       | dalli           | 1     | 40      |

## Changelog

- 2026-12-18: initial RFC (jwt only).
- 2026-12-18: widened to per-package triage stories (superseded).
- 2026-12-18: replaced the triage with concrete stories for every measured gap
  item. ruby-compat was dropped from scope.
