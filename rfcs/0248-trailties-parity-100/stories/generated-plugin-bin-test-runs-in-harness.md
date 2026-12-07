---
title: "generated-plugin-bin-test-runs-in-harness"
status: in-progress
updated: 2026-12-07
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11220
claim: "2026-12-07T04:24:27Z"
assignee: "generated-plugin-bin-test-runs-in-harness"
blocked-by: null
closed-reason: null
---

## Context

Prerequisite for `trailties-test-plugin-test-runner-and-engine`. Running the generated plugin's `bin/test`
(`vendor/rails/v8.0.5.2/railties/test/generators/plugin_test_runner_test.rb`, `generate_plugin` in
`vendor/rails/v8.0.5.2/railties/test/plugin_helpers.rb:4-7`) from a `trails plugin new bukkits --skip-install`
under the worktree's `tmp/` fails, one bug after another:

1. Fixed in trails PR for `trailties-test-application-test-runner-part-1-remainder`: `test/test_helper.ts.tt` read
   `ActiveRecord.Migrator` (now seated and autoloaded, `active_record.rb:61`) and `ActionDispatch.IntegrationTest`
   (now loaded via `@blazetrails/actionpack/testing`).
2. vitest climbs to the trails repo's root `vitest.config.ts` (the plugin ships none), so `bin/test` runs `0 runs`.
   The harness has to isolate the plugin from the repo, as `in_plugin_context`'s `Bundler.with_unbundled_env` does
   (`plugin_helpers.rb:29-37`). Outside the worktree, `@blazetrails/*` does not resolve without a `node_modules` link
   (cf. `test/support/isolation/global-setup.ts`'s `tmp/node_modules`).
3. `test/dummy/config/boot.ts` imports `../../../lib/bukkits.js`, but the plugin has only `lib/bukkits.ts`
   (`LoadError: cannot load such file -- .../lib/bukkits.js` from `bin/trails` rake).
4. Then `bin/test test/foo.test.ts` reports `Cannot convert undefined or null to object` (not yet traced).

## Acceptance criteria

- [ ] A freshly generated plugin (and `--full` plugin) runs `bin/test test/foo.test.ts` and `bin/trails test` to a
      `1 runs, 0 failures` summary from the trailties isolation harness.
- [ ] `PluginHelpers#generatePlugin` / `prepare_plugin` / `in_plugin_context` ported under `packages/trailties/test/support/`.
