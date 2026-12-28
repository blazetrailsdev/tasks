---
title: "generators-write-namespace-directories-in-kebab-case"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:17:47Z"
assignee: "generators-write-namespace-directories-in-kebab-case"
blocked-by: null
closed-reason: null
---

## Context

A namespaced generator writes its file in kebab-case and its directory in snake_case:
`trails g model SomeModule::Account` writes `app/models/some_module/account.ts` and
`app/models/some_module.ts`. File and directory names are kebab-case (CLAUDE.md, "Casing is
translated").

`classPath()` (`packages/trailties/lib/generators/named-base.ts`) holds the underscored parts, as
Rails' `class_path` does (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/named_base.rb`), and
these join it into a path without `dasherize`:

- `packages/trailties/lib/generators/active-record/model/model-generator.ts:55,64`
- the `test-unit` generators for controller, generator, channel, integration, job, mailer, model,
  system and scaffold
- the `trails` generators for helper, job, channel, controller, mailer and generator
- `packages/pundit/lib/generators/{pundit/policy,rspec,test-unit}/policy-generator.ts`

The `tse` controller and mailer generators already dasherize the joined path.

Found while porting `state-machines:audit-trail`, whose test "generator with namespaced model"
(`packages/state-machines-audit-trail/test/audit-trail-generator.test.ts`) expects
`app/models/some_module/account-state-transition.ts` until this lands.

## Acceptance criteria

- [ ] A namespace of two words gives a kebab-case directory from every generator above, and the
      generated imports resolve.
- [ ] The namespace module file is `app/models/some-module.ts`.
- [ ] The audit-trail generator test expects the kebab-case path.
