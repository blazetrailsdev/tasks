---
title: "Readiness and plan gems read the files the levels claim, engines included"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: readiness
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
blocked-by: null
closed-reason: null
---

## Context

`levels.models.paths: ["app/models/**", "engines/*/app/models/**"]` adds the engine's
models to the `models` level. `--readiness` reads none of their calls, and does not say
so. `readCalls` in `packages/app-parity/lib/app-compare.ts:501` always globs
`{app/**/*.{rb,erb,…},{lib,test,config}/**/*.rb}`.
`app-migration-configured-paths-are-extracted` (RFC 0394) made the levels read the
configured paths, but not the calls. So:

- An app that keeps code in engines or packs gets a readiness report on part of its code.
- An RSpec app has no `tests` line, because `spec/` is not in the glob.
- `plan gems` reads the same calls, so it undercounts the gems an engine uses.

`HOSTS` (`packages/app-parity/lib/readiness.ts:143`) gives a file its `self` from globs
that start at the root (`app/views/**`), so an engine's views and controllers would not
resolve either.

## Acceptance criteria

- [ ] Readiness and `plan gems` read every file a level claims, wherever its `paths` put
      it, plus what they read today.
- [ ] `HOSTS` holds for an engine's `app/` as for the app's own.
- [ ] `spec/` is read as `test/` is, so an RSpec app gets a `tests` line. Whether the
      calls of an example group resolve is not part of this story.
- [ ] The calls of a file are still cached by its content, and a second run parses no Ruby
      file.
- [ ] A test covers an engine's model, controller and view through `levels.*.paths`.
