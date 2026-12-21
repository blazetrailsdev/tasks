---
title: "TS extractor credits a module literal's data property as a Ruby attr_accessor"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11665
claim: "2026-12-21T13:10:44Z"
assignee: "ar-test-boot-sets-base-logger"
blocked-by: null
closed-reason: null
---

## Context

`vendor/responders/v3.2.1/lib/responders/flash_responder.rb:88-93` declares `class << self; attr_accessor :flash_keys, :namespace_lookup` and assigns the defaults on the module. The closest TS shape is a plain data property on the `FlashResponder` object (`flashKeys: ["notice", "alert"]`), made non-enumerable with `Object.defineProperties`. But the TS API extractor (`packages/parity/lib/api-compare/extract-ts-api.ts`) credits `flash_keys` / `flash_keys=` only to get/set accessors. With data properties, `flash_responder.rb` drops to 11/15. So trails#11635 had to use module-level `let`s plus four get/set pairs (`packages/responders/lib/flash-responder.ts`), which is surface Rails doesn't have.

## Acceptance criteria

- [ ] The TS extractor credits a Ruby `attr_accessor` (reader and `x=`) to a data property of a plain-object module literal.
- [ ] `packages/responders/lib/flash-responder.ts` holds `flashKeys` / `namespaceLookup` as plain data properties, with no module-level `let`s and no get/set pairs, and `pnpm parity:api --package responders --missing` still lists none of them.
