---
title: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`isGeneratedEntry` in `packages/parity/lib/api-compare/compare.ts` lets a TS `declare` property port a Ruby `alias` / `alias_method` entry, which records no body of its own. `extract-ts-api.ts` reads `X.prototype.a = X.prototype.b` at the top level of a file and replaces the declaration with the aliased method. It does not read the other forms, so 50 ports are matched on the `declare` alone. Each was checked on trails#12203 to have an assignment or an `extend` behind it at runtime, but a new `declare` with nothing behind it would match too.

The forms, with their ports:

- A static assignment, `Thor.option = Thor.methodOption` (`packages/thor/lib/thor.ts:940`): thor 17, sanitize 3.
- A static block, `this.prototype.a = this.prototype.b` (`packages/actionview/lib/helpers/tags/base.ts:188`): actionview 2, kredis 6 (`examples/chat/packages/kredis/lib/types/`), kaminari 1, devise 1.
- An assignment of a function or through a cast, `Connection.prototype.escape = escapeString` (`packages/pg/lib/connection.ts:1912`): pg 1, tzinfo 1, omniauth 1.
- `Object.defineProperty` (`packages/rack/lib/query-parser.ts:42`): rack 1.
- A module's members extended or included: activesupport `test-case.ts` 13, raabro 2.
- `Model.prototype.isKept` in discard's `model.ts:147`: 1.

## Acceptance criteria

- [ ] `extract-ts-api.ts` reads each form above as the aliased method, with `aliasOf` where the target is known.
- [ ] `isGeneratedEntry` no longer covers an alias. An alias whose port is a bare `declare` is declaration-only.
- [ ] Every port above still matches. Any row this raises is converged or receipted, never baselined.
- [ ] `extract-ts-api.test.ts` covers each form, and `compare.test.ts` covers the bare `declare`.
