---
title: "Correct the types the last as never casts in lib hide"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12115
claim: "2026-12-31T12:29:48Z"
assignee: "attached-one-keeps-the-overloads-it-delegates"
blocked-by: null
closed-reason: null
---

## Context

`correct-the-types-the-remaining-casts-to-never-hide` corrected the types behind about half of the 221 `as never` casts that shipped code held outside `packages/parity`. It stopped at the 1000 LOC ceiling. These casts are left, as `file:line` under `packages/` on that story's branch:

```text
actioncable/lib/channel/test-case.ts:108,212
actioncable/lib/engine.ts:59
actionmailer/lib/base.ts:330,534
actionpack/lib/action-controller/test-case.ts:593
actionpack/lib/action-dispatch/http/response.ts:492
actionpack/lib/action-dispatch/testing/assertions/routing.ts:389
actionview/lib/helpers/tags/collection-check-boxes.ts:64
activejob/lib/arguments.ts:246
activemodel/lib/type/registry.ts:22
activerecord-cli/lib/type-virtualization/import-extends-walker.ts:105
activerecord/lib/associations/collection-proxy.ts:296,309,315
activerecord/lib/attribute-methods.ts:122,131,288,356,358,381,394
activerecord/lib/connection-adapters/postgresql/database-statements.ts:117
activerecord/lib/connection-adapters/postgresql/quoting.ts:197
activerecord/lib/fixture-set/table-row.ts:168
activerecord/lib/persistence.ts:707
activerecord/lib/relation/batches.ts:180,196
activerecord/lib/relation/calculations.ts:428,475,715,924,946,1109
activerecord/lib/relation/query-methods.ts:797
activerecord/lib/relation.ts:227,231
activerecord/lib/result.ts:320
activerecord/lib/signed-id.ts:168
activerecord/lib/store.ts:36
activesupport/lib/cache/mem-cache-store.ts:49
activesupport/lib/hash-with-indifferent-access.ts:398
activesupport/lib/notifications/fanout.ts:428
activesupport/lib/testing/method-call-assertions.ts:167,169,191,193
chronic/lib/repeaters/repeater-time.ts:45
devise/lib/generators/active-record/devise-generator.ts:143
devise/lib/models/database-authenticatable.ts:201
devise-security/lib/models/secure-validatable.ts:129,140
flipper/lib/expressions/feature-enabled.ts:24
flipper/lib/expressions/property.ts:8
geared-pagination/lib/controller.ts:46
geared-pagination/lib/portions/portion-at-cursor.ts:55,114
html-sanitizer/lib/loofah/concerns.ts:146
image-processing/lib/vips.ts:50
inertia/lib/controller.ts:255,385
inertia/lib/precognition.ts:56
jbuilder/lib/collection-renderer.ts:70
jbuilder/lib/jbuilder-template.ts:63,181,184,186
jbuilder/lib/jbuilder.ts:172
jwt/lib/token.ts:27
kaminari/lib/generators/kaminari/views-generator.ts:62
lograge/lib/lograge.ts:167
nokogiri/lib/xml/dtd.ts:69
omniauth-google-oauth2/lib/omniauth/strategies/google-oauth2.ts:486
omniauth-oauth2/lib/omniauth/strategies/oauth2.ts:330
omniauth-openid/lib/rack/openid/simple-auth.ts:14
rack-contrib/lib/contrib/lazy-conditional-get.ts:35
rack-cors/lib/cors.ts:70,85
rack/lib/reloader.ts:129
rack-protection/lib/json-csrf.ts:65
rake/lib/invocation-chain.ts:42
redis-client/lib/config.ts:245
redis-client/lib/decorator.ts:202
redis-client/lib/ruby-connection/resp3.ts:122
ruby-compat/lib/hash.ts:57,63,530,1526,1803,2083
solid-queue/lib/generators/solid-queue/install/install-generator.ts:21,27,35,44
solid-queue/lib/queue.ts:54
thor/lib/invocation.ts:115
trailties/lib/application/finisher.ts:120,337,338
trailties/lib/commands/credentials.ts:150
trailties/lib/generators.ts:107,108
```

What each group hides, from deleting the cast and reading the compile error:

- **A host interface asks for more members than the class declares.** `activerecord/lib/attribute-methods.ts` (activemodel's `ClassMethodsHost` / `InstanceMethodsHost`), `activerecord/lib/relation/calculations.ts` (`QueryMethodsHost`), `activerecord/lib/associations/collection-proxy.ts` (`FinderRelation`), `activerecord/lib/persistence.ts`, `activerecord/lib/connection-adapters/postgresql/{database-statements,quoting}.ts`, `solid-queue/lib/generators/solid-queue/install/install-generator.ts` (`ActionsHost`), `inertia/lib/controller.ts`, `thor/lib/invocation.ts`, `actioncable/lib/channel/test-case.ts`, `actionview/lib/helpers/tags/collection-check-boxes.ts`, `rack/lib/reloader.ts`, `geared-pagination/lib/controller.ts`, `devise/lib/models/database-authenticatable.ts`.
- **A constructor returns an instance of another class.** `rack-contrib/lib/contrib/lazy-conditional-get.ts`, `omniauth-openid/lib/rack/openid/simple-auth.ts`. Ruby overrides `self.new` there (`Rack::LazyConditionalGet.new`), and TypeScript has no constructor signature for it, so these may need the async-`initialize` form, `static new`.
- **A generic or deferred conditional type.** `activesupport/lib/testing/method-call-assertions.ts`, `activerecord/lib/relation/batches.ts`, `activesupport/lib/notifications/fanout.ts` (each group class takes its own listener type), `redis-client/lib/ruby-connection/resp3.ts`, `ruby-compat/lib/hash.ts`.
- **A required keyword defaulted to `{}`.** `flipper/lib/expressions/{property,feature-enabled}.ts`.
- **A value that is untyped until run time.** `trailties/lib/application/finisher.ts`, `trailties/lib/commands/credentials.ts`, `devise-security/lib/models/secure-validatable.ts` (a constantized class), `activerecord/lib/store.ts`, `activerecord/lib/fixture-set/table-row.ts`, `jbuilder/lib/{collection-renderer,jbuilder-template}.ts`. Type the source of the value; a narrower assertion in place of `never` does not correct anything.
- **A parameter or return type that is too narrow.** The rest.

## Acceptance criteria

- [ ] Each listed cast is removed by correcting the type it hides: the host interface, the parameter or the declared return. None becomes `as unknown as` or `any`.
- [ ] A cast TypeScript cannot do without is named in the PR with the limit that forces it.
- [ ] A mismatch that turns out to be a wrong behaviour against Rails is fixed, or filed with the Rails `file:line`.
- [ ] `no-double-cast` counts go down for every changed package, and nothing changes at run time.
