---
title: "CLAUDE.md records the reversal: trails server runs Vite, and the import boundary is redrawn"
status: draft
updated: 2026-12-09
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: rails-api
packages: ["scripts"]
deps: ["trails-new-app-runs-on-trails-server-alone"]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Not to be started before RFC open question 1 is ruled on. The ruling's date
and reference go into the text.

Root `CLAUDE.md` § "importmap-rails and propshaft are out of scope; JavaScript
is served by Vite (`vite_rails`)" holds three bullets the RFC reverses: the
`trails server` "never starts Vite" bullet, the "Both packages handle only the
app's browser assets" boundary bullet, and "`trailsPlugin` (Rack-inside-Vite)
and `server/dev-server.ts` remain only as `@internal` test infrastructure".
`packages/zeitwerk/CLAUDE.md` § "`Module#autoload` is a build step" documents
`Loader#importer`, and `packages/trailties/CLAUDE.md` § "The application loader
is Zeitwerk" documents the boot.

## Acceptance criteria

- [ ] The three root bullets are replaced with the wording the operator
      ratifies (the RFC's open question 1 proposes it), naming the deviation
      from vite_rails' two-process model and the ruling's date.
- [ ] `docs/claude-md-decision-history.md` gains an entry: the 2026-11-13
      ruling, this reversal, and why.
- [ ] `VITE_APP_ASSETS_MESSAGE` (`eslint.config.mjs:149-150`) matches the new
      section text.
- [ ] `packages/trailties/CLAUDE.md` § "The development host may be Vite's
      module runner", written by
      `plugin-loads-app-code-through-the-module-runner`, is updated to say
      server mode is the default.

## Definition of done

Docs only. A section rewritten ahead of the code that makes it true does not
close this story: it lands with, or after, its dependency.
