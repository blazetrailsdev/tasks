---
title: "omniauth: port strategy_spec.rb:1933-2284"
status: in-progress
updated: 2026-12-20
rfc: "0376-omniauth-gem-port"
cluster: oa-specs
packages: ["omniauth"]
deps: ["omniauth-strategy"]
deps-rfc: []
est-loc: 360
priority: null
pr: trails#11618
claim: "2026-12-20T12:50:49Z"
assignee: "omniauth-strategy-spec-redirect"
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/spec/omniauth/strategy_spec.rb:1933-2284`, 35 examples. RFC § 7 lists the
`strategy_spec.rb` examples that are permanently unportable (a URI in another
encoding, or a text string with invalid bytes); the ones in this range are
parked, not ported.

## Acceptance criteria

- [ ] Every example in the range ported by name and passing, or parked as
      `it.skip` under a `PERMANENT-SKIP:` line citing docs/porting/strings.md, "A String has
      no encoding tag either", for the lines RFC § 7 names.
