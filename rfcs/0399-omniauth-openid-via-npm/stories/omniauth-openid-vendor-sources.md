---
title: "Vendor omniauth-openid, rack-openid and ruby-openid from GitHub tags"
status: in-progress
updated: 2026-12-21
rfc: "0399-omniauth-openid-via-npm"
cluster: oid-setup
packages: ["omniauth-openid"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11668
claim: "2026-12-21T13:42:43Z"
assignee: "omniauth-openid-vendor-sources"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1. The .gem files ship no tests, so vendor from tags:
`omniauth/omniauth-openid@v2.0.2`, `grosser/rack-openid@v1.4.2`,
`openid/ruby-openid@v2.9.2` under `vendor/<name>/<tag>/`.

## Acceptance criteria

- [ ] All three trees vendored, including `spec/` and `test/`.
- [ ] `version_gem` is not vendored, because it is inlined (§ 1).
