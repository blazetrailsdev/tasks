---
title: "Map the valid-value and suite-local assertion helpers both sides leave unmapped"
status: ready
updated: 2026-11-16
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`parity:test` maps each assertion on both sides to one shared kind, and leaves an assertion with no kind out of the comparison. The query helpers are mapped now (`queriesCount`). The difference and call-counting helpers are left unmapped on purpose, and `packages/parity/test/test-compare/assertion-kinds.test.ts` pins that.

What is left is helpers that exist on both sides and have no kind on either, so a port that asserts something else still reads as clean:

- `assert_valid_values` and `assert_invalid_values` (135 uses when this was filed)
- helpers local to one suite, such as `assert_parses`, `assert_lookup_type`, `assert_cycle` and `assert_xml` (about 300)

## Acceptance criteria

- The first pair gets a kind that both sides map to.
- Each suite-local helper with a twin of the same name on the other side is mapped, or is listed as unmapped with the reason.
- The mock family, `toHaveProperty`, `expectTypeOf`, `toBeTypeOf` and `toMatchSnapshot` stay unmapped.
- The PR reports each package's assertion counters before and after. A real mismatch that appears is fixed or gets a story; no counter is raised.
