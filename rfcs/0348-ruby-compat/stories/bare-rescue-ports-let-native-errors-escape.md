---
title: "Bare rescue ports let native JS errors escape in 17 packages"
status: draft
updated: 2026-12-31
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A bare Ruby `rescue` catches every `StandardError`, `TypeError` and
`NoMethodError` included (`vendor/ruby/v3.3.11/error.c:3319` `rb_eStandardError`).
In trails an error that JavaScript itself raises (`TypeError`, a rejected `fetch`)
extends `Error` directly, and the contract in
`packages/ruby-compat/lib/exception.ts:12-14` reads it as a `StandardError`. But
`e instanceof StandardError` is false for it unless it carries an errno `code`
(`packages/ruby-compat/lib/standard-error.ts`). So a site spelled
`if (!(e instanceof StandardError)) throw e` lets it escape where Ruby rescues it.

trails#12092 fixed this in flipper, where `Failsafe` raised instead of failing
safe. These shipped sites on main at the merge of that PR still have it:

- actionpack `lib/action-dispatch/http/cache.ts:162`
- actionview `lib/test-case.ts:552`, `:574`
- activejob `lib/exceptions.ts:229`
- activerecord `lib/migration.ts:1483`, `lib/reflection.ts:442`
- activestorage `lib/active-storage.ts:472`
- builder `lib/xmlbase.ts:141`
- fugit `lib/parse.ts:89`
- nokogiri `lib/html4/encoding-reader.ts:59`
- rack-proxy `lib/http-streaming-response.ts:115`, `:219`, `:226`
- rack-session `lib/cookie.ts:51`
- rake `lib/clean.ts:28`, `lib/cpu-counter.ts:13`, `lib/file-list.ts:829`,
  `lib/packagetask.ts:70`
- ruby-compat `lib/rational.ts:594`
- solid-queue `lib/async-supervisor.ts:87`, `lib/batch-execution.ts:77`,
  `lib/claimed-execution.ts:149`, `:206`, `lib/process.ts:70`,
  `lib/supervisor/maintenance.ts:85`
- state-machines-activerecord `lib/integrations/active-record.ts:481`
- strong-migrations `lib/checks.ts:358`, `lib/migration-context.ts:17`, `:26`, `:35`
- trailties `lib/application/bootstrap.ts:81`
- vite-assets `lib/commands.ts:70`

One example: `ClaimedExecution#finalizing`
(`vendor/solid_queue/v1.7.2/app/models/solid_queue/claimed_execution.rb:111`,
`rescue => error`) wraps any error in a `FinalizationError`. The port lets a
native `TypeError` past unwrapped.

Converged shape, already used in `aasm`, `activejob` and `actionpack`:
`if (e instanceof Exception && !(e instanceof StandardError)) throw e`.

## Acceptance criteria

- [ ] Each site above is read against its Ruby `rescue`. A bare `rescue` or
      `rescue StandardError` takes the converged shape; a site whose Ruby names a
      narrower class is left alone.
- [ ] The sites in a package with a retry, fallback or cleanup arm (activejob,
      solid-queue, rack-proxy) get a test that raises a native `TypeError` and
      fails before the change.
- [ ] A repeat of the search for `!(e instanceof StandardError)` without the
      `Exception` arm finds no bare-`rescue` port under `packages/*/lib`.
