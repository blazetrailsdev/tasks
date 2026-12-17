---
title: "hashie: port mash_spec.rb:486-848-48"
status: ready
updated: 2026-12-17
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

`vendor/hashie/v5.2.0/spec/hashie/mash_spec.rb:486-848-48`, 400 examples, against the `Mash` landed by
`hashie-mash`. RFC § Design 4 rules apply; RFC § 7 lists the examples that
are permanently unportable (`mash_spec.rb:703` and `:735`, which count allocations, fall in this range).

## Acceptance criteria

- [ ] All 400 examples ported by name and passing, or parked as `it.skip` under a
      `PERMANENT-SKIP:` line citing the CLAUDE.md section RFC § 7 names.
- [ ] Any gap found in `Mash` is fixed in `mash.ts`, not worked around in the test.
