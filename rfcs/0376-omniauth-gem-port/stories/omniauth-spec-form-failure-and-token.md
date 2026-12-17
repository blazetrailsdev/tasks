---
title: "omniauth: port the form, failure_endpoint and authenticity_token_protection specs"
status: ready
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-specs
packages: ["omniauth"]
deps: ["omniauth-configuration"]
deps-rfc: []
est-loc: 530
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/omniauth/v2.4.2/spec/omniauth/form_spec.rb` (302), `failure_endpoint_spec.rb` (140),
`authenticity_token_protection_spec.rb` (82): 51 examples. The token examples
run through rack-protection's `AuthenticityToken`; see
`rack-protection-awaits-async-session`.

## Acceptance criteria

- [ ] All 51 examples ported by name and passing.
