---
title: "plugin-skip-gemspec-package-entries-land-nowhere"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:18:12Z"
assignee: "plugin-skip-gemspec-package-entries-land-nowhere"
blocked-by: null
closed-reason: null
---

## Context

`trails plugin new --skip-gemspec` writes no `package.json`: `createRootFiles`
(`packages/trailties/lib/generators/trails/plugin/plugin-generator.ts:383`) skips `build("gemspec")`, the only step
that renders `templates/package.json.tt`, and `gemfile` renders `pnpm-workspace.yaml`, which holds no dependencies.
Rails still writes the Gemfile's `gemfile_entries` under `--skip-gemspec` (`plugin/templates/Gemfile.tt:7-9`,
`plugin_generator.rb:246-249`), with `rails_gemfile_entry`'s `skip_gemspec` arm (`plugin_generator.rb:339-340`)
supplying `gem "rails"`. `test_skipping_gemspec` / `_in_full_mode` (`plugin_generator_test.rb:684-700`) assert it.
The trails ports (`test/generators/plugin-generator.test.ts:319-335`) assert `assertNoFile("package.json")`, so the
`trailsPackageEntry` skip-gemspec arm reaches no output.

## Acceptance criteria

- [ ] Under `--skip-gemspec` the plugin's `packageEntries()` (trails + database entries) land in a manifest, per trailties CLAUDE.md § "A Gemfile is a package.json".
- [ ] The two skipping-gemspec tests assert the trails entry as Rails asserts `gem "rails"`.
