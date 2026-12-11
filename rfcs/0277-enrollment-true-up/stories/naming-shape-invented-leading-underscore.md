---
title: "Invented leading-underscore names converge or are receipted"
status: in-progress
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11349
claim: "2026-12-11T13:08:44Z"
assignee: "activejob-serializers-converge-to-8-1-module-state"
blocked-by: null
closed-reason: null
---

## Context

`enroll-naming-shape-all-packages` enrolled every package directory in `enrollment.namingShape` (`parity.config.ts`). The gate (`packages/parity/lib/api-compare/lint-naming-shape.ts`) only stops debt rising per changed file, so existing debt is held, not converged. `pnpm parity:api:naming-shape --list` reports these 98 rows (`package/file:line name (Ruby counterpart)`) for CLAUDE.md § "A `?` or `_` in a name" rule 2: a leading `_` is allowed only for a Rails underscore, an `@ivar` mirror, a private helper with `@internal`, an unused parameter, or an `@internal` name with a `@noRailsEquivalent` receipt; otherwise rename to the Rails name or delete.

The per-package `<package>-surfaced-deviations` buckets do not exist for most of these packages, so the debt is filed here.

```text
activejob/test-helper.ts:61 _queueAdapter (test_helper.rb:661)
rackup/handler/node.ts:159 _process (no Rails counterpart)
globalid/locator.ts:254 _resetLocators (no Rails counterpart)
globalid/signed-global-id.ts:174 _resetSignedGlobalIDClassConfig (no Rails counterpart)
mysql2/statement.ts:46 _execute (statement.rb:3)
pg/connection.ts:56 _pipelineStatus (connection.rb:4836)
pg/connection.ts:58 _cmdQueue (no Rails counterpart)
pg/connection.ts:60 _results (no Rails counterpart)
pg/connection.ts:62 _resultWaiters (no Rails counterpart)
pg/connection.ts:64 _submittable (no Rails counterpart)
pg/connection.ts:66 _sendError (no Rails counterpart)
pg/connection.ts:68 _chunkSize (no Rails counterpart)
pg/connection.ts:76 _nonblocking (connection.rb:480)
pg/connection.ts:77 _encoderForPutCopyData (connection.rb:4883)
pg/connection.ts:78 _decoderForGetCopyData (connection.rb:4885)
pg/connection.ts:84 _copyIn (no Rails counterpart)
pg/connection.ts:86 _copyOut (no Rails counterpart)
pg/connection.ts:88 _copyOutData (no Rails counterpart)
pg/connection.ts:90 _copyDone (no Rails counterpart)
pg/connection.ts:92 _errorMessage (connection.rb:4717)
pg/connection.ts:94 _pollStatus (no Rails counterpart)
pg/connection.ts:96 _connecting (no Rails counterpart)
pg/connection.ts:98 _connectError (no Rails counterpart)
pg/connection.ts:100 _whichhost (no Rails counterpart)
pg/connection.ts:102 _ioptsForReset (no Rails counterpart)
pg/result.ts:53 _connection (no Rails counterpart)
sqlite3/database.ts:148 _engine (no Rails counterpart)
sqlite3/database.ts:637 _busyRetry (no Rails counterpart)
rake/application.ts:88 _displayExceptionDetailsSeen (application.rb:257)
zeitwerk/core-ext/kernel.ts:23 _installResolveHook (no Rails counterpart)
zeitwerk/core-ext/module.ts:7 _isModule (no Rails counterpart)
zeitwerk/loader.ts:48 __onFileAutoloaded (no Rails counterpart)
zeitwerk/loader.ts:49 __onDirAutoloaded (no Rails counterpart)
zeitwerk/loader.ts:50 __onNamespaceLoaded (no Rails counterpart)
zeitwerk/loader.ts:51 __isIgnores (no Rails counterpart)
zeitwerk/loader.ts:52 __roots (no Rails counterpart)
zeitwerk/loader.ts:69 _manifestConstants (no Rails counterpart)
zeitwerk/loader.ts:70 _manifestChildren (no Rails counterpart)
zeitwerk/loader.ts:71 _manifestRows (no Rails counterpart)
zeitwerk/loader.ts:105 _generation (no Rails counterpart)
zeitwerk/loader.ts:106 _realRoots (no Rails counterpart)
zeitwerk/loader.ts:475 _defineAutoloadsForNamespace (no Rails counterpart)
zeitwerk/loader/helpers.ts:105 _isExist (no Rails counterpart)
date/date.ts:625 _comp (no Rails counterpart)
date/date.ts:626 _bc (no Rails counterpart)
date/date.ts:627 _fail (no Rails counterpart)
date/date.ts:628 _cent (no Rails counterpart)
date/date.ts:629 _merid (no Rails counterpart)
date/date.ts:4515 _trailsClassName (no Rails counterpart)
date/date.ts:4835 _strptime (no Rails counterpart)
date/date.ts:4844 _parse (no Rails counterpart)
date/date.ts:4899 _iso8601 (no Rails counterpart)
date/date.ts:4908 _rfc3339 (no Rails counterpart)
date/date.ts:4921 _xmlschema (no Rails counterpart)
date/date.ts:4934 _rfc2822 (no Rails counterpart)
date/date.ts:4939 _rfc822 (no Rails counterpart)
date/date.ts:4959 _httpdate (no Rails counterpart)
date/date.ts:4972 _jisx0301 (no Rails counterpart)
date/date.ts:5871 _trailsClassName (no Rails counterpart)
date/date.ts:6428 _strptime (no Rails counterpart)
nokogiri/xml/attr.ts:14 _node (no Rails counterpart)
nokogiri/xml/searchable.ts:12 _node (no Rails counterpart)
libxml-ruby/attr.ts:4 _xattr (no Rails counterpart)
libxml-ruby/attributes.ts:5 _xnode (no Rails counterpart)
libxml-ruby/document.ts:5 _xdoc (no Rails counterpart)
libxml-ruby/error.ts:11 _handler (no Rails counterpart)
libxml-ruby/node.ts:14 _xnode (no Rails counterpart)
libxml-ruby/parser/context.ts:13 _source (no Rails counterpart)
i18n/backend/base.ts:100 _readFile (no Rails counterpart)
tzinfo/format1/country-index-definition.ts:8 _countries (format1/country_index_definition.rb:29)
tzinfo/format1/timezone-index-definition.ts:5 _timezones (no Rails counterpart)
mail/mail.ts:99 _deliveryNotificationObservers (no Rails counterpart)
mail/mail.ts:100 _deliveryInterceptors (no Rails counterpart)
mail/multibyte/unicode.ts:175 _setUnicodeTables (no Rails counterpart)
listen/listener.ts:61 _dirs (no Rails counterpart)
listen/listener.ts:63 _options (no Rails counterpart)
listen/listener.ts:65 _block (no Rails counterpart)
listen/listener.ts:69 _subscriptions (no Rails counterpart)
listen/listener.ts:71 _changes (no Rails counterpart)
listen/listener.ts:73 _onlyPatterns (no Rails counterpart)
listen/listener.ts:75 _ignorePatterns (no Rails counterpart)
listen/listener.ts:77 _prevSilencerOptions (no Rails counterpart)
listen/listener.ts:79 _timer (no Rails counterpart)
listen/listener.ts:171 _startBackend (no Rails counterpart)
listen/listener.ts:188 _stopBackend (no Rails counterpart)
listen/listener.ts:195 _queueChanges (no Rails counterpart)
listen/listener.ts:211 _safeRelativeFromCwd (no Rails counterpart)
listen/listener.ts:221 _scheduleProcessChanges (no Rails counterpart)
listen/listener.ts:241 _processChanges (no Rails counterpart)
listen/listener.ts:255 _squashChanges (no Rails counterpart)
listen/listener.ts:273 _logicalActionFor (no Rails counterpart)
listen/listener.ts:279 _calculateAddRemoveDifference (no Rails counterpart)
listen/listener.ts:302 _isSilenced (no Rails counterpart)
listen/listener.ts:309 _isIgnore (no Rails counterpart)
listen/listener.ts:314 _isOnly (no Rails counterpart)
listen/listener.ts:319 _reconfigureSilencer (no Rails counterpart)
vite-assets/cli/command.ts:12 _description (no Rails counterpart)
vite-assets/cli/command.ts:14 _options (no Rails counterpart)
```

## Acceptance criteria

- Every row above is gone from `pnpm parity:api:naming-shape --list`, each fixed per the rule cited above.
- Renamed members keep every caller and test compiling; `pnpm parity:changed` is green for each touched package.
- Split into per-package PRs within the LOC ceiling; each PR names this story.
