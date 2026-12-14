---
title: "type-request-session-options-as-session-options"
status: draft
updated: 2026-12-04
rfc: "0141-actionpack-surfaced-deviations"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11116 found `request.session_options[:skip] = true` ported as a JS property write
(`activestorage/.../disable-session.ts`, `actionpack/test/action-dispatch/dispatch/cookies.test.ts`)
and read (`cookies.ts` `CookieJar#write`), which silently misses `Session::Options#get/set`
(`actionpack/lib/action-dispatch/request/session.ts:30-70`; Rails `request/session.rb` `Options#[]`/`[]=`).
The cause is the type: `Request#sessionOptions` (`actionpack/lib/action-dispatch/http/request.ts:553`)
is typed `Record<string, unknown>` while at run time it is a `Session::Options` (or the plain hash
`request_forgery_protection.rb`'s `handle_unverified_request` assigns). Same for
`CookieRequest.sessionOptions` (`cookies.ts:675`).

Typing it `Session.Options | Record<string, unknown>` cascades into rack-session:
`PersistedRequest.sessionOptions`, `SessionHash#options` and every store's
`deleteSession`/`writeSession` options parameter (`packages/rack-session/lib/abstract/id.ts:113,193,335,516-538`)
take `Record<string, unknown>`, and Rack's own options are a Hash there.

## Acceptance criteria

- [ ] `Request#sessionOptions` and `CookieRequest.sessionOptions` are typed so a property read/write fails to compile
- [ ] rack-session's options parameters accept the actionpack `Session::Options`, read through `hashAref`
- [ ] typecheck is clean with no casts added at call sites
