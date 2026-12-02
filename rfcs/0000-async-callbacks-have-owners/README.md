---
rfc: "0000-async-callbacks-have-owners"
title: "An async callback handed to a void slot has an owner"
status: active
created: 2026-12-01
updated: 2026-12-01
owner: "@deanmarano"
packages:
  - "actioncable"
  - "actionpack"
  - "actionview"
  - "activestorage"
  - "activesupport"
  - "browser-runtime"
  - "net-smtp"
  - "rackup"
  - "ruby-compat"
  - "trailties"
  - "website"
clusters: []
---

<!-- Unnumbered until merge -->

# RFC — An async callback handed to a void slot has an owner

## Summary

RFC 0234 holds every promise-valued expression to an owner, and four lint rules enforce it. None of them sees an async function passed where a void return is expected: an event listener, a Node http handler, an overridden void method, a `forEach` callback. The caller ignores the return value, so the rejection is dropped. `@typescript-eslint/no-misused-promises`'s `checksVoidReturn` is the rule that sees it. This RFC runs that rule over every package, under the same only-shrink mark regime, and burns it down to 0.

## Motivation

`no-misused-promises` is `error` today only over `packages/activemodel/lib`, `packages/activerecord/{lib,test}` and `scripts/` (`eslint.config.mjs` in trails, RFC 0063). Measured 2026-12-01 over `packages/**` with all three checks on: 31 findings. By kind: 22 voidReturnArgument, 6 voidReturnInheritedMethod, 1 voidReturnVariable and 2 spread. By package: actionpack 14, website 5, actioncable 2, activestorage 2, trailties 2, and one each in actionview, activesupport, browser-runtime, net-smtp, rackup and ruby-compat. Lib sites include `action-controller/metal.ts`, `metal/live.ts`, `system-testing/server.ts`, `rackup/lib/server.ts` and `trailties/lib/server/vite-plugin.ts`.

## Design

- Add `no-misused-promises` (all three checks) as `warn` to the RFC 0234 block over `packages/**/*.ts`. The existing `error` block stays.
- `pnpm parity:promises` counts it with a per-package mark, only-shrink with no reseed.
- Each finding converges by RFC 0234's rules: await it, have the callback boundary hand its rejection to a real handler, or run it on a `Thread`. No `eslint-disable`, no receipt.

## Non-goals

- **`return-await: in-try-catch`:** measured in the same run, with zero `requiredPromiseAwait` findings. Its other 591 reports are `return await` style outside a try, which is not a fail path.
- **Lint for non-empty handlers that swallow:** `.catch(e => log(e))` is often a faithful `rescue => e; logger.warn` port. A rule cannot tell it from a bug, so this stays with review.

## Rollout

1. `no-misused-promises-repo-wide`: wire the rule and mark, and converge the findings.

## Verification

`no-misused-promises` marks in `promise-count-mark.json` reach 0 in every package.

## Open questions

None.

## Changelog

- 2026-12-01: initial RFC
