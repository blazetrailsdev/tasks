---
title: "parity: align b(x) with a chained String#b receiver and drop its receipts"
status: draft
updated: 2026-12-24
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: ["casecmp-is-receiver-first-in-call-args"]
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The call-args gate cannot align ruby-compat's `b(x)` with Ruby's `String#b` when the Ruby receiver is a chained call (`value.to_s.b`, `vendor/redis/v6.1.1/lib/redis/xxh3.rb:116`; `vendor/rack-test/v2.2.0/lib/rack/test/utils.rb`). It counts the receiver as an extra argument. A plain local receiver (`channel.b`) already aligns.

`receiverIsFirstArg` in `packages/parity/lib/api-compare/call-args.ts` strips a chained receiver only for names in `RECEIVER_AS_FIRST_ARG` or `RECEIVER_KEYED_RUBY_COMPAT_EXPORTS` (`packages/parity/lib/ruby-compat.ts:136`), and `String#b` is in neither. So these faithful calls carry a `@missingRailsArgs b — PERMANENT` receipt for a tool gap, not a language limit:

- `packages/redis/lib/xxh3.ts` (`hexdigest`)
- `packages/rack-test/lib/utils.ts:139` (`buildFilePart`)
- `packages/activesupport/lib/cache/coder.ts:127`
- `packages/solid-cache/lib/store/api.ts:195`

## Acceptance criteria

- [ ] The gate aligns `b(x)` with a chained-receiver `String#b`, credited by the ruby-compat callee and not by the bare name `b`, with a comparer test for the match and for a real extra argument still failing.
- [ ] Every `@missingRailsArgs b` receipt the change makes stale is deleted; any that remains is there for another reason, which is read against its Ruby source.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

Four `@missingRailsArgs b` receipts are still in the tree. This story edits the same alignment code as `casecmp-is-receiver-first-in-call-args`, so it comes after it.

Left out of the RFC "Parity checks give right answers" to make room for stories that active RFCs wait for.
