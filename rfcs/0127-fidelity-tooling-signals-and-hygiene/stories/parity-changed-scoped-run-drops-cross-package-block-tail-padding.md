---
title: "parity:changed reds actionmailer and mail on block-tail padding the unscoped gate strips"
status: closed
updated: 2026-12-24
rfc: "0127-fidelity-tooling-signals-and-hygiene"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Premise gone, checked on trails main (2198674e0d): a scoped run of actionmailer, and of mail, passes every gate on `main` at 2198674e0d, where this story reports it red"
---

## Context

`pnpm parity:changed` (`scripts/parity/changed.ts` → `scripts/ci/scoped-comparison.sh <pkg>`) reds on four call-argument rows whenever actionmailer or mail has a changed file, while the unscoped `pnpm parity:api:calls:args` is green on the same tree. Seen on trails#11013 (an import-only change):

```text
+ actionmailer  log-subscriber.ts  deliver  debug()
+ actionmailer  log-subscriber.ts  deliver  info()
+ actionmailer  log-subscriber.ts  process  debug()
+ mail  network/delivery-methods/logger-delivery.ts  deliver!  log(ref:severity)
```

Each row is `rubyArgs: []` against `tsArgs: ["nil"]`: the `null` TS writes in the skipped `progname` slot to reach the block.

- `packages/actionmailer/lib/log-subscriber.ts:12,26,30`: `this.info(null, () => …)` / `this.debug(null, () => …)` for Rails' `info { … }` / `debug { … }` (`vendor/rails/v8.0.5.2/actionmailer/lib/action_mailer/log_subscriber.rb`).
- `packages/mail/lib/network/delivery-methods/logger-delivery.ts:22`: `this.logger.log(this.severity, null, null, () => …)` for `logger.log(severity) { … }` (`vendor/mail/2.8.1/lib/mail/network/delivery_methods/logger_delivery.rb`).

`stripBlockTailPadding` (`scripts/api-compare/call-args.ts:809`) drops that padding only when `padsDefaultedParams` can read a TS signature of the callee, and "an unresolved callee (no signature in the package) answers no". The callees are `ActiveSupport::LogSubscriber#info` / `#debug` (`packages/activesupport/lib/log-subscriber.ts:186-191`) and ruby-compat's `Logger#log`. The dependency-package fallback added by `call-args-padding-resolves-a-cross-package-callee-signature` (trails#8873) works in an unscoped run. The likely cause, not proven, is that `extract-ts-api.ts --package <pkg>` writes only that package's declarations, so the fallback has nothing to read in a scoped run.

CI does not hit this: `rails-comparison-scoped` runs only for thor-only or actioncable-only PRs (`.github/workflows/ci.yml:2889-2895`). The cost is local: CLAUDE.md names `parity:changed` as the one-command pre-PR check, and it fails for these two packages on a clean change.

Writing `undefined` in place of `null` at the four sites does not clear the rows.

## Acceptance criteria

- [ ] `pnpm parity:changed` on a branch that touches only `packages/actionmailer/lib` or `packages/mail/lib` reports no call-argument row that the unscoped `pnpm parity:api:calls:args` does not report.
- [ ] The cause is confirmed first: either the scoped extract lacks dependency signatures, or something else. The fix is in the comparer or the scoped script, not a baseline row and not a `@missingRailsArgs` tag on the four sites.
- [ ] A test in `scripts/api-compare/call-args.test.ts` or `scripts/parity/changed.test.ts` pins a scoped run whose padded callee is declared in a dependency package.
