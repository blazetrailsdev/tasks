---
title: "parity:api:calls misses a dropped Hash#transform_keys!"
status: claimed
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: calls-and-receipts
packages: ["parity", "flipper"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`parity:api:calls` does not report a dropped `Hash#transform_keys!` in flipper.
Found in review of trails#12019: `Flipper::Gates::Expression#properties` calls
`properties.transform_keys!(&:to_s)`
(`vendor/flipper/v1.5.1/lib/flipper/gates/expression.rb:80`), the port omitted it,
and the call gate passed. The omission changed behavior: a `nil` key became
`"null"`, where Ruby gives `""`.

To reproduce on main: delete the `properties.transformKeysBang(rbObjAsString)` line
in `packages/flipper/lib/gates/expression.ts` and run
`pnpm parity:api --package flipper --calls`.
`packages/parity/lib/api-compare/output/call-mismatches.json` has
`"mismatched": 0`, although `call-skeletons.json` lists `ref:transform_keys!` in the
Ruby body of the pair.

`transform_keys!` is not in `NO_JS_CALL_FORM`. The likely cause, not confirmed, is
gate 2 of `significantMissingCalls`
(`packages/parity/lib/api-compare/compare.ts`): a call is dropped unless
`isPortedWithArgs` answers for its TS name. `transformKeysBang` takes a block, but is
a member of ruby-compat's `Hash` (`packages/ruby-compat/lib/hash.ts`) and of
`HashWithIndifferentAccess`, not a method flipper ports.

## Acceptance criteria

- [ ] The cause is confirmed, and a test in `packages/parity` fails on main for a
      Ruby body that calls `transform_keys!` and a TS body that does not.
- [ ] A dropped `transform_keys!` or `transform_keys` is reported in a package that
      only consumes ruby-compat's `Hash`.
- [ ] The other `Hash` members ruby-compat ports are checked for the same gap.
- [ ] Rows this surfaces are converged or filed, and none is baselined to make the
      gate pass.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

With the `properties.transformKeysBang(rbObjAsString)` line deleted, `pnpm parity:api --package flipper --calls` still writes `"mismatched": 0`.
