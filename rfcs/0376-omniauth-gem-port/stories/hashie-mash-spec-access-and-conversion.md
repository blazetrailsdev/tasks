---
title: "hashie: port mash_spec.rb:486-848"
status: in-progress
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-hashie
packages: ["hashie"]
deps: ["hashie-mash"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11538
claim: "2026-12-17T22:47:14Z"
assignee: "hashie-mash-spec-access-and-conversion"
blocked-by: null
closed-reason: null
---

## Context

`vendor/hashie/v5.2.0/spec/hashie/mash_spec.rb:486-848`, 48 examples, against the `Mash` landed by
`hashie-mash`. RFC § Design 4 rules apply; RFC § 7 lists the examples that
are permanently unportable (`mash_spec.rb:703` and `:735`, which count allocations, fall in this range).

## Acceptance criteria

- [ ] All 48 examples ported by name and passing, or parked as `it.skip` under a
      `PERMANENT-SKIP:` line citing docs/porting/runtime-facts.md, "Runtime facts
      Node does not expose", for the lines RFC § 7 names.
- [ ] Any gap found in `Mash` is fixed in `mash.ts`, not worked around in the test.
