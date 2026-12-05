---
title: "Naming taxonomy: key the Module.new/defineProperty pair by receiver, not every new"
status: in-progress
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11163
claim: "2026-12-05T18:03:49Z"
assignee: "class-paths-manifest-hash-local-ci-agree"
blocked-by: null
closed-reason: null
---

## Context

trails#11157 added `constructor: ["defineProperty"]` to `NO_JS_EQUIVALENT` in `packages/parity/lib/api-compare/naming-taxonomy.ts` so the call-args naming gate accepts `Module.new` built as a plain object (`core.rb:340` `const_set(:GeneratedAssociationMethods, Module.new)`, `encryptable_record.rb:110` `include(Module.new do`). The recorder maps every Ruby `X.new` to `constructor` without its receiver (`packages/parity/lib/api-compare/call-args.ts:173`, `:1067`), so the entry admits any `.new` argument spelled `Object.defineProperty(...)` as permanent.

## Acceptance criteria

- The recorder keeps the receiver of a `new` call (e.g. `Module.constructor`, or a distinct ref for `Module.new`), and the taxonomy entry is keyed to `Module.new` only.
- `classifyPair` for a non-Module `.new` against `defineProperty` is `burndown`; the `core.ts` / `encryptable-record.ts` receipts still pass.
