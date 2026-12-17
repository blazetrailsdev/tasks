---
title: "omniauth: port the hosts, paths and sign_ins specs"
status: ready
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-specs
packages: ["omniauth"]
deps: ["omniauth-strategy"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/spec/omniauth/strategy/hosts_spec.rb` (136), `paths_spec.rb` (182),
`sign_ins_spec.rb` (325): 66 examples. Session reads are awaited (RFC § 6).

## Acceptance criteria

- [ ] All 66 examples ported by name and passing.
