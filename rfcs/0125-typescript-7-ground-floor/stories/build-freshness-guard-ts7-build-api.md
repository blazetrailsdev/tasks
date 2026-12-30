---
title: "build-freshness-guard-ts7-build-api"
status: blocked
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: [scripts]
deps:
  - recheck-ts7-api-surface
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Checked on typescript 7.1.2, 2026-12-30. Upstream has no public build API, and the internal API#createBuildOrchestrator returns only counts, with no per-project up-to-date reason. It also ignores dry and really builds. See RFC 0125, Re-check on TypeScript 7.1.2."
closed-reason: null
---

## Context

No Rails counterpart; this is the api-compare stale-build guard. Split out of
`build-freshness-guard-fail-closed-oracle` (trails#8035). That PR pinned the
`tsc --build --dry` run in `packages/parity/lib/api-compare/build-freshness.ts` `staleBuilds`
to `--locale en` and made it fail closed: every built project has to get one of
the three verdicts (would build / would update timestamps / is up to date), or
the guard throws.

It still spawns the CLI and reads its prose. Every stale project also collapses
to a single `OUT_OF_DATE`, where TS 5's `getUpToDateStatusOfProject` used to
report a reason (`OutOfDateWithSelf`, `OutOfDateRoots`, `UpstreamOutOfDate`, …)
that `staleBuildMessage` printed. TS 7.1 nightlies expose no programmatic
solution builder or up-to-date API (RFC 0125 § "What it does not close:
`--build`").

## Acceptance criteria

- [ ] When `recheck-ts7-api-surface` finds a TS 7 programmatic build or
      up-to-date API, move `staleBuilds` onto it in process, with no `execFile`.
- [ ] Bring back per-status reasons in `StaleBuild.status` and in
      `staleBuildMessage`.
- [ ] `packages/parity/test/api-compare/build-freshness.test.ts` still builds real projects.
      No stubbed oracle for the up-to-date cases.

## Re-checked 2026-12-30 on TypeScript 7.1.2

`recheck-ts7-api-surface` found no API that can do this. `API#createBuildOrchestrator` is `@internal`, and its response has a status, diagnostics and three counts (`Projects`, `ProjectsBuilt`, `TimestampUpdates`), with no per-project reason.

Do not try it with `{ dry: true }`: 7.1.2 and 7.2.0-dev.20261217.1 ignore the flag and really build. The details are in RFC 0125, § "Re-check on TypeScript 7.1.2".
