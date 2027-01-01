---
title: "The internal-name count sees helpers nested in a function"
status: draft
updated: 2027-01-01
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`countTsInternalNames` (`packages/parity/lib/api-compare/extra-surface.ts:1295`) counts a module-private helper, which `extractFileLocalHelpers` (`extract-ts-api.ts:6061`) marks internal. A helper declared inside another function is not extracted, so it is not counted.

On trails#12141 the gate failed with `state-machines internal: mark 0 → current 12`. Moving the same helpers, mostly unchanged, inside `readCall` and `machinesOf` in `packages/state-machines/lib/macro-machines.ts` brought the count to 0. The gate therefore rewards nesting, which makes functions longer, over the deletion or folding its message asks for.

## Acceptance criteria

- [ ] A report lists named functions declared inside another function, with counts per package, so that the size of the gap is known.
- [ ] Using that report, either the `internal` count includes them, with each package's mark seeded once from the measurement, or `docs/parity-gates.md` states that nesting is accepted and why.
- [ ] A function that ports a Ruby block or lambda at the same place is not counted.
- [ ] A test covers a nested helper and a ported block.
