---
title: "Delete the casts to never that hide nothing"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: never-types
packages: ["activerecord", "actionpack", "activesupport", "trailties", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 550
priority: null
pr: trails#12084
claim: "2026-12-30T19:36:04Z"
assignee: "normalizes-rescue-from-and-deprecation-callbacks-infer-their-parameter"
blocked-by: null
closed-reason: null
---

## Context

At trails `b4a4ce85df` (2026-12-30), 276 `as never` and `as never[]` casts in 152 files can be deleted together and `tsc --build` stays green: 28 in shipped code, the rest in tests. The types they worked round have since been fixed, or never needed them. Up to 1,517 others hide a real mismatch and are not part of this story.

Found by blanking every cast, building, putting back the casts at each error, and repeating until the build passed. Where an error could not be tied to one cast, every cast in the file was kept, so a few more may be removable. A line can hold more than one cast and only some may be removable, so let the compiler decide.

Paths are under `packages/`; the numbers are lines at that commit.

```text
actioncable/lib/server/worker.ts:140
actioncable/test/subscription-adapter/redis.test.ts:24
actionmailer/lib/rescuable.ts:43
actionpack/lib/action-dispatch/http/parameters.ts:72
actionpack/test/abstract-controller/trailties/routes-helpers.trails.test.ts:426
actionpack/test/action-controller/metal.trails.test.ts:49
actionpack/test/action-dispatch/dispatch/debug-exceptions.test.ts:143,212,212,444,916,933,954,1024,1105,1141
actionpack/test/action-dispatch/dispatch/executor.test.ts:176,178,180,200,202,204,268,268
actionpack/test/action-dispatch/dispatch/reloader.test.ts:160,160
actionpack/test/action-dispatch/dispatch/routing.test.ts:5619,5619
actionpack/test/action-dispatch/dispatch/server-timing.test.ts:97,97
actionpack/test/action-dispatch/dispatch/static.test.ts:340,340
actionpack/test/action-dispatch/routing/mapper.trails.test.ts:330
actionpack/test/action-dispatch/routing/polymorphic-routes.test.ts:110,115
actionpack/test/action-dispatch/routing/route-set.trails.test.ts:247,547
actiontext/test/unit/fixture-set.test.ts:8
actionview/test/base.test.ts:202
actionview/test/template/form-tag-helper.test.ts:150
actionview/test/template/inline.trails.test.ts:33
actionview/test/template/tag-helper.trails.test.ts:187,188,189,190
activejob/lib/logging.ts:57
activejob/test/structured-event-subscriber.trails.test.ts:11
activemodel/test/error.trails.test.ts:23
activemodel/test/errors.trails.test.ts:792
activemodel/test/validations/inclusion-validation.test.ts:70
activerecord/lib/attribute-methods.ts:568
activerecord/lib/attributes.ts:96
activerecord/lib/inheritance.ts:285
activerecord/lib/relation.ts:223,235,247
activerecord/test/cases/adapter.test.ts:407
activerecord/test/cases/adapters/mysql2/mysql2-adapter.trails.test.ts:114
activerecord/test/cases/adapters/postgresql/json.trails.test.ts:30
activerecord/test/cases/associations/dependency-halt-and-async-target.trails.test.ts:34,41,49
activerecord/test/cases/associations/deprecation.test.ts:172
activerecord/test/cases/attribute-methods.trails.test.ts:595,615
activerecord/test/cases/base.test.ts:270
activerecord/test/cases/calculations.trails.test.ts:205
activerecord/test/cases/canonical-model-seats.trails.test.ts:12,25
activerecord/test/cases/cold-model-construction.trails.test.ts:68
activerecord/test/cases/collection-renderer-integration.trails.test.ts:53,70
activerecord/test/cases/connection-adapters/adapter-socket-key.trails.test.ts:12
activerecord/test/cases/connection-adapters/adapter-username-key.trails.test.ts:10,65
activerecord/test/cases/connection-adapters/mysql/schema-statements.trails.test.ts:106
activerecord/test/cases/connection-adapters/mysql2-adapter.base-connection-field.trails.test.ts:79
activerecord/test/cases/database-statements-raw-execute.trails.test.ts:10,21
activerecord/test/cases/ddl-through-execute.trails.test.ts:11
activerecord/test/cases/dirty.trails.test.ts:57
activerecord/test/cases/finder.test.ts:1468,1469,1490
activerecord/test/cases/fixtures.test.ts:1722,1848
activerecord/test/cases/inheritance.trails.test.ts:157,161
activerecord/test/cases/migration/change-table.test.ts:358
activerecord/test/cases/model-schema-stale-against-ancestor-recursion.trails.test.ts:44
activerecord/test/cases/persistence.trails.test.ts:341
activerecord/test/cases/query-cache-ddl-dirties.trails.test.ts:18,47,95
activerecord/test/cases/query-cache.test.ts:493,592,911,959,972,1027,1036
activerecord/test/cases/reflection.trails.test.ts:267
activerecord/test/cases/relation/delegation.trails.test.ts:28,38,47,48,69,72,75,253,254,255,494
activerecord/test/cases/relation/select.test.ts:52,62,72,108,109,126,137,138,199,206,212,218,237,241,249,261
activerecord/test/support/fake-pg-connection.ts:9,68
activestorage/test/analyzer/image-analyzer/image-magick.test.ts:32
activestorage/test/service/gcs-service.trails.test.ts:159
activesupport/lib/callbacks.ts:1293
activesupport/test/cache/behaviors/cache-store-version-behavior.ts:86,87,98,99,100,126
activesupport/test/cache/store-async-cache-key.trails.test.ts:28,29
activesupport/test/callbacks.trails.test.ts:293
activesupport/test/core-ext/array/conversions.test.ts:54,64,84,85,86
activesupport/test/core-ext/object/to-param.trails.test.ts:10
activesupport/test/delegation.trails.test.ts:628
activesupport/test/deprecation/proxy-wrappers.test.ts:89
activesupport/test/enumerable-utils.trails.test.ts:14,14
activesupport/test/event-reporter.trails.test.ts:79
activesupport/test/ordered-options.trails.test.ts:112
activesupport/test/raise-sites.trails.test.ts:14,24
activesupport/test/tagged-logging.test.ts:91
arel/test/predications-privates.trails.test.ts:53,56
arel/test/visitors/dot.test.ts:80,162
dalli/test/integration/fetch-with-lock.trails.test.ts:109
date/test/time.trails.test.ts:565,1153
devise-security/test/models.trails.test.ts:130
devise/test/models/serializable.test.ts:32
devise/test/omniauth/config.trails.test.ts:56
inertia/lib/controller.ts:103
inertia/test/inertia/live-broadcast.test.ts:165
inertia/test/inertia/props-resolver.test.ts:458
inertia/test/support/helper-module.ts:31
kaminari/lib/activerecord/active-record-relation-methods.ts:67,71
letter-opener/test/letter-opener-web/dummy/config/routes.ts:6
lexxy/test/dummy/config/routes.ts:21
lograge/test/formatters/helpers/safe-json.trails.test.ts:8
lograge/test/trailtie.trails.test.ts:41
mail/test/encodings.trails.test.ts:10,27,34
mail/test/fields/received-field.test.ts:32
mail/test/header.test.ts:70,70
nokogiri/test/xml/test-document.test.ts:831,843,1056
oauth2/test/response.test.ts:107,163
oauth2/test/strategy/auth-code.test.ts:132
omniauth-facebook/test/strategy.trails.test.ts:237
omniauth-oauth2/test/omniauth/strategies/oauth2.test.ts:307
omniauth/lib/test/strategy-test-case.ts:24
omniauth/test/test/strategy-macros.test.ts:19,23
omniauth/test/test/strategy-test-case.test.ts:32
pagy/lib/classes/offset/offset.ts:81
paper-trail/test/paper-trail/model-config.test.ts:84
paper-trail/test/paper-trail/serializers.trails.test.ts:74
paper-trail/test/ruby-written-versions.trails.test.ts:92
paper-trail/test/trailtie.trails.test.ts:63
parity/lib/explain.ts:396
pg/lib/connection.ts:1334
rack-contrib/test/callbacks.test.ts:55
rack-contrib/test/expectation-cascade.test.ts:77,82
rack-contrib/test/host-meta.test.ts:23
rack-contrib/test/nested-params.test.ts:51,58
rack-contrib/test/not-found.test.ts:11,23,35,52
rack-protection/test/support/spec-helpers.ts:39
rack-session/test/abstract/id.trails.test.ts:267,268
rack-timeout/test/timeout.trails.test.ts:30,43,68,90,101
rake/lib/private-reader.ts:20
redis-client/test/redis-client/config.trails.test.ts:35,36
responders/test/responders/controller-method.trails.test.ts:14,15
ruby-compat/lib/hash.ts:724,724,740,740
ruby-compat/lib/http-adapter.ts:418
ruby-compat/test/array.trails.test.ts:564,565
ruby-compat/test/hash.trails.test.ts:240,242,1756
ruby-compat/test/method.trails.test.ts:435,451,461
ruby-compat/test/msgpack-fuzz-regressions.trails.test.ts:139
solid-queue/lib/processes/supervised.ts:25
solid-queue/lib/recurring-task.ts:236
solid-queue/lib/worker.ts:119
solid-queue/test/rake-tasks.test.ts:58
sqlite3/test/engine-better-sqlite3.trails.test.ts:212
strong-migrations/test/alphabetize-schema.test.ts:49
strong-migrations/test/tasks.trails.test.ts:12
thor/test/base.test.ts:254
trailties/lib/generators/testing/behavior.ts:119
trailties/test/application/finisher.trails.test.ts:400,412,417
trailties/test/application/server.test.ts:87
trailties/test/command.trails.test.ts:58,76
trailties/test/commands/server.trails.test.ts:66
trailties/test/engine.test.ts:220
trailties/test/engine.trails.test.ts:63
trailties/test/engine/lazy-route-set.test.ts:23,167
trailties/test/generators.test.ts:182
trailties/test/generators/trails/plugin/plugin-generator.trails.test.ts:44
trailties/test/trailties/action-cable.test.ts:79,94
trailties/test/trailties/active-record.trails.test.ts:258,383
trailties/test/trailties/engine.test.ts:2363
turbo/lib/app/models/concerns/turbo/broadcastable.ts:472
tzinfo/test/format1/timezone-definer.trails.test.ts:8
warden/test/manager.test.ts:149
warden/test/proxy.test.ts:1001,1063,1094,1129
zeitwerk/test/on-load.test.ts:27
zeitwerk/test/on-unload.test.ts:32
```

## Acceptance criteria

- Every cast listed is deleted, or is gone already. One that a later change made necessary stays, and the PR says which.
- An import, type or pair of parentheses left unused by a deletion goes too.
- Nothing else changes: no test name, no assertion, no run-time code.
- `pnpm typecheck` and `pnpm lint` pass.
- The PR is about 550 lines. If the ceiling is lower, split by package into PRs that share no file.
