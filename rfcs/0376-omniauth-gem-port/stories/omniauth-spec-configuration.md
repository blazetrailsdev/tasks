---
title: "omniauth: port configuration_spec.rb and omniauth_spec.rb"
status: ready
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-specs
packages: ["omniauth"]
deps: ["omniauth-strategy"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/spec/omniauth/configuration_spec.rb` (259) and `spec/omniauth_spec.rb`
(74): 35 examples.

## Acceptance criteria

- [ ] All 35 examples ported by name and passing.
