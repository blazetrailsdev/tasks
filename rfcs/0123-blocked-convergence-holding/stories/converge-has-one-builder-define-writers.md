---
title: "converge-has-one-builder-define-writers"
status: in-progress
updated: 2026-12-01
rfc: "0123-blocked-convergence-holding"
cluster: null
packages: []
deps:
  - reopen-rfc-0087-constructor-arm-for-association-io-at-assignment
deps-rfc: []
est-loc: null
priority: null
pr: trails#10990
claim: "2026-12-01T22:05:39Z"
assignee: "activerecord-port-fixtures-test-remaining-excluded-cases"
blocked-by: null
closed-reason: null
---

## Context

Split from `converge-has-one-builder-and-through-writer-overrides`, which converged
`HasOne.defineConstructors` and `HasOneThroughAssociation#reset` / `#writer`.

`packages/activerecord/src/associations/builder/has-one.ts` still overrides
`defineWriters`. Rails `Builder::HasOne` defines no `define_writers`; it inherits
`Builder::Association.define_writers` (`activerecord/lib/active_record/associations/builder/association.rb:112-118`),
which emits `def #{name}=(value); association(:#{name}).writer(value); end`.

The TS override exists because the has_one writer is async: it emits `set${Name}()` (the
settled `setX()` idiom for an async `x=`) plus a `"${name}="` method, and deliberately
leaves `name` a getter-only accessor (`has-one-persisted-setter-throws.trails.test.ts`,
"assigning the property is a plain JS write to a getter-only accessor"). The base
`Association.defineWriters` (`builder/association.ts:196`) emits a property setter, which
belongs_to relies on. Deleting the override breaks ~30 has_one tests.

## Acceptance criteria

- `HasOne.defineWriters` is deleted; the writer shape lives in `Builder::Association.define_writers`
  (the Rails home), without inventing a per-macro branch there.
- Its `@noRailsEquivalent CONVERGEABLE` receipt is removed and `pnpm parity:api:extra:tighten` run.
- has_one / belongs_to suites stay green.

## Re-cut 2026-11-25 against RFC 0087 "Amendment 2026-11-25"

Supersedes the acceptance criteria above.

- [ ] `Builder::Association.defineWriters` emits, for every macro, `name=`, `set#{Name}` and a property setter, all calling `association(name).writer(value)`; `HasOne.defineWriters` deleted.
- [ ] A persisted-owner property assignment `firm.account = a` raises through the synchronous refusal; `has-one-persisted-setter-throws.trails.test.ts`'s "assigning the property is a plain JS write to a getter-only accessor" arm is updated to the raise (the test name is kept).
- [ ] Receipt removed, `pnpm parity:api:extra:tighten` run.
