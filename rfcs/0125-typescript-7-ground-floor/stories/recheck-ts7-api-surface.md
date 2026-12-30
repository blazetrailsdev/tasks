---
title: "Re-check the two trails-tsc API gaps on TypeScript 7.1.2"
status: in-progress
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["trails-tsc", "tsc-core"]
deps: []
deps-rfc: []
est-loc: 30
priority: 5
pr: tasks#496
claim: "2026-12-30T18:35:31Z"
assignee: "recheck-ts7-api-surface"
blocked-by: null
---

## Context

TypeScript 7.1 is stable. npm's `latest` was `typescript@7.1.2` on 2026-12-27, so this story no longer waits for anything. trails still pins `7.1.1-rc`. Moving the pin belongs to `typescript-7-1-final-pin`, not to this story.

RFC `0125-typescript-7-ground-floor` names two gaps that keep `@blazetrails/tsc-core` and `@blazetrails/trails-tsc` on TypeScript 5.x:

1. **Programmatic `--build`.** `packages/tsc-core/lib/build.ts` drives `createSolutionBuilder`. It virtualizes source text before the compiler reads it, so it needs a build that reads through a host or a virtual file system. 7.1.1-rc ships `API#createBuildOrchestrator` in `typescript/sync`; nobody has tested whether it reads source that way.
2. **Language-service plugin hosting.** 7.1.1-rc types `CompilerOptions.plugins` as "parsed only so tools can report that native TypeScript does not support them".

## Acceptance criteria

- [ ] The RFC's API-surface table is re-run against the `.d.ts` files of the installed 7.1.2 package, and records the version and date.
- [ ] Each gap has an explicit yes or no with a source link. For the first, a probe shows whether `createBuildOrchestrator` can build virtualized source.
- [ ] If both closed, `port-trails-tsc-to-ts7-api` is unblocked. If one did not, that story is blocked again with the missing API named, and the rewrite alternative in the RFC is costed.
- [ ] The `typescript` peer ranges of typescript-eslint and typedoc on `latest` are checked, and each root tool that can now leave 5.9.3 has a story.

Reading the iteration plan again does not close this story.

## Verification

```bash
npm view typescript dist-tags
npm i typescript@7.1.2 --prefix "$(mktemp -d)"
```
