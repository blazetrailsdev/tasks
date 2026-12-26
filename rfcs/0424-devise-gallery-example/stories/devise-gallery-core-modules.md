---
title: "devise-gallery: the classic account, with every Devise module"
status: in-progress
updated: 2026-12-26
rfc: "0424-devise-gallery-example"
cluster: gallery
packages: ["devise"]
deps: ["devise-gallery-loads-every-plugin"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11871
claim: "2026-12-26T00:44:32Z"
assignee: "devise-gallery-core-modules"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 2 and 3.
`devise-gallery-loads-every-plugin` adds `User` with three modules. This adds the rest;
`omniauthable` is added by `devise-gallery-omniauth-developer`. `examples/twitter-clone`
has working views, a migration and tests for the same modules.

The timeout hook is `packages/devise/lib/hooks/timeoutable.ts`: it writes
`last_request_at` before the action runs, and skips a remembered session.

## Acceptance criteria

- [ ] Sign-up, confirmation, sign-in, password reset, email change, password change, lock,
      unlock by email, and account deletion all work from the page.
- [ ] Each message opens through letter_opener, and following its link finishes the flow.
- [ ] `sendEmailChangedNotification`, `sendPasswordChangeNotification` and `reconfirmable`
      are on, so those messages appear.
- [ ] "Pretend I was idle" makes the next click report a timed-out session. The page
      explains that a remembered session does not time out.
- [ ] "Let the lock run out" lets a locked account sign in without the email. It works
      while signed out, for the account just locked, and for no other.
- [ ] The page shows the `trackable` columns for the signed-in account.
- [ ] Demo actions live in `app/controllers/demo/`, accept only POST, and change only the
      visitor's own account. Their routes are not drawn in production, and a test covers
      that.
- [ ] An integration test covers each flow by reading the message letter_opener wrote and
      following its link.
