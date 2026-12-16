---
title: "Browser#resolve_driver_path resolves against a configured executablePath"
status: draft
updated: 2026-12-16
rfc: "0291-actionpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Browser#resolve_driver_path` (vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/system_testing/browser.rb:65-74) builds `DriverFinder.new(options, namespace::Service.new)`, which resolves against the already-configured `options.binary`. It sets `options.binary = driver_finder.browser_path if driver_finder.browser_path?`.

The trails port `resolveDriverPath` (packages/actionpack/lib/action-dispatch/system-testing/browser.ts:92-102) always checks Playwright's default `namespace.executablePath()`. So when a user sets `executablePath` in `configure` but no Playwright-bundled browser is installed, `preload` still throws "Executable doesn't exist" for the default path. Reported in review of trails#11485.

## Acceptance criteria

- `resolveDriverPath` resolves against `this.options.executablePath` when one is configured, and against `namespace.executablePath()` only when none is, as DriverFinder does with `options.binary`.
- The existence check runs on the resolved path.
- A test in `browser.trails.test.ts`: a configured path that exists, with a missing default path, preloads without raising.
