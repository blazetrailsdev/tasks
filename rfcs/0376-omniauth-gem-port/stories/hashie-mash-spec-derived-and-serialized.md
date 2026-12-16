---
title: "hashie: port mash_spec.rb:991-1290-39"
status: draft
updated: 2026-12-16
rfc: "0376-omniauth-gem-port"
cluster: oa-hashie
packages: ["hashie"]
deps: ["hashie-mash"]
deps-rfc: []
est-loc:
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/hashie/v5.2.0/spec/hashie/mash_spec.rb:991-1290-39`, 350 examples, against the `Mash` landed by
`hashie-mash`. RFC § Design 4 rules apply; RFC § 7 lists the examples that
are permanently unportable (`mash_spec.rb:703` and `:735` count allocations).

## Acceptance criteria

- [ ] All 350 examples ported by name and passing, or parked as `it.skip` under a
      `PERMANENT-SKIP:` line citing the CLAUDE.md section RFC § 7 names.
- [ ] Any gap found in `Mash` is fixed in `mash.ts`, not worked around in the test.
