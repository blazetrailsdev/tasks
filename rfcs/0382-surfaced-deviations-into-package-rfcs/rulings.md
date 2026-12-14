# Rulings the moved stories wait on

Read on 2026-12-14 from the live database, trails at `af14fca65e` and trailmap at `e2baaee0`. These are the blocked stories from 0123 and from the 38 that left the surfaced-deviations buckets on which work cannot start until the owner or operator decides something. Being listed here does not stop a story from being rehomed. One answer usually frees a whole group.

Each story's own `blocked-by` note holds the evidence. When a ruling is given, record it in trails' `CLAUDE.md` (or the package's), mark the stories `ready`, and take the group off this page.

## activerecord: synchronous paths that owe I/O

### May a relation be loaded and leased synchronously?

Decide whether `loadAsync` becomes async, whether `FutureResult` stays thenable, and whether a synchronous connection lease is ever permanent. RFC 0152's non-goals keep the synchronous lease; `packages/activerecord/CLAUDE.md` ("Schema reflection peeks at a warm cache") says nothing there is a receipt for it. The two need reconciling.

- `relation-layer-with-connection-receipts-are-not-the-tosql-sites`
- `with-connection-sync-is-a-lease-no-claude-md-section-ratifies`
- `sync-acquire-cannot-complete-reap-before-retry`, which holds `connection-leasing-queue-internal-poll-carries-a-promise-arm`, `sync-reads-of-async-reflection-retire-with-rfc-0073` and `connection-pool-checkin-takes-the-connection-lock`
- `cache-version-fast-path-reads-global-default-timezone`
- `load-async-null-executor-arm-floats-its-load-under-the-adapter-lock`
- `relation-load-path-and-references-to-s-invented-arms`: converge, or ratify the in-flight handle and token
- `relation-initialize-copy-carries-from-limited-ids`: may `build_subquery` be async?

### What does a lease belong to?

- `server-version-barrier-takes-the-connection-lock-first`: accept or refuse the proposal in trails' `docs/infrastructure/per-flow-connection-lease.md`. If accepted, this story closes `PERMANENT:`.
- `lease-holds-count-overlapping-blocks`: waits on the design story `lease-shape-for-overlapping-async-blocks`, which the operator deferred on 2026-11-26.

### What does a cold schema answer?

Constructing over a cold schema raises (owner, 2026-10-08). Still open: the error class and message, the exemption for abstract and unconnected classes, and what the other synchronous readers answer.

- `cold-schema-construction-raises-decide-the-error-and-its-scope`
- `converge-default-attributes-reset-points-onto-rails`
- `enum-undeclared-type-raise-reads-no-cold-schema-replay-flag`
- `preserve-original-encrypted-skips-its-column-check-on-a-cold-schema-cache`
- `in-batches-unique-index-check-skips-on-a-cold-index-cache`: ratify the cold index peek, or name another shape
- `schema-reflection-cache-takes-a-monitor-rails-does-not`: keep the monitor, or allow two cold callers to load twice

### How do association loads and builds wait?

- `collection-association-load-target-in-flight-memo-and-reader-catch`: ratify the in-flight memo, or accept the five red tests
- `has-many-through-collection-inverse-sends-reader-append`: may `CollectionProxy#build` be async?
- `error-generate-message-reads-a-promise-for-an-unloaded-singular-association` (activemodel): pass `nil` for an unloaded target, or await
- `with-role-and-shard-loads-an-async-blocks-relation-without-an-invented-arm`: ratify the promise arm, or sanction a ruby-compat helper

## activerecord: other

### How are generated attribute names spelled over snake_case columns?

- `camelize-db-columns-preference-and-attribute-method-naming-rule`
- `attribute-method-pattern-drops-camel-joined-recasing` (activemodel)
- `customer-test-model-composed-of-rails-spelling`

### Receipt-only work parked by the owner on 2026-10-08

Each clears a receipt or moves a test helper, with no behaviour change. Resume, or close as not wanted.

- `preloader-through-records-by-owner-map-awaits-each-loader`
- `preloader-new-stub-seam-onto-a-ruby-compat-class-new`
- `weak-thread-key-map-prunes-through-hash-select-bang`
- `schema-creation-visit-alter-table-maps-through-an-awaiting-map`
- `pg-schema-statements-reflection-maps-rows-through-an-awaiting-map`
- `result-includes-enumerable-and-cast-values-asks-columns-one-p`
- `schema-dumper-formatted-version-inserts-through-string-insert`
- `test-adapter-pool-configuration-helpers-fold-into-inline-pool-setup`

### Single questions

- `activerecord-tests-drop-maybe-promises`: does `no-floating-maybe-promise` exempt a Relation? The activerecord mark, 67, also holds `promise-gate-marks-retire`.
- `migration-compatibility-find-stringifies-the-version-in-one-call`: how a Float version literal reaches `Migration.get`.
- `pool-test-full-pool-blocking-shares-load-interlock-needs-owner-ruling`: port `ShareLock` and `Dependencies.interlock`, or ratify the limit.
- `unprepared-statement-reuse-proposal`: accept or refuse the proposal in RFC 0241's Design section.

## Dates and times

Is the port's `::Date` value the owned `Date` class, instead of `Temporal.PlainDate`?

- `ruby-date-value-is-the-owned-date-class-not-plain-date`
- `date-parse-returns-temporal-not-the-owned-date-class`
- `date-today-answers-a-ruby-date`
- `time-date-class-methods-allocate-receiver-subclass`
- `quoted-date-takes-ruby-shaped-receivers-not-a-temporal-union` (activerecord)
- `range-formats-db-keeps-a-helper-because-a-number-has-no-to-fs-seat` (activesupport): a narrower question, whether a `to_fs` format is spelled `":db"` or `"db"` across Numeric, Date and Time

## Returned Proxies

`no-returned-proxy-lint-gate` waits on these. It also waits on `database-configuration-without-a-returned-proxy`, which needs no ruling: ActiveRecord's `DatabaseConfigurations` first has to accept a ruby-compat `Hash` with a default, and no story covers that yet.

- `errors-empty-array-without-a-proxy`: how a frozen native array raises `FrozenError`
- `strip-thenable-without-a-returned-proxy`: how long a hidden `then` stays hidden. `strip-thenable-lifetime-of-hidden-then` waits on a draft and may answer it.
- `trailtie-configuration-method-missing-in-prototype-chain`: a setter per config reader, or keep the Proxy

## Synchronous hooks that meet async work

- `recurring-task-arguments-load-deserializes`: a sync or async `ActiveJob::Arguments.deserialize` in a coder load (deferred 2026-10-26). It holds `recurring-task-arguments-load-skips-deserialize`, `solid-queue-recurring-schedule-serializes-symbol-keys` and `solid-queue-recurring-tasks-test-unskip`.
- `recurring-schedule-selects-valid-tasks-on-construction`: a sync `valid?` in a constructor (deferred 2026-10-26)
- `error-reporter-report-awaits-an-async-subscriber`: answer `null | Promise<null>`, report on a `Thread`, or always async
- `ruby-compat-kernel-at-exit`: what an async `at_exit` block does
- `ruby-compat-logger-log-device-file-arms`: may `LogDevice#write` use synchronous fs?
- `converge-integration-test-helper-loads-to-one-site`: ratify that no single awaited site exists

## Binary strings

- `test-request-default-env-seats-binary-strings`
- `uploaded-file-initialize-drops-utf8-encode-rescue`

Both ask how a reader decodes, and how a test compares, a value Ruby tags ASCII-8BIT.

## Ratify, or name another shape

- `buffer-body-sync-read-raise-arm-converges`: `Buffer#body` raising while a body streams
- `actionpack-module-host-self-typing`: public host members, `@internal` members, or keep the casts
- `activestorage-servable-content-type-spelling`: `contentType` or `content_type`
- `activestorage-empty-attachment-error-ruling`: read a `TypeError` as `NoMethodError` in `resolve_asset_source`
- `bun-trails-build-typecheck-sync-rpc-handle-fd`: rule the `trails build` type check Node-only
- `descendants-tracker-singletons-dispatch-to-klass`: where `subclasses` lives when nothing is installed on `Function.prototype`
- `exception-detailed-message-seated-on-every-entry`: how `exception.ts` reaches `rbInspect`
- `generator-class-path-seated-before-class-body`: how a class knows its Ruby path inside its own static block. It holds `generator-base-name-generator-name-memoize`.
- `i18n-gettext-parse-reads-through-exported-underscore-readfile`: which Ruby name reads the preloaded table
- `mapper-build-conditions-keeps-request-private-method-constraints`: the per-class mechanism for `Request`'s private methods
- `nokogiri-extension-loads-on-first-parse-not-at-boot`: reverse the load-at-boot ruling, or close this. It holds `snapshot-a-bundled-minimal-app-and-measure-cold-start`.
- `wrap-fiber-deadlocks-on-lock-held-by-its-starter`: `packages/activesupport/CLAUDE.md` already rules that a nested Fiber waits. Keep that and close this, or reopen it.

## SQLite bindings

- `sqlite3-engine-module-surface-ruling`: are the engine modules' exports outside the gem permanent? It holds `sqlite3-libsql-replica-sync-reaches-the-engine`.
- `sqlite3-node-sqlite-disable-quirk-mode-keeps-connection-state`: pass `strict` to the engine's open
- `sqlite3-libsql-readonly-open-flag`: ratify, or wait for libsql
- `sqlite3-pragmas-query-block-arm-and-table-info`: accept `select sqlite_version()` behind `libversion()`

## Scope, dependencies and resources

- `msgpack-packer-write-value-ports-packer-c`: lift RFC 0184's non-goal for the packer, as it was for the unpacker
- `port-dalli-protocol-layer-and-drop-memjs`: port dalli's protocol layer
- `memcachestore-descends-from-rack-session-dalli`: end the 2026-10-15 hold on memcached. It holds `port-mem-cache-store-test`.
- `port-redis-client-and-rebase-redis-on-it`: waits on the Sidekiq decision
- `response-to-a-passes-rack-headers-to-hash`: schedule a resized story
- `prism-render-parser-walks-a-js-ast`: which JS parser actionview may depend on at run time
- `solid-queue-fork-supervisor-boot-fits-rails-timeouts`: a V8 startup snapshot, or a pre-warmed child
- `gcs-signed-get-content-type-tests-run-against-real-gcs`: GCS credentials as a CI secret
- `measure-allocation-gap-commit-and-method`, `measure-attribute-first-read-share-after-10263`, `measure-respond-to-share-after-10283`: time on a c7i.xlarge rig, declined on 2026-11-18

## trailmap and ringo

- **When does the cutover start?** RFC 0136 holds it until the soak is signed off: `soak-trailmap-as-the-fleet-dashboard`, `move-tasks-db-into-trailmap-storage`, `move-the-tasks-cli-into-trailmap`, `move-authoring-and-ingest-into-trailmap`, `move-export-and-its-schedule-into-trailmap`, `strip-the-tasks-repo-to-content`, `delete-the-published-index-and-events-json`.
- **How does ringo work land?** btwebooks has only a dokku remote, where a push deploys, so no worker can open a PR: `land-the-ringo-read-model-deletion`, `point-velocity-at-the-events-table`, `ringo-records-every-cron-run-as-an-event`, `move-tracker-state-into-the-database`, `pane-page-suggested-and-draft-dots`. The first holds `support-lazy-continuation-in-the-markdown-renderer` and `story-markdown-breaks-wrapped-list-items-and-indented-code`.
- **When may SSO come off the public host?** `reproduce-the-tier-1-failures-on-the-box` needs a window.
