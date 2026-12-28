---
title: "Gem parity for a user's gem port, from the published CLI"
status: done
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: gem-porting
packages: [app-parity]
deps: [app-migration-gem-port-init, app-migration-prebuilt-rails-manifests]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11966
claim: "2026-12-27T22:59:03Z"
assignee: "app-migration-gem-parity-outside-monorepo"
blocked-by: null
closed-reason: null
---

## Context

`parity:api` and `parity:test` score trails' own gem packages, reading
`packages/<pkg>` and `vendor/` inside the monorepo; the published app tool
(`app-migration-prebuilt-rails-manifests`) keeps those gates internal. A user
who ran `app-migration-gem-port-init` has no way to score their port.

## Acceptance criteria

- [ ] `trails-parity gem <dir>` scores a gem package outside the monorepo:
      method presence per file (the `rubyFileToTs` / `rubyMethodToTs` match
      `app-compare.ts` already uses) and test-name presence, with a per-file
      drilldown and an only-shrink floor in the package's `parity.config.ts`.
- [ ] Call-set, argument and mark gates stay internal; the report says which
      gates it does not run.
- [ ] The app's gems level classifies a gem as `ported (local)` when the app's
      `levels.gems.localPackages` lists a local package mirroring it, and shows that package's
      score.
- [ ] The JSON output has what trails needs to adopt the port upstream
      (gem, version, sha, scores), and the user guide says how to propose it.
