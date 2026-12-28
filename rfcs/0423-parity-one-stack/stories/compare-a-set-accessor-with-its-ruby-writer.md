---
title: "A set accessor's body is not compared with its Ruby writer"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11967
claim: "2026-12-27T21:38:27Z"
assignee: "compare-a-set-accessor-with-its-ruby-writer"
blocked-by: null
closed-reason: null
---

## Context

A Ruby `x=` ported as a TS `set x` accessor is mostly left out of the body comparison, so an arm or
call the accessor adds to Ruby's is not reported. Measured on trails#11918 over
`packages/parity/lib/api-compare/output/`: 437 Ruby writers in `rails-api.json` have a body, 192 are
pairs in `call-skeletons.json`, and 170 of those pair with a `setX()` method. 584 `set` accessors in
`ts-api.json` carry a skeleton, so the TS side is already extracted; what is missing is the pair.

The case that showed it: `set ownerClass`
(`packages/state-machines-activerecord/lib/integrations/active-record.ts:183`) against `owner_class=`
(`vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/active_record.rb:475`)
has no row. A branch and a `define_method` Ruby does not have were inlined there, every gate passed,
and a reviewer caught it by hand. An `@inventedArm` tag on the accessor is refused as
"declaration not compared" (`packages/parity/lib/api-compare/lint-arm-throws.ts:104`), so the arm
could not be receipted either.

`pair-ruby-writer-with-ts-set-accessor-not-its-reader` (trails#6702) stopped a writer being compared
with its reader; it did not make each accessor a compared pair.

## Acceptance criteria

- A Ruby `x=` with a body whose port is `set x` on the same owner is a pair in `call-skeletons.json`,
  `owner_class=` included, or the reason it cannot be one is reported.
- `@inventedArm` and `@missingRailsCall` on such an accessor are read, not refused.
- Each row this uncovers is converged, or filed with its Ruby `file:line`; no mark rises without a
  `Raises-mark:` receipt for a value that was never measured.
