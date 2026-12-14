---
title: "Bare-raise scan throws on a raise inside a class-level block (json/encoding.rb:175)"
status: draft
updated: 2026-12-10
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["parity"]
deps: []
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

`pnpm lint`'s pre-step runs `scripts/build-rails-error-manifest.ts`, which throws at line 138:

    vendor/rails/v8.1.4.1/activesupport/lib/active_support/json/encoding.rb: bare raise of SystemStackError outside any method

The raise at `encoding.rb:175` (`raise SystemStackError if count == 0`) sits inside a block body (the `next`-using block around `:160-180`) and not at class level. `scanPackageBareRaises` treats a raise in a block assigned outside a `def` as class-level and aborts, so `pnpm lint` cannot run locally (seen on trails#11318).

## Acceptance criteria

- [ ] The scan attributes a raise inside a block/proc/lambda body to the enclosing constant or method, or classifies it without throwing.
- [ ] `pnpm lint` runs past the pre-step on main with `vendor/rails/v8.1.4.1`.
- [ ] A scanner test covers a raise inside a class-level block.
