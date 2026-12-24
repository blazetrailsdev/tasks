---
title: "trailmap: production log lines carry the request id, as the Rails twin's do"
status: draft
updated: 2026-12-24
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

In production the Rails twin tags every log line with the request id (`rails/config/environments/production.rb:40-41`, `config.log_tags = [ :request_id ]` and a `TaggedLogging` logger). The trails app does not: `config/environments/production.ts:25` says `logTags` and the `TaggedLogging` logger are not adopted, and `config/application.ts:54` sets a plain `new Logger(stdout)`. `rails/DEVIATIONS.md`, "Production request lines", records the difference.

trailmap#70 left the setting out. Since trailmap#290 a request is one lograge line, and an exception's message and backtrace are separate lines. Without the id, nothing ties an exception to its request when requests overlap.

trails supports it: `packages/trailties/lib/application/configuration.ts:102` declares `logTags`, `packages/trailties/lib/application/default-middleware-stack.ts:118` passes it to the logger middleware, and `trails new` writes `this.config.logTags = [":requestId"]` (`packages/trailties/lib/generators/trails/app/templates/config/environments/production.ts.tt:52`).

## Acceptance criteria

- [ ] In production the trails app prefixes the lograge line, and an exception's lines, with the request id, as the twin does.
- [ ] `scripts/smoke-boot.sh` asserts the prefix on the lograge line and on the routing error, and still counts exactly one line per request.
- [ ] The "not adopted" comment in `config/environments/production.ts` and the request-id sentence in `rails/DEVIATIONS.md` are gone.
- [ ] If tagging fails in trails, the defect is filed and fixed there, not worked around here.
