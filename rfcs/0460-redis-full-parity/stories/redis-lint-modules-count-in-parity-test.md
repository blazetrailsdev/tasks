---
title: "parity:test counts the tests of redis's Lint modules"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-tooling
packages: ["parity", "redis"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11944
claim: "2026-12-27T17:49:01Z"
assignee: "complete-as-much-rfc-0460-as-you-can-in-34d2"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package redis` reports 645/786. The 786 leaves out every test that lives in a
`Lint::*` module (`vendor/redis/v6.1.1/test/lint/*.rb`), because the Ruby extractor only expands an included module it
has been told about. Minitest runs those tests once in each including class: 1,396 more test slots,
of which 255 are already ported in `packages/redis/test/lint/*.ts` and 1,141 are not. Without this
story redis can read 100% with no test of a hash, list, set, sorted set, string or stream command.

Three things stop the extractor following them:

- `REQUIRED_TEST_MODULES` (`packages/parity/lib/test-compare/extract-ruby-tests.rb:663`) is keyed by a
  bare module name. These are namespaced (`include Lint::Hashes`).
- It resolves the file through `require_relative`. `test/helper.rb:45` loads these with
  `Dir["lint/**/*.rb"]`, so no test file names the path.
- Its TypeScript twin, `REQUIRED_TEST_MODULES` in
  `packages/app-parity/lib/test-compare/extract-ts-core.ts:126`, maps a function name to one file.
  The redis functions have short names (`Arrays`, `Bless`, `Himport`), so check that a function of
  the same name in another package is not credited.

## Acceptance criteria

- [ ] All 16 modules in `test/lint/` are enrolled, and each test counts once per including class on both sides.
- [ ] A test the including class overrides counts once, not twice: Ruby's 8 `Distributed` overrides in `commands_on_sets_test.rb` and the TS `overriddenTests` parameter are the cases to cover.
- [ ] The seven ported modules (arrays, authentication, bless, blocking_commands, himport, hyper_log_log, value_types) read as fully ported, with no `Extra` and no `Desc` rows.
- [ ] `pnpm parity:test --package redis` reports a total of 2,182 (786 + 1,396). A different figure is explained in the PR.
- [ ] `packages/redis/parity/parity-ratchet.json` records the resulting `testMissing` and `apiMissing`, so neither can rise while this RFC is open.
- [ ] No other package's count changes.
