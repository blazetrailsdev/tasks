---
title: "warden-scoped-session-shape-differs-by-cookie-serializer"
status: done
updated: 2026-12-14
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11424
claim: "2026-12-14T11:26:01Z"
assignee: "devise-assert-template-ports-rails-controller-testing"
blocked-by: null
closed-reason: null
---

## Context

`Warden::Proxy#session` (`packages/warden/lib/proxy.ts:192-202`;
`vendor/warden/v1.2.9/lib/warden/proxy.rb:244`) is typed `Promise<Record<string, unknown>>`. It answers a
plain object only while the scoped session is fresh. Once the session is loaded from a
Marshal-serialized cookie the same call answers a ruby-compat `Hash` (a `Map`), because
`Marshal.load` answers a `Hash` for every nested Hash. With the JSON serializer it stays plain.

So the compiler accepts `(await userSession()).cart`, which reads `undefined` for a stored value,
and a property write to it is dropped from the next cookie, where Rails' `user_session[:cart]`
works (`vendor/devise/v5.0.4/test/integration/authenticatable_test.rb:373-377`). This is the root
cause of the bug trails#11394 fixed in `packages/devise/lib/hooks/timeoutable.ts`, where sessions
never timed out. That PR moved the hook and devise's test app to `hashAref` / `hashAset`.

Types that repeat the claim: `Helpers.userSession` in
`packages/devise/test/trails-app/app/controllers/users-controller.ts`, and
`packages/warden/test/authenticated-data-store.test.ts:31`, which indexes the session directly.

## Acceptance criteria

- Either the scoped session has one shape whichever cookie serializer loaded it, or
  `Warden::Proxy#session` and devise's `userSession` are typed so a plain property read or write
  on the result does not compile.
- A test covers a value written to the scoped session in one request and read in a later one,
  through a Marshal cookie, and fails on the code before the change.
- The types named above follow the chosen shape.
