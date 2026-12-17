---
title: "hashie: port mash_spec.rb:991-1290"
status: in-progress
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-hashie
packages: ["hashie"]
deps: ["hashie-mash"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11538
claim: "2026-12-17T22:47:14Z"
assignee: "hashie-mash-spec-access-and-conversion"
blocked-by: null
closed-reason: null
---

## Context

`vendor/hashie/v5.2.0/spec/hashie/mash_spec.rb:991-1290`, 39 examples, against the `Mash` landed by
`hashie-mash`. RFC § Design 4 rules apply; RFC § 7 lists the examples that
are permanently unportable (`mash_spec.rb:703` and `:735` count allocations).

## Acceptance criteria

- [ ] All 39 examples ported by name and passing, or parked as `it.skip` under a
      `PERMANENT-SKIP:` line citing docs/porting/runtime-facts.md, "Runtime facts
      Node does not expose", for the lines RFC § 7 names.
- [ ] Any gap found in `Mash` is fixed in `mash.ts`, not worked around in the test.
