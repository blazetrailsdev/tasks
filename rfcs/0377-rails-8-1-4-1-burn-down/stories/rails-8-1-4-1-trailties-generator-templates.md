---
title: "rails-8-1-4-1-trailties-generator-templates"
status: ready
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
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

Follow-up to `rails-8-1-4-1-trailties-generators` (trails#11499). That PR
synced the v8.1.4.1 generator bodies and most templates. These items stay
open because each needs runtime work outside the generator templates:

- `packages/trailties/lib/test-unit/runner.ts`'s `run` shells out to vitest
  rather than porting
  `vendor/rails/v8.1.4.1/railties/lib/rails/test_unit/runner.rb`'s `run`.
- `WEB_CONCURRENCY: auto`
  (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/config/deploy.yml.tt`,
  and the `auto` note in `config/puma.rb.tt:9-12`): `packages/rackup/lib/dsl.ts:55`
  reads the variable with `Integer()`, so `auto` raises. The trails templates
  keep `2` and the old puma comment until rackup accepts `auto`.
- The generated `system-test` CI job
  (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/github/ci.yml.tt:160-230`)
  cannot run a system test. Playwright is only an optional peer dependency of
  `@blazetrails/actionpack`
  (`packages/actionpack/lib/action-dispatch/system-testing/driver.ts:25-30`),
  the generated `package.json` does not depend on it, and no step installs a
  browser. Rails relies on the Chrome preinstalled on `ubuntu-latest`.
- The `content_security_policy_nonce_auto` comment
  (`config/initializers/content_security_policy.rb.tt:23-26`) has no slot in
  trails' `content-security-policy.ts.tt`, which is an `export default` object,
  and trails has no `contentSecurityPolicyNonceAuto` config.

## Acceptance criteria

- Converge `runner.ts`'s `run` on `runner.rb`, or file why it cannot be.
- rackup accepts `WEB_CONCURRENCY=auto`; deploy.yml.tt and puma.ts.tt then match 8.1.
- A generated app's `system-test` job runs a system test green.
- The CSP nonce-auto option is ported and its template comment added, or
  recorded as not ported, with the reason.
