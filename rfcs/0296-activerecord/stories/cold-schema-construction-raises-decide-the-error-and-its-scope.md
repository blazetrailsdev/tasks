---
title: "activerecord: constructing a model over a cold schema raises; decide the error and its scope"
status: blocked
updated: 2026-12-01
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: "2026-12-01T13:33:35Z"
assignee: "activerecord-port-fixtures-test-remaining-excluded-cases"
blocked-by: "operator decision: error class/message for a cold new, abstract/no-connection exemption, and other sync readers' cold answer"
closed-reason: null
---

## Context

Owner ruling, 2026-10-08 (blocked-story triage, decision 5): constructing a
model over a cold schema raises. Today a cold peek answers `undefined` and the
model stays unloaded (trails CLAUDE.md § "Schema reflection peeks at a warm
cache"), and two trails-only guards cover the gap:

- the `_defaultAttributes` reset in `applyColumnsHash`
  (`packages/activerecord/lib/model-schema.ts`; Rails `_default_attributes`,
  `attributes.rb:253-265`)
- the cold-schema replay flag (`packages/activerecord/lib/attributes.ts:51-56`)

Rails has no cold case: `load_schema!`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb:604-618`)
reflects in line. The ruling was not written into CLAUDE.md with trails#8685,
because what the raise is has not been decided.

Measured when the enum guard's removal was tried (2026-10-07): 162 files under
`packages/` hold an ad-hoc `class X extends Base` with a declared attribute, 76
of them in `packages/activerecord` with no `fixtures()` warm, and 18 tests in
`attribute-methods.trails.test.ts` and `attributes.test.ts` go red.

The third guard, the `!stiEnabled` disjunct, is gone:
`converge-new-sti-gate-drop-stienabled-disjunct` is done. On 2026-12-27 the operator
ruled that a RELATION built over a cold schema resolves its types later and does
not raise (`packages/activerecord/CLAUDE.md`). That ruling does not cover `new`.
Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- A decision, recorded in CLAUDE.md § "Schema reflection peeks at a warm
  cache": the error class and message a cold `new` raises, whether a model with
  no table (`abstract_class`, or no connection) is exempt, and whether sync
  readers other than `new` keep answering `undefined`.
- A plan for the test models built with no warm step: how many, and the warm
  step they get.
- `converge-default-attributes-reset-points-onto-rails` and
  `enum-undeclared-type-raise-reads-no-cold-schema-replay-flag` are re-cut
  against the decision and unblocked.
