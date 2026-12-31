---
title: "Correct the types the remaining as never casts in lib hide"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12100
claim: "2026-12-31T01:00:02Z"
assignee: "callback-objects-and-listeners-type-their-parameters"
blocked-by: null
closed-reason: null
---

## Context

trails#12084 deleted the casts to `never` that hid nothing and made `no-double-cast` count the rest. At trails `8c58f93d62`, 221 `as never` casts remain in shipped code outside `packages/parity`. Deleting any of these made the build fail when they were audited, so each hides a type that does not match: a `this` host whose interface asks for less or more than the class has (`FinderMethods.last.call(this as never, limit)`), or a return type the method does not meet. `as never` turns off the check for both.

Lines at that commit, under `packages/`:

```text
aasm/lib/dsl-helper.ts:58
actioncable/lib/channel/test-case.ts:108,212
actioncable/lib/engine.ts:59
actionmailer/lib/base.ts:330,534
actionmailer/lib/test-case.ts:109
actionpack/lib/action-controller/metal/parameter-encoding.ts:26
actionpack/lib/action-controller/metal/renderers.ts:212
actionpack/lib/action-controller/test-case.ts:593
actionpack/lib/action-dispatch/http/response.ts:492
actionpack/lib/action-dispatch/testing/assertions/routing.ts:389
actiontext/lib/engine.ts:160
actiontext/lib/plain-text-conversion.ts:55
actionview/lib/helpers/tags/collection-check-boxes.ts:64
actionview/lib/helpers/translation-helper.ts:139,142
actionview/lib/test-case.ts:300,301
activejob/lib/arguments.ts:246
activemodel/lib/serialization.ts:149
activemodel/lib/type/registry.ts:22
activerecord-cli/lib/type-virtualization/import-extends-walker.ts:105
activerecord/lib/associations/association-scope.ts:233
activerecord/lib/associations/association.ts:432
activerecord/lib/associations/collection-proxy.ts:296,309,315
activerecord/lib/attribute-methods/dirty.ts:190,211,215,228,232
activerecord/lib/attribute-methods.ts:122,131,288,327,360,362,385,398,540,569,579,585
activerecord/lib/connection-adapters/abstract-adapter.ts:1005
activerecord/lib/connection-adapters/abstract/database-statements.ts:941
activerecord/lib/connection-adapters/postgresql/database-statements.ts:117,129
activerecord/lib/connection-adapters/postgresql/quoting.ts:197
activerecord/lib/core.ts:246,248
activerecord/lib/fixture-set/table-row.ts:168
activerecord/lib/persistence.ts:707
activerecord/lib/relation/batches.ts:180,196
activerecord/lib/relation/calculations.ts:428,475,635,715,924,946,1109
activerecord/lib/relation/predicate-builder.ts:123
activerecord/lib/relation/query-methods.ts:797
activerecord/lib/relation.ts:227,231,243
activerecord/lib/result.ts:320
activerecord/lib/signed-id.ts:168
activerecord/lib/store.ts:36
activestorage/lib/app/models/active-storage/variant-with-record.ts:78
activesupport/lib/cache/mem-cache-store.ts:49
activesupport/lib/hash-with-indifferent-access.ts:398
activesupport/lib/notifications/fanout.ts:418
activesupport/lib/testing/assertions.ts:934,935,936
activesupport/lib/testing/method-call-assertions.ts:167,169,191,193
browser-runtime/lib/template-compiler.ts:96
chronic/lib/repeaters/repeater-time.ts:45
devise/lib/controllers/helpers.ts:222,224
devise/lib/generators/active-record/devise-generator.ts:143
devise/lib/hooks/forgetable.ts:7
devise/lib/hooks/rememberable.ts:19
devise/lib/hooks/timeoutable.ts:39
devise/lib/models/database-authenticatable.ts:117,200
devise-security/lib/models/secure-validatable.ts:129,140
devise-two-factor/lib/models/two-factor-backupable.ts:69
flipper/lib/expressions/feature-enabled.ts:24
flipper/lib/expressions/property.ts:8
flipper/lib/type.ts:7
geared-pagination/lib/controller.ts:46
geared-pagination/lib/portions/portion-at-cursor.ts:55,114
globalid/lib/global-id.ts:28
html-sanitizer/lib/loofah/concerns.ts:146
image-processing/lib/vips.ts:50
inertia/lib/controller.ts:255,378,385
inertia/lib/precognition.ts:56
jbuilder/lib/collection-renderer.ts:70
jbuilder/lib/jbuilder-template.ts:63,181,184,186
jbuilder/lib/jbuilder.ts:172
jwt/lib/token.ts:27
kaminari/lib/generators/kaminari/views-generator.ts:62
lograge/lib/lograge.ts:167
mysql2/lib/client.ts:1269
nokogiri/lib/xml/dtd.ts:69
oauth2/lib/strategy/auth-code.ts:33,34
omniauth-google-oauth2/lib/omniauth/strategies/google-oauth2.ts:486
omniauth-oauth2/lib/omniauth/strategies/oauth2.ts:244,330
omniauth-openid/lib/rack/openid/simple-auth.ts:14
pagy/lib/toolbox/helpers/limit-tag-js.ts:23
pg/lib/engine/node-pg.ts:99
pundit/lib/authorization.ts:144
pundit/lib/helper.ts:9
rack-contrib/lib/contrib/callbacks.ts:25,27,35,37
rack-contrib/lib/contrib/json-body-parser.ts:78
rack-contrib/lib/contrib/lazy-conditional-get.ts:35
rack-cors/lib/cors.ts:70,85
rack/lib/reloader.ts:129
rack-protection/lib/base.ts:118,127
rack-protection/lib/json-csrf.ts:65
rake/lib/file-list.ts:246,290,292,296,419,423,510,533,534,596,597,598,600,601,603,844,853,880,883
rake/lib/invocation-chain.ts:42
redis-client/lib/config.ts:245
redis-client/lib/decorator.ts:202
redis-client/lib/ruby-connection/resp3.ts:122
ruby-compat/lib/enumerator.ts:208,209,365,629
ruby-compat/lib/hash.ts:57,63,530,1526,1803,2083,2132,2166
ruby-compat/lib/http-adapter.ts:272,274
ruby-compat/lib/include.ts:1908,2000,2039,2040
ruby-compat/lib/marshal.ts:659,991,1140,1455
ruby-compat/lib/method-cache.ts:436
ruby-compat/lib/optparse.ts:370
ruby-compat/lib/psych/visitors/to-ruby.ts:34
ruby-compat/lib/set.ts:74
solid-queue/lib/generators/solid-queue/install/install-generator.ts:21,27,35,44
solid-queue/lib/queue.ts:54
sqlite3/lib/database.ts:128
state-machines-diagram/lib/diagrams/element.ts:9
thor/lib/group.ts:491
thor/lib/invocation.ts:115
thor/lib/thor.ts:875
trailties/lib/application/finisher.ts:120,337,338
trailties/lib/commands/credentials.ts:150
trailties/lib/generators/app-base.ts:292
trailties/lib/generators.ts:107,108
trailties/lib/trailties/active-job.ts:67
trailties/lib/trailties/i18n.ts:109
```

## Acceptance criteria

- Each cast listed is removed by correcting the type it hides: the host interface, the parameter, or the declared return. None becomes `as unknown as` or `any`.
- A cast TypeScript cannot do without is named in the PR with the limit that forces it.
- A mismatch that turns out to be a wrong behaviour next to Rails is fixed, or filed with its Rails `file:line`.
- The `no-double-cast` counts for the files touched go down, and types only: no run-time change unless the point above applies.
- If the change is over the size limit, ship the packages that fit and file the rest.
