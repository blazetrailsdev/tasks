---
title: "devise-gallery: list the unlocks controller on the two-factor page"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#11956
claim: "2026-12-27T19:38:39Z"
assignee: "two-factor-page-lists-the-unlocks-controller"
blocked-by: null
closed-reason: null
---

## Context

Found in the last review of trails#11937, which was not worth another CI run for it.

`config/initializers/devise.ts` in `examples/devise-gallery` sets `securityQuestionForUnlock`, which adds a security-answer check and a captcha check to `Devise::UnlocksController` for every account type (`packages/devise-security/lib/patches.ts`). `TwoFactorUser` has no security answer, so `config/routes.ts` sends its unlocks to `users/unlocks`, whose controller (`app/controllers/users/unlocks-controller.ts`) leaves both checks out.

The two-factor page's "Files to read" list (`app/views/two-factor/show.html.tse:108-114`) does not name that controller. Someone who copies the page's files with that setting on would not see why an unlock still works. The gallery has no Rails counterpart, so this is not a deviation.

## Acceptance criteria

- [ ] The two-factor page's "Files to read" list links to `app/controllers/users/unlocks-controller.ts`.
- [ ] That controller's JSDoc names the account types that use it.
