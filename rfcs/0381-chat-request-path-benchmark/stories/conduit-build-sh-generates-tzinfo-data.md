---
title: "examples/conduit/build.sh fails on a fresh checkout: tzinfo data is not generated"
status: in-progress
updated: 2026-12-22
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#11707
claim: "2026-12-22T13:30:54Z"
assignee: "conduit-build-sh-generates-tzinfo-data"
blocked-by: null
closed-reason: null
---

## Context

`examples/conduit/build.sh:8` runs `pnpm exec tsc --build packages/trailties packages/rackup
packages/activerecord packages/actionpack` on a fresh checkout. Since trails#11681
`packages/tzinfo/lib/index.ts:2` has `import "@blazetrails/tzinfo/data"`, whose types and module are
written to `packages/tzinfo/dist/tzinfo-data` by `pnpm -C packages/tzinfo build:data`
(`packages/tzinfo/package.json:32`), which build.sh never runs. The build stops with
`error TS2882: Cannot find module or type declarations for side-effect import of
'@blazetrails/tzinfo/data'`: release-perf run 50938166965, job `alloc`, step "Build both".

The next `v*` tag's conduit job fails the same way, and so does the rig, which runs the same script.
The deleted daily `perf.yml` ran `build:data` in its own step, so it did not show this.

## Acceptance criteria

- [ ] `examples/conduit/build.sh` succeeds on a fresh clone with no `dist` directories
- [ ] A release-perf dispatch from the fixed ref completes the `alloc` job's "Build both" step for the new side
- [ ] It lands before the next `v*` tag, or the tag's missing conduit record is noted in RFC 0381
