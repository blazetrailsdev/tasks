---
title: "trails-tsc and trails-tsc-views fail on examples/twitter-clone with a Pathname-vs-string error"
status: done
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: follow-ups
packages: [trails-tsc, activerecord-cli]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#10960
claim: "2026-12-01T13:39:05Z"
assignee: "composed-ts-plugin-models-and-views"
blocked-by: null
---

## Context

On trails main `9ca5e480cc`, after a full build, both
`node packages/trails-tsc/bin/trails-tsc-views.js build --views app/views` and
`trails-tsc --schema db/schema.ts --noEmit`, run in `examples/twitter-clone`,
exit 1 with:
`The "path" argument must be of type string. Received an instance of Pathname`.
electron-writebook works.

## Acceptance criteria

- [ ] Reproduce the error, then fix it at the call site that passes a
      `Pathname` to a node `fs` / `path` API.
- [ ] Both bins run green on twitter-clone, and a regression test covers the
      fix.
