---
title: "naming-shape-invented-leading-underscore-remainder"
status: closed
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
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
closed-reason: "duplicate: its rows stay on naming-shape-invented-leading-underscore, which trails#11230 advances and leaves open"
---

## Context

Remainder of `naming-shape-invented-leading-underscore` (RFC 0277). That story's PR made 37 of its 98 rows TS-`private` where no other file or test reads the member (rackup `handler/node.ts`, mysql2 `statement.ts`, pg `connection.ts`, rake `application.ts`, zeitwerk `loader.ts`, libxml-ruby, listen `listener.ts`). The 61 rows below could not be made private mechanically, for one of these reasons, so each needs a per-member decision under CLAUDE.md § "A `?` or `_` in a name" rule 2:

- **Read from another file or a test.** pg `connection.ts` state is read by `lib/engine/node-pg.ts`; sqlite3 `_engine` / `_busyRetry` by `statement.ts`; zeitwerk `__on*` / `_generation` / `_manifest*` by `loader/config.ts`, `loader/helpers.ts`, `core-ext/kernel.ts`; listen `_startBackend` / `_reconfigureSilencer` / `_block` / `_options` are spied in `test/listen/listener.test.ts`; vite-assets `Command._description` / `_options` by `cli.ts`; libxml-ruby `Parser::Context#_source` by `parser.ts` / `sax-parser.ts`; pg `Result#_connection`.
- **Ruby's own underscore name.** date's `Date._parse`, `._strptime`, `._iso8601`, `._rfc3339`, `._xmlschema`, `._rfc2822`, `._rfc822`, `._httpdate`, `._jisx0301` are the date gem's public class methods (`vendor/date` ext `date_core.c`), read by activesupport, activemodel, activejob and et-orbi. The gate reads them as invented only because the C extension is not in the Ruby manifest; they want the manifest credit (rule 2(a)), not a rename.
- **Interface / declaration-merge members**, where `private` is not legal TS (TS1070): activejob `test-helper.ts` `_queueAdapter` (`test_helper.rb:661` `@queue_adapter`), date's `_comp`/`_bc`/`_fail`/`_cent`/`_merid`, tzinfo format1 `_countries` (`country_index_definition.rb:29`) / `_timezones`, mail `_deliveryNotificationObservers` / `_deliveryInterceptors`, nokogiri `_node` (searchable.ts; `Attr` redeclares it and conflicts with `Node`).
- **Exported module functions**: globalid `_resetLocators` / `_resetSignedGlobalIDClassConfig`, zeitwerk `_installResolveHook` / `_isModule`, i18n `_readFile`, mail `_setUnicodeTables`.

Rows (`package/file:line name`), from `pnpm parity:api:naming-shape --list`:

```text
activejob/test-helper.ts:61 _queueAdapter
globalid/locator.ts:254 _resetLocators
globalid/signed-global-id.ts:174 _resetSignedGlobalIDClassConfig
pg/connection.ts:56 _pipelineStatus
pg/connection.ts:58 _cmdQueue
pg/connection.ts:60 _results
pg/connection.ts:62 _resultWaiters
pg/connection.ts:64 _submittable
pg/connection.ts:66 _sendError
pg/connection.ts:68 _chunkSize
pg/connection.ts:84 _copyIn
pg/connection.ts:86 _copyOut
pg/connection.ts:88 _copyOutData
pg/connection.ts:90 _copyDone
pg/result.ts:53 _connection
sqlite3/database.ts:148 _engine
sqlite3/database.ts:638 _busyRetry
zeitwerk/core-ext/kernel.ts:23 _installResolveHook
zeitwerk/core-ext/module.ts:7 _isModule
zeitwerk/loader.ts:48 __onFileAutoloaded
zeitwerk/loader.ts:49 __onDirAutoloaded
zeitwerk/loader.ts:50 __onNamespaceLoaded
zeitwerk/loader.ts:51 __isIgnores
zeitwerk/loader.ts:52 __roots
zeitwerk/loader.ts:69 _manifestConstants
zeitwerk/loader.ts:70 _manifestChildren
zeitwerk/loader.ts:105 _generation
zeitwerk/loader.ts:106 _realRoots
zeitwerk/loader/helpers.ts:105 _isExist
date/date.ts:617 _comp
date/date.ts:618 _bc
date/date.ts:619 _fail
date/date.ts:620 _cent
date/date.ts:621 _merid
date/date.ts:4501 _trailsClassName
date/date.ts:4821 _strptime
date/date.ts:4830 _parse
date/date.ts:4885 _iso8601
date/date.ts:4894 _rfc3339
date/date.ts:4907 _xmlschema
date/date.ts:4920 _rfc2822
date/date.ts:4925 _rfc822
date/date.ts:4945 _httpdate
date/date.ts:4958 _jisx0301
date/date.ts:5857 _trailsClassName
date/date.ts:6414 _strptime
nokogiri/xml/attr.ts:14 _node
nokogiri/xml/searchable.ts:12 _node
libxml-ruby/parser/context.ts:13 _source
i18n/backend/base.ts:100 _readFile
tzinfo/format1/country-index-definition.ts:8 _countries
tzinfo/format1/timezone-index-definition.ts:5 _timezones
mail/mail.ts:99 _deliveryNotificationObservers
mail/mail.ts:100 _deliveryInterceptors
mail/multibyte/unicode.ts:176 _setUnicodeTables
listen/listener.ts:63 _options
listen/listener.ts:65 _block
listen/listener.ts:171 _startBackend
listen/listener.ts:319 _reconfigureSilencer
vite-assets/cli/command.ts:12 _description
vite-assets/cli/command.ts:14 _options
```

## Acceptance criteria

- Every row above is gone from `pnpm parity:api:naming-shape --list`: renamed to the Rails name, made TS-private with its readers converged onto a Rails-named accessor, credited as a Ruby underscore name, or (only for a name with no Rails counterpart) `@internal` plus a `@noRailsEquivalent` receipt.
- Renamed members keep every caller and test compiling; `pnpm parity:changed` is green for each touched package.
- Split into per-package PRs within the LOC ceiling.
