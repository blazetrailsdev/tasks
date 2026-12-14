---
title: "backtrace-cleaner-gem-filter-matches-no-node-modules-frame"
status: draft
updated: 2026-12-14
rfc: "0299-activesupport"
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

`BacktraceCleaner#add_gem_filter` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/backtrace_cleaner.rb`, `add_gem_filter` / `add_gem_silencer`) rewrites an installed gem's frame to `name (version) path`, and `FORMATTED_GEMS_PATTERN` then silences it.

`packages/activesupport/lib/backtrace-cleaner.ts` `addGemFilter` ports the regexp literally: `^(<Gem.path>)/(bundler/)?gems/([^/]+)-([\w.]+)/(.*)`. `Gem.path` is `<cwd>/node_modules` (`packages/ruby-compat/lib/gem.ts`), and no npm package is installed under `gems/<name>-<version>/`, so no `node_modules` frame is ever filtered or silenced by default. pnpm installs at `node_modules/.pnpm/<name>@<version>.../node_modules/<name>/`, where the name and version can be read from the path. npm's flat layout, `node_modules/<name>/`, has no version in the path, so the formatted line needs a decision there.

`BacktraceCleanerCleanLocationsTest` in `packages/activesupport/test/backtrace-cleaner.test.ts` adds a silencer for `Gem.defaultDir` in `beforeEach`, which Rails' setup (`vendor/rails/v8.1.4.1/activesupport/test/backtrace_cleaner_test.rb:238-241`) does not have, to stand in for the missing default.

The same setup silences `<anonymous>` frames, V8's path for a builtin such as `new Promise`. That is the JS counterpart of the `<internal:` frames `add_core_silencer` drops (`backtrace_cleaner.rb:199`), and `addCoreSilencer` matches only the literal `<internal:`.

Its third silencer, for `lib/testing/autorun.ts`, is test-harness only and stays: that wrapper stands where Minitest's lifecycle does, which in Ruby is an installed gem.

Found in review of trails#11446.

## Acceptance criteria

- [ ] A frame under `node_modules` is filtered and silenced by a default `BacktraceCleaner`, for the pnpm layout and the npm flat layout.
- [ ] The `gems/<name>-<version>` tests in `BacktraceCleanerDefaultFilterAndSilencerTest` keep passing.
- [ ] A V8 builtin (`<anonymous>`) frame is silenced by the default core silencer.
- [ ] The `Gem.defaultDir` and `<anonymous>` silencers are removed from `BacktraceCleanerCleanLocationsTest`.
