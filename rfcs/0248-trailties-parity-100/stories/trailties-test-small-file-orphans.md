---
title: "trailties: port watcher, help_integration, recommended rails versions and active_storage engine_integration"
status: in-progress
updated: 2026-12-07
rfc: "0248-trailties-parity-100"
cluster: test-ports
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11219
claim: "2026-12-07T01:24:22Z"
assignee: "call-args-naming-trailties-generators-commands"
blocked-by: null
closed-reason: null
---

## Context

These small-file Miss rows on trails main `5bb6d51256` have no open owner:

- `vendor/rails/v8.0.5.2/railties/test/application/watcher_test.rb:16` "watchable_args does NOT include files in autoload path" and `:28`
  "watchable_args does include dirs in autoload path". The file is ✗, and `trailties-test-application-singletons`
  (done) listed it but did not land it.
- `vendor/rails/v8.0.5.2/railties/test/command/help_integration_test.rb:52` "excludes application Rake tasks from command list via --help".
- `vendor/rails/v8.0.5.2/railties/test/generators/generator_test.rb:32` "recommended rails versions": `rails_version_specifier`
  maps to the package.json version specifier under trailties CLAUDE.md "A Gemfile is a package.json".
- `vendor/rails/v8.0.5.2/railties/test/application/active_storage/engine_integration_test.rb` (✗): `:37` mini magick transformer raises at
  boot with unsecurable mini magick, `:47` vips transformer boots with unsecurable mini magick, `:56` image
  magick policy is applied after an initializer replaces mini magick cli env.

**Option to stay unported (engine_integration only).** If `packages/activestorage` does not drive
MiniMagick / ImageMagick (see root CLAUDE.md "A variant's method names are camelCase
(`ImageProcessingTransformer`)"), get an operator ruling and park the three tests `PERMANENT-SKIP:`
under a section that names it. Do not port a MiniMagick shim only to satisfy the tests.

## Acceptance criteria

- [ ] Every listed test is matched, or (engine_integration only, after an operator ruling) parked `PERMANENT-SKIP:` naming a CLAUDE.md section.
- [ ] Lib fixes land in the same PR.
