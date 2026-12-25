---
title: "arity-pool-compares-a-getter-with-a-dependency-homonym"
status: in-progress
updated: 2026-12-25
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11840
claim: "2026-12-25T03:15:17Z"
assignee: "arity-pool-compares-a-getter-with-a-dependency-homonym"
blocked-by: null
closed-reason: null
---

## Context

`compare.ts` pools every signature of a TS name across the package and its
dependencies (`tsParamsByName`, `packages/parity/lib/api-compare/compare.ts:4905`)
and hands the whole pool to `arityCandidates`
(`packages/parity/lib/api-compare/arity.ts:170`, called at `compare.ts:6486`).
A Ruby reader ported as a getter has no signature of its own to compare, so a
dependency's method of the same name decides whether the pair is "compared".

`scripts/parity-standalone/run.sh` compares connection-pool in trails and in a
repository of its own. Every number is equal except arity's `compared`: 30 in
trails, 27 outside. The three extra pairs are `ConnectionPool#size`,
`TimedStack#empty?` and `TimedStack#max`. In trails they are counted because
`packages/ruby-compat` declares functions named `size`, `isEmpty` and `max`; an
installed `@blazetrails/ruby-compat` is not read as source, so outside they are
not. None of the three pairs was compared against its own port.

## Acceptance criteria

- [ ] A pair whose own file gives it no signature to compare is not counted as
      compared because a dependency declares a method of the same name. The
      mixin and re-export pairs the pool exists for still find their signature.
- [ ] connection-pool's arity `compared` is equal in trails and outside it, and
      both entries leave `KNOWN` in `scripts/parity-standalone/numbers.mjs`.
- [ ] No new arity mismatch appears in any package, or each one is a real
      finding and is converged.
