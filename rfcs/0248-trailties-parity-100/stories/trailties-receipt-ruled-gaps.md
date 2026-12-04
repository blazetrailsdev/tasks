---
title: "trailties: receipt the 2026-12-04 rulings (version managers, Regexp.timeout, rake test, web-console)"
status: in-progress
updated: 2026-12-04
rfc: "0248-trailties-parity-100"
cluster: receipts
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11119
claim: "2026-12-04T21:56:47Z"
assignee: "mount-warden-manager-in-trails-middleware"
blocked-by: null
closed-reason: null
---

## Context

Operator rulings on 2026-12-04, from the RFC 0248 parity review. trails main
`5bb6d51256` had 276 test Miss. These 20 are not ported, and each gets a
`PERMANENT-SKIP:` line that names its section. Land the CLAUDE.md sections in the same PR.

1. **Ruby version managers are not ported** (new section in `packages/trailties/CLAUDE.md`).
   `vendor/rails/v8.0.5.2/railties/test/generators/generator_test.rb` reads rbenv/rvm env vars and `RUBY_ENGINE`/`RUBY_PATCHLEVEL`,
   which have no Node source. The `.ruby-version` → `.node-version` row of "A Gemfile is a
   package.json" already covers the generated file. Tests: `:47` rbenv env var, `:56` rvm env var,
   `:67` mri ruby, `:83` mri ruby prerelease, `:98` non mri ruby.
   (`:27` construction and `:32` recommended rails versions are ports, not receipts.)
2. **`Regexp.timeout`** (add a bullet to root CLAUDE.md "Runtime facts Node does not expose"):
   V8 has no regex match timeout. `vendor/rails/v8.0.5.2/railties/test/application/configuration_test.rb:4967` "Regexp.timeout is
   set to 1s by default" and `:4972` "Regexp.timeout can be configured".
3. **Tests run through package.json scripts, not `bin/rake test`** (new section in
   `packages/trailties/CLAUDE.md`). A generated trails app runs tests with `bin/trails test` and
   its package.json scripts. It has no `bin/rake` and no `test` rake task, so a test of the rake
   front-end is not ported. From `vendor/rails/v8.0.5.2/railties/test/application/test_runner_test.rb`: `:1000` pass TEST env on rake test,
   `:1012` pass rake options, `:1035` rake passes TESTOPTS to minitest, `:1076` rake passes multiple
   TESTOPTS, `:1083` rake runs multiple test tasks, `:1091` rake db and test tasks parses args
   correctly, `:1098` rake runs tests before other tasks when specified, `:1108` rake exits on
   failure, `:1228` system tests are not run through rake test, `:1243` system tests are run through
   rake test when given in TEST, `:1273` can exclude files … via rake task by setting DEFAULT TEST EXCLUDE.
4. **web-console** is already ruled. Cite the "web-console is a separate RFC" bullet of
   "A Gemfile is a package.json": `vendor/rails/v8.0.5.2/railties/test/generators/app_generator_test.rb` `test_web_console` (`:789`) and
   `test_skip_dev_gems` (`:1032`).

## Acceptance criteria

- [ ] The two new trailties CLAUDE.md sections and the root "Runtime facts" bullet land, each
      dated and marked "ruled by the operator on 2026-12-04".
- [ ] All 20 tests are present as `it.skip` under their Rails names in the convention TS files,
      each with a `PERMANENT-SKIP:` line that names its section.
- [ ] `pnpm parity:test -- --package trailties` shows none of the 20 as Miss.
