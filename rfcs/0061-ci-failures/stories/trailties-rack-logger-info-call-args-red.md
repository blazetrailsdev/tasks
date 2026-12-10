---
title: "trailties-rack-logger-info-call-args-red"
status: in-progress
updated: 2026-12-10
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11317
claim: "2026-12-10T21:58:29Z"
assignee: "trailties-rack-logger-info-call-args-red"
blocked-by: null
closed-reason: null
---

## Context

The Rails API/Test Comparison (scoped) job reds every PR that touches
`trailties` on one call-args row, while main's own CI stays green:

```text
call-args ratchet: 1 NEW call-argument mismatch(es).
  + trailties  rack/logger.ts  call_app  info()  (trailties/rack/logger.json)
```

Seen three times on trails#11317 (a docs and skip-comment PR that does not
touch the file), across two rebases onto green main: runs 48447189143,
48560071059, 48616216708.

Rails, `vendor/rails/v8.1.4.1/railties/lib/rails/rack/logger.rb:41`:

```ruby
logger.info { started_request_message(request) }
```

trails, `packages/trailties/lib/rack/logger.ts` (`callApp`):

```ts
this.logger!.info(null, () => this.startedRequestMessage(request));
```

Cause: `stripBlockTailPadding` (`packages/parity/lib/api-compare/call-args.ts`)
drops the `null` only when the callee's TS signature shows that position is
optional. `Logger#info` lives in ruby-compat, and a scoped run's
`extract-ts-api.ts --package trailties` extracted trailties alone, so
`compare.ts`'s dependency pool (`ts.packages[depKey]`) had no ruby-compat
signatures and the padding read as an argument. The call itself is the
sanctioned shape. Reproduced locally only with a cold `ts-api-cache`; a warm
cache holding every package hides it.

## Acceptance criteria

- [ ] A scoped TS extraction carries its package's `@blazetrails/*`
      dependencies' signatures, under `depPackages` so the gates that read
      `packages` stay scoped, and `compare.ts`'s dependency pool reads them.
- [ ] `bash scripts/ci/scoped-comparison.sh trailties` passes from a cold
      `ts-api-cache`, with `rack/logger.ts` unchanged and no baseline row added.
