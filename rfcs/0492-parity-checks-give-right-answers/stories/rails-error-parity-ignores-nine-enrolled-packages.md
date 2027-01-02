---
title: "rails-error-parity silently ignores nine packages eslint.config enrolls"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`eslint.config.mjs:669-698` enables `blazetrails/rails-error-parity` at `error` for 22 package globs, but the rule keeps a second, hand-written package list: the regex in `repoRel` (`packages/parity/eslint/rails-error-parity.mjs:88`). A file whose package is missing from that regex makes `create` return `{}`, so the rule is registered, runs, and can never report.

Nine enrolled packages are missing from it: `thor`, `rack-cors`, `rack-protection`, `rack-attack`, `rack-contrib`, `rack-timeout`, `rack-proxy`, `redis` and `redis-client`. `scripts/build-rails-error-manifest.ts` scans all nine and `rails-error-classes.json` holds bare-raise rows for `thor`, `rack-cors`, `rack-attack`, `rack-contrib`, `redis` and `redis-client`, which nothing enforces. The regex also takes only `src|lib`, so the `test` halves of the `packages/thor/{lib,test}` and `packages/globalid/{lib,test}` globs are no-ops.

Found after trails#12214. With the nine added to the regex, the rule gives one report over their `lib` trees:

- `packages/thor/lib/shell/basic.ts:181` throws `new SystemExit(0)` where `vendor/thor/v1.5.0/lib/thor/shell/basic.rb:229` is a bare `raise SystemExit`. Ruby's `SystemExit#initialize` defaults the status to success; the ruby-compat constructor (`packages/ruby-compat/lib/process-adapter.ts:774`) makes `status` required, which forces the argument. Converged shape: `status` defaults to `0` and the port throws `new SystemExit()`.

## Acceptance criteria

- [ ] `rails-error-parity` reports in every package `eslint.config.mjs` enrolls, with the package list stated once, or a test that fails when a glob names a package the rule ignores.
- [ ] The `test` globs for `thor` and `globalid` either take effect or are removed.
- [ ] `SystemExit`'s status defaults as Ruby's does, and `thor/lib/shell/basic.ts` throws it bare, as `basic.rb:229` does.
- [ ] A rule test shows an invented message reported in one of the nine packages.
