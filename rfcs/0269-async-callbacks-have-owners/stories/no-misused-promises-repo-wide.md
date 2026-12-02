---
title: "Run no-misused-promises over every package and burn it down"
status: in-progress
updated: 2026-12-02
rfc: "0269-async-callbacks-have-owners"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11001
claim: "2026-12-02T03:26:39Z"
assignee: "no-misused-promises-repo-wide"
blocked-by: null
closed-reason: null
---

## Context

RFC 0234 says every promise has an owner. `no-misused-promises` is the rule that sees an async function handed to a void-returning slot (`checksVoidReturn`): an event listener, an http handler, an overridden void method, a `forEach` callback. Nothing awaits it, so its rejection is dropped, and `no-floating-promises` cannot see it. Today the rule is `error` over `packages/activemodel/lib`, `packages/activerecord/{lib,test}` and `scripts/` only (`eslint.config.mjs:1345-1357`, RFC 0063).

Measured 2026-12-01 over `packages/**` with all three checks on: 31 findings (22 voidReturnArgument, 6 voidReturnInheritedMethod, 1 voidReturnVariable, 2 spread). Per package: actionpack 14, website 5, actioncable 2, activestorage 2, trailties 2, actionview 1, activesupport 1, browser-runtime 1, net-smtp 1, rackup 1, ruby-compat 1.

Findings:

```text
packages/actioncable/test/channel/test-case.test.ts:221 voidReturnInheritedMethod
packages/actioncable/test/channel/test-case.test.ts:271 voidReturnInheritedMethod
packages/actionpack/lib/action-controller/metal.ts:304 voidReturnInheritedMethod
packages/actionpack/lib/action-controller/metal/live.ts:93 voidReturnInheritedMethod
packages/actionpack/lib/action-dispatch/system-testing/server.ts:69 voidReturnArgument
packages/actionpack/test/action-controller/controller/allow-browser.test.ts:89 voidReturnArgument
packages/actionpack/test/action-controller/controller/allow-browser.test.ts:111 voidReturnArgument
packages/actionpack/test/action-controller/controller/allow-browser.test.ts:124 voidReturnArgument
packages/actionpack/test/action-controller/controller/allow-browser.test.ts:146 voidReturnArgument
packages/actionpack/test/action-controller/controller/allow-browser.test.ts:172 voidReturnArgument
packages/actionpack/test/action-controller/controller/allow-browser.test.ts:183 voidReturnArgument
packages/actionpack/test/action-controller/controller/allow-browser.test.ts:204 voidReturnArgument
packages/actionpack/test/action-controller/controller/routing.test.ts:40 voidReturnVariable
packages/actionpack/test/action-dispatch/dispatch/response.test.ts:535 voidReturnArgument
packages/actionpack/test/action-dispatch/dispatch/response.test.ts:568 voidReturnArgument
packages/actionpack/test/action-dispatch/dispatch/response.test.ts:596 voidReturnArgument
packages/actionview/test/actionpack/controller/view-paths.test.ts:54 voidReturnInheritedMethod
packages/activestorage/lib/app/controllers/active-storage/direct-uploads-controller.ts:32 spread
packages/activestorage/lib/app/models/active-storage/variant-with-record.ts:110 voidReturnArgument
packages/activesupport/test/logger.test.ts:364 voidReturnArgument
packages/browser-runtime/vite.ts:131 voidReturnArgument
packages/net-smtp/test/net/smtp/test-sslcontext.test.ts:112 voidReturnArgument
packages/rackup/lib/server.ts:475 voidReturnArgument
packages/ruby-compat/test/net/http.trails.test.ts:389 voidReturnArgument
packages/trailties/lib/server/vite-plugin.ts:41 voidReturnArgument
packages/trailties/test/application/action-controller-test-case-integration.test.ts:17 voidReturnInheritedMethod
packages/website/playground/src/host/generate.ts:153 voidReturnArgument
packages/website/playground/src/host/generate.ts:167 voidReturnArgument
packages/website/playground/src/host/generate.ts:201 voidReturnArgument
packages/website/playground/src/host/main.ts:583 voidReturnArgument
packages/website/playground/templates/library/app/controllers/authors-controller.ts:11 spread
```

`@typescript-eslint/return-await: in-try-catch` was measured in the same run and found no `requiredPromiseAwait` (no `return p` inside a try whose catch misses the rejection), so it is not part of this story.

## Acceptance criteria

- [ ] `@typescript-eslint/no-misused-promises` (all three checks) runs as `warn` over `packages/**/*.ts` in the RFC 0234 block of `eslint.config.mjs`. The existing `error` block for activemodel, activerecord and scripts stays.
- [ ] `scripts/parity/promise-count.ts` counts it, with a per-package mark in `promise-count-mark.json`, only-shrink with no reseed, like the other three rules.
- [ ] Each lib finding converges to an owner per RFC 0234: awaited, or a callback boundary that hands its rejection to a real handler, or a `Thread`. Test findings await the async work. No `eslint-disable`.
- [ ] Marks are tightened to whatever is left; the target is 0.
