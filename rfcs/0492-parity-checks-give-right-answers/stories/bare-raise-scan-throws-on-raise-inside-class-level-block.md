---
title: "Bare-raise scan throws on a raise inside a class-level block (json/encoding.rb:175)"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: local-tooling
packages: ["parity", "scripts"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12214
claim: "2027-01-02T11:52:02Z"
assignee: "bare-raise-scan-throws-on-raise-inside-class-level-block"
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
- [ ] The raise at `json/encoding.rb:175` is recorded under an owner the rule can use, not skipped silently.
- [ ] It is known why CI's lint passes where a checkout with `vendor/` fails, and both run the same scan.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`scripts/build-rails-error-manifest.ts` throws at line 142 on `json/encoding.rb`, so `pnpm lint` stops in its `prelint` step. `rails-error-manifest-class-level-block-raise` and `rails-error-manifest-rejects-the-bare-raise-in-json-encoding` in 0332-parity report the same fault. Both were closed as duplicates of this story on this date, and their criteria that it lacked are here.
