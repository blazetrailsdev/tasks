---
title: "Manifest mtime gates notice a removed package parity config"
status: done
updated: 2026-12-08
rfc: "0280-package-owned-parity-config"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11263
claim: "2026-12-08T15:55:07Z"
assignee: "manifest-mtime-gate-sees-removed-package-config"
blocked-by: null
closed-reason: null
---

## Context

trails#11248 added `packages/*/parity.config.ts` to the Rails-manifest inputs
(`packages/parity/lib/api-compare/orchestrate.ts` `RAILS_INPUTS`,
`class-paths.ts` `requireRailsManifest`, `extract-ruby-api.rb`
`ruby_api_inputs`). Deleting a whole package config drops it from the input
list, so the two mtime gates (`orchestrate.ts` `railsOutputFresh` and the
extractor's own freshness check in `extract-ruby-api.rb`) still call the old
`rails-api.json` fresh, while `class-paths`' content `inputsHash` calls it
stale. `API_COMPARE_FORCE=1` recovers; CI's content key is unaffected.
Reviewer finding, left open on trails#11248.

## Acceptance criteria

- The mtime gates also treat a change in the SET of package config files as
  stale (e.g. record the input path list in `rails-api.json` and compare), so
  deleting `packages/<pkg>/parity.config.ts` rebuilds the manifest without
  `API_COMPARE_FORCE`.
- A test deletes a package config from a fixture root and sees the manifest
  called stale by both gates.
