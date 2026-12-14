---
title: "CLAUDE.md records server mode as a second supported topology and redraws the import boundary"
status: in-progress
updated: 2026-12-14
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: rails-api
packages: ["scripts"]
deps:
  ["trails-new-app-runs-on-trails-server-alone", "vite-server-trails-is-renamed-vite-plugin-trails"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11413
claim: "2026-12-14T00:11:12Z"
assignee: "ringo-release-red-checks-spawn-an-agent"
blocked-by: null
closed-reason: null
---

## Context

RFC open question 1 was ruled (a) on 2026-12-10 and amended on 2026-12-11
(trails#11337): server mode is opt-in, and the vite_rails two-process topology
stays the default. Open question 4's package name was re-ruled on 2026-12-11
to `@blazetrails/vite-plugin-trails`.

Root `CLAUDE.md` § "importmap-rails and propshaft are out of scope; JavaScript
is served by Vite (`vite_rails`)" holds three bullets this changes: the
`trails server` "never starts Vite" bullet (narrowed, not removed), the "Both
packages handle only the app's browser assets" boundary bullet, and
"`trailsPlugin` (Rack-inside-Vite) and `server/dev-server.ts` remain only as
`@internal` test infrastructure" (replaced). `packages/trailties/CLAUDE.md`
§ "The application loader is Zeitwerk" documents the boot.

## Acceptance criteria

- [ ] The "never starts Vite" bullet is replaced with the amended wording in
      RFC open question 1: two-process is the default, server mode is an
      opt-in second supported topology, both are tested.
- [ ] The `@internal` bullet is replaced: `trailsPlugin` and `DevServer` are
      supported API in `@blazetrails/vite-plugin-trails`.
- [ ] The boundary bullet takes the RFC's proposed wording with the package
      named `@blazetrails/vite-plugin-trails`.
- [ ] `docs/claude-md-decision-history.md` gains an entry: the 2026-11-13
      ruling, the 2026-12-10 ruling, its 2026-12-11 amendment, and why.
- [ ] `VITE_APP_ASSETS_MESSAGE` in `eslint.config.mjs` matches the new
      section text.
- [ ] `packages/trailties/CLAUDE.md` § "The development host may be Vite's
      module runner", written by
      `plugin-loads-app-code-through-the-module-runner`, says server mode is
      opt-in and how an app selects it.

## Definition of done

Docs only. A section rewritten ahead of the code that makes it true does not
close this story: it lands with, or after, its dependencies.
