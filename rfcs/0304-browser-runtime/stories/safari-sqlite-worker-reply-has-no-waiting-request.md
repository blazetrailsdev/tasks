---
title: "safari-sqlite-worker-reply-has-no-waiting-request"
status: draft
updated: 2027-01-02
rfc: "0304-browser-runtime"
cluster: null
packages: []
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

Found while checking passkeys for `playground-passkeys-checked-in-safari` (RFC 0424). On the live playground (v0.1.0-alpha0.23,
the Devise gallery) in Safari 27.2 (22625.2.8.11.9) on macOS, the playground's console fills with
`TypeError: undefined is not an object (evaluating '[s,c]')`, many times during the boot and about 6 to 12 times around each
query. The app still works: queries return rows, and sign-up, passkeys and sign-in succeed.

In the live build, `[s,c]` is `const [resolve, reject] = answers.get(id)!` in `connect`
(`packages/browser-runtime/lib/expo-sqlite-opfs.ts:28`): the worker's `onmessage` ran for a message whose `id` has no waiting
request. What that message holds is not known.

Ruled out or not reproduced:

- Chromium 161 shows no such error on the same build.
- Playwright's Linux WebKit 27.2, with a persistent profile so the worker and OPFS are used, shows none: 136 requests, 135
  replies, one each, when it was read.
- The built worker chunk imports its entry back (`sqlite-worker-*.js` imports `sqlite-worker-entry-*.js`), so Safari
  evaluating the entry twice was suspected. In the same Safari, a worker started by hand from the top page's console gave
  one reply to one request, which speaks against it. That worker was not started in the runtime iframe and opened no
  database.

## Acceptance criteria

- [ ] The message that reaches `onmessage` with no waiting request is identified in Safari on macOS, from the runtime iframe:
      its data, and whether its `id` was already answered.
- [ ] Whether any statement runs more than once in Safari is known, for example by counting the rows one `INSERT` adds to a
      table with no unique index.
- [ ] The cause is fixed, not hidden by ignoring unknown ids, and the console shows no such error through a boot and a sign-up.
