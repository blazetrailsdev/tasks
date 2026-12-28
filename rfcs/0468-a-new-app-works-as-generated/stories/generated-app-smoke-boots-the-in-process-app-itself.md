---
title: "The generated-app smoke boots the --dev-server=in-process app itself"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11991
claim: "2026-12-28T19:16:56Z"
assignee: "generated-app-smoke-boots-the-in-process-app-itself"
blocked-by: null
closed-reason: null
---

## Context

`scripts/generated-app-smoke.sh:94-108` boots the two-process topology from the generated app. For the one-process topology it generates a second app with `trails new in-process --dev-server=in-process --skip-install`, checks that `bin/dev` and `Procfile.dev` are absent, then copies only that app's `vite.config.ts` into the first app and boots it. The app `--dev-server=in-process` generates is never installed or booted itself, so a fault in its own `package.json`, `bin/setup` or install-time `vite:install` would not be caught. Raised in review of trails#11404.

## Acceptance criteria

- The script installs the app generated with `--dev-server=in-process` and runs `check_development` against that app, with `bin/trails server` alone.
- It asserts after `vite:install` has run that the app has no `bin/dev`. `Procfile.dev` is absent where the generator itself ran `vite:install` (`AppGenerator#afterBundle`); the gem's installer appends to it unconditionally (`vite_ruby/lib/vite_ruby/cli/install.rb:79`), so a later manual run may write one.
- The `vite.config.ts` copy into the two-process app is removed.
- The added CI time is stated in the PR.
