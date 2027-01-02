---
title: "ruby-compat: SystemExit extends Exception, so a bare rescue lets it through"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: process-and-network
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

Ruby: `vendor/ruby/v3.3.11/error.c:3312` defines `SystemExit < Exception`, so a
bare `rescue` (`rescue StandardError`) never catches an `exit`.

trails: `packages/ruby-compat/lib/process-adapter.ts:758` declares
`class SystemExit extends Error`. The contract in
`packages/ruby-compat/lib/exception.ts:12-14` reads a class that extends `Error`
directly as a `StandardError`. So every port of a bare `rescue` in the settled
spelling, `if (e instanceof Exception && !(e instanceof StandardError)) throw e`
(for example `packages/actionpack/lib/action-dispatch/http/parameters.ts:159` and
`packages/flipper/lib/adapters/sync/synchronizer.ts`), swallows the `SystemExit`
that `abort` (`process-adapter.ts`, same file) throws. Ruby lets it through.

`Interrupt` and `SignalException` already descend from `Exception`, and
`process-adapter.ts` already imports them, so `Exception` adds no new cycle.

Converged shape: `class SystemExit extends Exception`. Found in trails#12092.

## Acceptance criteria

- [ ] `SystemExit` extends ruby-compat's `Exception`, as `error.c:3312` has it.
- [ ] `new SystemExit(1) instanceof StandardError` is false, and a test shows a
      bare-`rescue` port lets the `SystemExit` thrown by `abort` through. The test
      fails before the change.
- [ ] `status`, `message` and `name` read as they do now, and callers that catch
      `SystemExit` still do.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`new SystemExit(1) instanceof Exception` is false, and so is `instanceof StandardError`. The ported form of a bare `rescue` rethrows only an `Exception` that is not a `StandardError`, so it still swallows the exit.
