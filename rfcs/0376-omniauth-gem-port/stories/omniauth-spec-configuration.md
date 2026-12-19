---
title: "omniauth: port configuration_spec.rb, omniauth_spec.rb and the ExampleStrategy failure_endpoint examples"
status: in-progress
updated: 2026-12-19
rfc: "0376-omniauth-gem-port"
cluster: oa-specs
packages: ["omniauth"]
deps: ["omniauth-strategy"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11577
claim: "2026-12-19T17:25:55Z"
assignee: "omniauth-builder-and-developer"
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/spec/omniauth/configuration_spec.rb` (259) and `spec/omniauth_spec.rb`
(74): 35 examples. Also the seven examples at `failure_endpoint_spec.rb:90-94` and `:103-137`,
which need `ExampleStrategy`.

## Acceptance criteria

- [ ] All 42 examples ported by name and passing.
