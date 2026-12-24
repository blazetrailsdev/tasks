---
title: "Scoped call-args gate reds mail's logger-delivery deliver! where the unscoped gate is green"
status: closed
updated: 2026-12-24
rfc: "0127-fidelity-tooling-signals-and-hygiene"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Premise gone, checked on trails main (2198674e0d): a scoped run of mail passes every gate on `main` at 2198674e0d, where this story reports it red"
---

## Context

`pnpm parity:changed`, when a PR touches `packages/mail`, fails its scoped `call-args` step with one new row:

```text
+ mail  network/delivery-methods/logger-delivery.ts  deliver!  log(ref:severity)  (mail/network/delivery-methods/logger-delivery.json)
```

The unscoped `pnpm parity:api:calls:args` is green on the same tree (seen on trails#11291 at its merge-base, 13c683be54, with no change to the file; it was last touched by trails#11013).

- Ruby: `logger.log(severity) { Mail::SmtpEnvelope.new(mail).message }` (`vendor/mail/2.8.1/lib/mail/network/delivery_methods/logger_delivery.rb`, `deliver!`).
- TS: `this.logger.log(this.severity, null, null, () => new SmtpEnvelope(mail).message)` (`packages/mail/lib/network/delivery-methods/logger-delivery.ts:22`). `Logger#log(severity, message = nil, progname = nil, &block)` takes its block as the trailing parameter, so the two `null`s are the skipped optionals.

The unscoped run resolves `Logger#log`'s signature from ruby-compat and drops the padding before comparing (`calleeSigs`, `packages/parity/lib/api-compare/call-args.ts:923`). The run scoped to mail evidently does not have that callee signature, so the padded call reads as a different argument list. Same class of disagreement as `scoped-call-args-disagrees-with-unscoped-on-actiontext-render`.

## Acceptance criteria

- The scoped `call-args` step (`parity changed`, package `mail`) and the unscoped `pnpm parity:api:calls:args` give the same verdict for `logger-delivery.ts#deliverBang`.
- The fix is in how the scoped run resolves a callee signature that lives in another package (`ruby-compat`'s `Logger#log`), not a baseline row or a `@missingRailsArgs` tag on the mail call site.
- A unit test in `packages/parity/test/api-compare/` pins a block-after-optionals call whose callee is declared in another package.
