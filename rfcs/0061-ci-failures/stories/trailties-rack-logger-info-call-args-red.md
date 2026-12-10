---
title: "trailties-rack-logger-info-call-args-red"
status: draft
updated: 2026-12-10
rfc: "0061-ci-failures"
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

Rails passes only a block; the port passes a positional `null` ahead of it,
so the argument list differs. The row is not in
`packages/trailties/parity/call-mismatches-exclude/rack/logger.json`. Why
main does not report it is unexplained: most likely the scoped gate runs
trailties only when a PR changes trailties, so the row is latent on main.

## Acceptance criteria

- [ ] `callApp` calls `info` the way Rails does: the message block only, using
      the settled block idiom for `Logger#info`, with no positional `null`.
      No baseline row is added.
- [ ] `pnpm parity:api:calls:args` passes for trailties.
- [ ] Why main's CI did not report the row is identified, and fixed if a gate
      skips a package it should check.
