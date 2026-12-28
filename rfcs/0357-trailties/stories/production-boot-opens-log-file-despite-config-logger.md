---
title: "A production boot opens log/production.log even when config.logger is set"
status: closed
updated: 2026-12-28
rfc: "0357-trailties"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at 1ed6a286ce, 2026-12-27): ran a generated app in production, whose config sets config.logger: no log/production.log is created. Built examples/cloudflare-worker and booted it in wrangler dev: no log-file warning. Leftover: no test pins it, and examples/cloudflare-worker/README.md:63 still describes it."
---

## Context

`examples/cloudflare-worker/config/environments/production.ts` sets `config.logger` to a
`TaggedLogging` over stdout, yet every Worker boot prints "Unable to access log file. Please ensure that
/bundle/log/production.log exists and is writable" from Ruby-compat's `LogDevice`. Rails'
`initialize_logger` (`vendor/rails/v8.0.2/railties/lib/rails/application/bootstrap.rb:33-58`) builds the
file logger only under `Rails.logger ||= config.logger || begin … end`. Find which trails path opens the
file first.

## Acceptance criteria

- [ ] With `config.logger` set in an environment file, no boot opens `log/<env>.log`, as in Rails.
- [ ] A trailties test pins it.
