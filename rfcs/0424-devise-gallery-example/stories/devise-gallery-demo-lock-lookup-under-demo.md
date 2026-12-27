---
title: "devise-gallery: keep the demo lock lookup under app/controllers/demo"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11916
claim: "2026-12-27T01:38:27Z"
assignee: "devise-gallery-demo-lock-lookup-under-demo"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11871. RFC 0424 § 3 says the demo buttons "live in
`app/controllers/demo/`, apart from the code worth copying". The buttons' actions do, but the
lookup behind "Let the lock run out" does not:

- `examples/devise-gallery/app/controllers/application-controller.ts:21-27`: `lockedOutUser()`
  reads `locked_out_user` (`{ id, locked_at }`) from the session and finds the account that
  this visitor locked.
- `examples/devise-gallery/app/controllers/classic-account-controller.ts:14`: `show` calls it on
  every request, in production too, to decide whether the page offers the button.
- `examples/devise-gallery/app/controllers/demo/expired-locks-controller.ts:7`: the button's
  action, the other caller.

Both files are among those a reader would copy. In production the session key is never set
(`config/initializers/demo.ts` adds its hook only outside production), so the call finds nothing.
This is about where the code sits, not a fault in behavior.

This is example-app code with no Rails or Devise counterpart, so it is not a deviation.

## Acceptance criteria

- `lockedOutUser` lives in a module under `app/controllers/demo/`, and `ApplicationController`
  no longer has it.
- `ClassicAccountController` holds no demo lookup that runs in production.
- The page still offers "Let the lock run out" only to the visitor who locked the account, and
  only while that same lock holds. The existing tests in
  `test/integration/classic-account.test.ts` pass with their assertions unchanged.
- The README's file table still says where the demo code is.
