---
title: "actionpack: AbstractController::Collector uses reopenable for its Mime methods"
status: blocked
updated: 2026-12-04
rfc: "0275-reopenable-modules"
cluster: convergence
packages: ["actionpack"]
deps:
  - ruby-compat-define-method-writes-through-to-includers
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: "waiting on trails#11079 (Collector plain-object conversion, still open); the mark lands on that shape"
closed-reason: null
---

## Context

The operator marked `AbstractController::Collector` reopenable (2026-12-04),
reversing RFC 0266 question 2's fixed set for this one site.

Rails generates a method per Mime type from `Mime::Type.register_callback`
(`vendor/rails/v8.0.5.2/actionpack/lib/abstract_controller/collector.rb:21-23`),
and every includer sees it through the shared method table. Rails' own tests
depend on that: `respond_to_test.rb:334-337` registers `:iphone`, `:mobile`,
`:fancy_xml` and `:html_fragment` in setup, after
`ActionController::MimeResponds::Collector` has included the module. Five
tests ("html fragment", "custom constant", "custom constant handling without
block", "format with custom response type", "format with custom response type
and request headers") fail under the fixed set with `NoMethodError` (CI on
trails#11079).

trails#11079 already converts `Collector` to a plain-object module
(`packages/actionpack/lib/abstract-controller/collector.ts`: no `new Module`,
no `superMethod`; actionpack's module-count marks −1 each). Under the fixed
set it added a guard in `methodMissing` (`if (!(name in this)) throw
NoMethodError`, receipted `@inventedArm if/throw — PERMANENT`) and parked the
Rails "register mime types on method missing" test.

## Acceptance criteria

- [ ] `Collector` is a plain-object module carrying the reopenable mark; `generateMethodForMime` defines through `rbModDefineMethod`, so a type registered after the include reaches every existing includer.
- [ ] `methodMissing` matches `collector.rb:27-41` with no invented arm: the `name in this` guard and its `@inventedArm` receipts are gone.
- [ ] The five `respond-to.test.ts` tests above pass. `collector.test.ts`'s "register mime types on method missing" stays skipped until `reopenable-module-remove-method-writes-through` ports `remove_method` write-through (its first assertion removes `js` from the module and expects an existing includer not to respond, `collector_test.rb:32-44`).
- [ ] `pnpm parity:modules:tighten` lowers actionpack's marks.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/actionpack/test/abstract-controller/collector.test.ts packages/actionpack/test/action-controller/controller/mime/respond-to.test.ts
grep -nE "new Module|superMethod|@inventedArm" packages/actionpack/lib/abstract-controller/collector.ts  # 0 hits
```
