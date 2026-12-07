---
title: "NO_JS_EQUIVALENT equality checks the Ruby receiver kind"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11241
claim: "2026-12-07T19:31:04Z"
assignee: "call-args-no-js-equivalent-receiver-aware"
blocked-by: null
closed-reason: null
---

## Context

`isEquivalentSpelling` (`packages/parity/lib/api-compare/naming-taxonomy.ts`) reads every `NO_JS_EQUIVALENT` pair as equal regardless of the Ruby receiver. Since trails#11208, call-args reads `flatten`→`flat`, `dup`→`slice`, `find_all`→`filter` and `merge!`→`assign` as equal. CLAUDE.md's native tables (§ "Hash calls on a plain object", § "Array, String and Enumerable calls on a native value") allow those native forms only on an Array or plain object. The helper must stay where the receiver may be a `Map`, a `Hash`, an Enumerable or a `Range`. A `merge!` on a ruby-compat `Hash` ported as `Object.assign` is therefore read as a faithful spelling when it is debt. The call-args extractors already record receiver kinds (`receivers` in `call-mismatches.json`; the `creditedKinds` / `uncreditedKinds` tables in `enumerable-idioms.ts`).

## Acceptance criteria

- `refKeysEqual` / `isEquivalentSpelling` credit a receiver-restricted `NO_JS_EQUIVALENT` pair only when the Ruby site's receiver kind is one CLAUDE.md's tables allow (Array / plain object), using the receiver kind the extractor already records.
- Every row this surfaces is converged to the ruby-compat helper on the call site, or to the Rails call. None is baselined.
- A unit test asserts that `merge!`→`assign` on a `Hash`-kind receiver is not equal, and on a plain-object receiver is.
