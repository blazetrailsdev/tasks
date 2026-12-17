---
title: "rack-protection: AuthenticityToken, SessionHijacking and Base#drop_session await the session"
status: in-progress
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-app
packages: ["rack-protection"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11523
claim: "2026-12-17T03:51:04Z"
assignee: "rack-protection-awaits-async-session"
blocked-by: null
closed-reason: null
---

## Context

RFC Rollout notes. `packages/rack-protection/lib/authenticity-token.ts:37,68-73`
and `session-hijacking.ts:14-24` read the session synchronously, where Ruby's
reads are `authenticity_token.rb:148-149` and `session_hijacking.rb:21-28`. A
trails app's session is async
(`packages/actionpack/lib/action-dispatch/request/session.ts:162,208,252`), so
the token is never stored. Found by reading, not reproduced; warden shipped the
same bug (`warden-session-serializer-awaits-async-rack-session`). Depends on
nothing here and can land first.

## Acceptance criteria

- [ ] A regression test that fails on main: a trails app's session store, a
      POST with the stored token, accepted.
- [ ] The three call sites await the session; their callers become async up to
      the first async caller.
