---
title: "Create @blazetrails/omniauth-openid: enrollment, parity config, ruby-openid unported rows"
status: in-progress
updated: 2026-12-21
rfc: "0399-omniauth-openid-via-npm"
cluster: oid-setup
packages: ["omniauth-openid"]
deps:
  - omniauth-openid-vendor-sources
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11668
claim: "2026-12-21T13:42:43Z"
assignee: "omniauth-openid-vendor-sources"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2–3. The `unportedFiles` rows are grouped by the pattern groups
in § 3, with one reason per group in this format:

- Covered: `"PERMANENT: covered by npm openid <export(s)>; ruby-openid is not ported (RFC 0399-omniauth-openid-via-npm § 3)."`
- `server.rb`: `"PERMANENT: OpenID Provider side; trails is relying-party only and npm openid has no OP (RFC § 3)."`
- Stores: `"PERMANENT: replaced by the Rack::OpenID store adapter (RFC § 4)."`
- `examples/**`: `"PERMANENT: Rails sample apps, not library code."`

## Acceptance criteria

- [ ] `packages/omniauth-openid` exists and is published. It depends on
      `@blazetrails/omniauth`, `@blazetrails/rack` and `openid`, with
      `@types/openid` as a dev dependency.
- [ ] `parity.config.ts` has the three sources and one unit, and
      `compareApi`/`compareTests` are on.
- [ ] Every ruby-openid file is covered by a `PERMANENT` `unportedFiles` row
      that names its npm `openid` replacement, or the out-of-scope reason for
      `server.rb`, the filesystem/memcache stores and `examples/**` (§ 3).
- [ ] `omniauth/openid/version.rb` and `rack/openid/version.rb` are ported,
      with `version_gem` inlined.
