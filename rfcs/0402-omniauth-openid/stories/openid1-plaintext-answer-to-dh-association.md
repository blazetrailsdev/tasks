---
title: "Accept an OpenID 1 provider's no-encryption answer to a Diffie-Hellman association"
status: draft
updated: 2026-12-22
rfc: "0402-omniauth-openid"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

An OpenID 1 provider may answer a Diffie-Hellman association request with a plain
`mac_key` and no `session_type`. ruby-openid accepts it: `get_openid1_session_type`
reads a missing or empty `session_type` as `no-encryption`
(`vendor/ruby-openid/v2.9.2/lib/openid/consumer/associationmanager.rb:246-272`), and
`extract_association` then switches to `NoEncryptionSession` for an OpenID 1 message
(`associationmanager.rb:300-310`).

The `npmHooks.associate` wrapper in `packages/omniauth-openid/lib/rack/openid.ts` (line 136, check at
line 167 on main after trails#11724) refuses any answer whose `session_type` is not
the one requested, so the sign-in fails. npm `openid` 2.0.19 does not handle the
answer either: `associate` computes the secret from the absent `dh_server_public`.
Raised in the review of trails#11724 and left out of its two stories.

## Acceptance criteria

- [ ] For an OpenID 1 provider only, an answer whose `session_type` is missing, empty
      or `no-encryption` saves its `mac_key` as the association's secret, with
      `assoc_type` `HMAC-SHA1` or `HMAC-SHA256` as `NoEncryptionSession` allows.
- [ ] The same answer from an OpenID 2 provider is still a failure.
- [ ] A test in `packages/omniauth-openid/test/rack/openid.trails.test.ts` covers both
      and fails on the current code.
