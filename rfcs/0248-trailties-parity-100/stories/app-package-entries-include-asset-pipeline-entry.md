---
title: "app-package-entries-include-asset-pipeline-entry"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11738
claim: "2026-12-23T00:25:01Z"
assignee: "app-package-entries-include-asset-pipeline-entry"
blocked-by: null
closed-reason: null
---

## Context

trails#11679 ports `asset_pipeline_gemfile_entry` as `AppBase#assetPipelinePackageEntry`
(`packages/trailties/lib/generators/app-base.ts`) and wires it only into the plugin's
`packageEntries` (`plugin_generator.rb:334`). Rails lists it in AppBase `gemfile_entries` as well
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/app_base.rb:157`). The app's
`packageEntries` leaves it out, and `@blazetrails/vite-plugin-trails` reaches apps through
`TRAILS_PACKAGES` even with `--skip-asset-pipeline`. Separately, under `--dev`, `--edge` or `--main`,
the plugin's floating `@blazetrails/vite-plugin-trails` entry renders `"*"` from the registry,
while the other trails packages are `file:` / `github:` linked.

## Acceptance criteria

- `AppBase#packageEntries` includes `assetPipelinePackageEntry` in Rails' position, and
  `@blazetrails/vite-plugin-trails` leaves `TRAILS_PACKAGES`. `--skip-asset-pipeline` omits it.
- Under `--dev`, `--edge` and `--main`, the plugin's vite-plugin-trails entry is linked like the
  other trails packages.
