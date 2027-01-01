---
title: "I18n.withLocale keeps an async block's locale to itself"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: process-lifecycle
packages: ["i18n", "devise", "activejob"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
blocked-by: null
closed-reason: null
---

## Context

`packages/i18n/lib/i18n.ts` `withLocale` sets `config().locale`, runs the block and restores the old
locale (`vendor/i18n`'s `lib/i18n.rb:347-359`). `config()` is a variable of the current thread, so in
Ruby two requests cannot interleave. One trails `Thread` holds many in-flight promises: when the
block is async, a sibling request reads the wrong locale after an `await`, and two overlapping blocks
can restore each other's locale and leave it set for good.

`packages/devise/lib/failure-app.ts:71` and `packages/activejob/lib/execution-state.ts:12` pass an
async block. `Rack::Locale` (`packages/rack-contrib/lib/contrib/locale.ts`, trails#11844) had the same
race and now runs in `Thread.forkVariable(":i18n_config", block)`.

## Acceptance criteria

- `withLocale` with an async block runs in its own copy of the `:i18n_config` thread variable.
- A `.trails.test.ts` test overlaps two async `withLocale` blocks, and each reads its own locale after
  an `await`; the outer locale is unchanged afterwards. The test fails on the current code.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran with two overlapping blocks, `fr` for 10 ms and `de` for 30 ms, over a default of `en`. The `fr` block read `de`, the `de` block read `en`, and the locale afterwards was `fr`. So one overlap leaves the process in the wrong locale until something sets it again.
