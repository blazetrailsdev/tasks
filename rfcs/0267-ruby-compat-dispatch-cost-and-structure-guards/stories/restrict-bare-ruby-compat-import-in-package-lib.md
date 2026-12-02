---
title: "A lint rule holds packages off the bare ruby-compat specifier, enrolled per package"
status: done
updated: 2026-12-02
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: guards
packages: [scripts]
deps: [no-node-builtins-autofix-imports-by-subpath]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11000
claim: "2026-12-02T02:56:39Z"
assignee: "generated-relation-methods-proxy-miss-cost-is-measured"
blocked-by: null
closed-reason: null
---

## Context

627 files in 42 packages import `from "@blazetrails/ruby-compat"` at run time (solid-queue 80, mail 74, activestorage 54, actioncable 39, activejob 37, actionmailbox 29, thor 27, chronic 26). The eight core packages have none. No rule stops a new one.

`migrate-the-remaining-packages-off-the-ruby-compat-barrel` (RFC 0192, done, trails#10844) lists as its first criterion that `git grep 'from "@blazetrails/ruby-compat"' -- 'packages/*/lib'` returns 0. It does not.

## Acceptance criteria

- [ ] A `no-restricted-imports` row (or a rule beside `ruby-compat-native-required`) reports a runtime import of the bare specifier in `packages/<pkg>/lib`, for an only-grow list of enrolled packages.
- [ ] The eight packages already at zero are enrolled: activerecord, activesupport, activemodel, actionpack, actionview, arel, rack, trailties.
- [ ] `import type` and a `declare module` augmentation are not reported.
- [ ] The rule's enrolled list is the single place a migration story adds its packages; the five `barrel-migration-*` stories in this RFC each enroll theirs.
