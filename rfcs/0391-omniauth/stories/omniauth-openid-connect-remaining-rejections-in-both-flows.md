---
title: "omniauth-openid-connect: run the last four rejection tests in both flows and document the missing-sub rule"
status: draft
updated: 2026-12-28
rfc: "0391-omniauth"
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

Two non-blocking findings (14 and 15) from the last review of trails#11974, which completed RFC 0452.

**Tests.** The callback story of RFC 0452 asks that every rejected callback sets no `omniauth.auth` and never calls
the app, "in both flows where it applies". Four cases in
`packages/omniauth-openid-connect/test/lib/omniauth/strategies/openid-connect.trails.test.ts` run only with
`responseType: "code"`:

- `:409` "still rejects a wrong one with requireState false"
- `:415` "fails with the provider's error"
- `:695` "fails with timeout"
- `:703` "fails with failed-to-connect"

The code they cover is shared by both flows: the state check and the rescues of `callback_phase`
(`vendor/omniauth_openid_connect/v0.8.2/lib/omniauth/strategies/openid_connect.rb:122-156`). No bug is expected. The
transport cases apply to `id_token` because that flow fetches `jwks_uri` (`openid_connect.rb:237-239`), so the slow or
unreachable endpoint there is the key set, not the token endpoint.

**README.** The port rejects user info with no `sub` even when there is no ID token to compare it with. The gem accepts
it: `userinfo!` (`vendor/openid_connect/v2.5.0/lib/openid_connect/access_token.rb:11-24`) builds a `UserInfo` whose
`sub` is optional (`lib/openid_connect/response_object/user_info.rb:5`). RFC 0452 § 6.2 requires the rejection, so the
code stays. "Differences from the gem" in `packages/omniauth-openid-connect/README.md:97-98` lists only the mismatch.

## Acceptance criteria

- [ ] The four tests run in both flows through the file's `FLOWS` table, and each asserts the rejection with
      `expectRejected`.
- [ ] In the `id_token` flow, the timeout and connection cases fail at the key set request, with `timeout` and
      `failed-to-connect`.
- [ ] The README's `sub` bullet says that user info with no `sub` is rejected too, with or without an ID token.
