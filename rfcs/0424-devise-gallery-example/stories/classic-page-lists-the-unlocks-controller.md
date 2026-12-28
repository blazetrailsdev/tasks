---
title: "classic-page-lists-the-unlocks-controller"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11968
claim: "2026-12-27T23:38:33Z"
assignee: "classic-page-lists-the-unlocks-controller"
blocked-by: null
closed-reason: null
---

# devise-gallery: list the unlocks controller on the classic account page

## Context

Found while working on trails#11956, which adds the same link to the two-factor page.

`config/initializers/devise.ts` in `examples/devise-gallery` sets `securityQuestionForUnlock`, which adds a security-answer check and a captcha check to `Devise::UnlocksController` for every account type (`packages/devise-security/lib/patches.ts`). `User` has no security answer, so `config/routes.ts:6-8` sends its unlocks to `users/unlocks`, whose controller (`app/controllers/users/unlocks-controller.ts`) leaves both checks out.

The classic account page's "Files to read" list (`app/views/classic-account/show.html.tse:94-101`) does not name that controller. The gallery has no Rails counterpart, so this is not a deviation.

## Acceptance criteria

- [ ] The classic account page's "Files to read" list links to `app/controllers/users/unlocks-controller.ts`.
